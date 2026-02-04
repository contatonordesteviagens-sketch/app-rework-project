import React from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CreditCard, ArrowLeft, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Payment = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const amount = searchParams.get('amount') || '10';
  const credits = searchParams.get('credits') || '100';

  return (
    <div className="min-h-screen bg-background p-4 md:p-8">
      <div className="max-w-lg mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft size={20} />
          Voltar
        </button>

        {/* Payment Card */}
        <div className="bg-card border border-border rounded-2xl p-6 shadow-lg">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-primary/10 rounded-xl">
              <CreditCard className="text-primary" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Pagamento</h1>
              <p className="text-sm text-muted-foreground">Finalize sua compra de créditos</p>
            </div>
          </div>

          {/* Order Summary */}
          <div className="bg-secondary/50 rounded-xl p-4 mb-6">
            <h2 className="font-bold text-sm text-muted-foreground uppercase mb-3">Resumo do Pedido</h2>
            <div className="flex justify-between items-center mb-2">
              <span className="text-foreground">{credits} créditos</span>
              <span className="font-bold text-foreground">R$ {amount},00</span>
            </div>
            <div className="border-t border-border pt-2 mt-2">
              <div className="flex justify-between items-center">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-xl font-black text-primary">R$ {amount},00</span>
              </div>
            </div>
          </div>

          {/* Benefits */}
          <div className="space-y-2 mb-6">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="text-green-500" size={16} />
              Créditos liberados instantaneamente
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="text-green-500" size={16} />
              Pagamento 100% seguro
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle className="text-green-500" size={16} />
              Suporte disponível 24/7
            </div>
          </div>

          {/* Payment Button */}
          <Button
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90 text-white font-bold py-6 rounded-xl"
            onClick={() => {
              // TODO: Integrate with Stripe
              alert('Integração com pagamento em breve!');
            }}
          >
            Pagar R$ {amount},00
          </Button>

          <p className="text-xs text-center text-muted-foreground mt-4">
            Ao continuar, você concorda com nossos{' '}
            <a href="/terms" className="text-primary hover:underline">Termos de Uso</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;
