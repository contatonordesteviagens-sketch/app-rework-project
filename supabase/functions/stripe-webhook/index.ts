import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'
import Stripe from 'https://esm.sh/stripe@12.0.0?target=deno'

const stripe = new Stripe(Deno.env.get('STRIPE_SECRET_KEY') ?? '', {
    apiVersion: '2022-11-15',
    httpClient: Stripe.createFetchHttpClient(),
})

const cryptoProvider = Stripe.createSubtleCryptoProvider()

serve(async (req) => {
    const signature = req.headers.get('Stripe-Signature')
    const body = await req.text()

    let event
    try {
        event = await stripe.webhooks.constructEventAsync(
            body,
            signature!,
            Deno.env.get('STRIPE_WEBHOOK_SECRET') ?? '',
            undefined,
            cryptoProvider
        )
    } catch (err) {
        return new Response((err as Error).message, { status: 400 })
    }

    const supabase = createClient(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
    )

    if (event.type === 'checkout.session.completed') {
        const session = event.data.object
        const customerEmail = session.customer_details?.email
        const amountTotal = session.amount_total // em centavos

        // Logic: R$ 10,00 = 100 credits (User Request)
        // You can adjust this logic based on Price ID or Amount
        let creditsToAdd = 0
        if (amountTotal >= 1000) creditsToAdd = 100 // R$ 10,00
        if (amountTotal >= 2990) creditsToAdd = 300 // Bonus logic if needed, but prioritizing 1000 -> 100

        if (customerEmail && creditsToAdd > 0) {
            // 1. Get User ID by Email
            const { data: userData, error: userError } = await supabase
                .from('profiles')
                .select('user_id, credits')
                .ilike('username', `%${customerEmail.split('@')[0]}%`) // Fallback search if email match fails or use RPC
            // Actually, better to store user_id in client_reference_id in Stripe Checkout

            // Ideally we use RPC to look up by email or use the client_reference_id passed from frontend
            // For this MVP version, assuming we passed user_id as client_reference_id 
            const userId = session.client_reference_id

            if (userId) {
                // 2. Update Credits
                await supabase.rpc('increment_credits', {
                    user_id_input: userId,
                    amount: creditsToAdd
                })

                // 3. Log Transaction
                await supabase.from('transactions').insert({
                    user_id: userId,
                    amount: amountTotal / 100,
                    credits: creditsToAdd,
                    status: 'completed',
                    provider_id: session.id
                })
            }
        }
    }

    return new Response(JSON.stringify({ received: true }), {
        headers: { "Content-Type": "application/json" },
    })
})
