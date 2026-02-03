import { supabase } from '@/integrations/supabase/client';

/**
 * Track user events for gamification
 */
export async function trackEvent(targetUserId: string, eventType: string) {
    try {
        const { error } = await (supabase.rpc as any)('track_event', {
            target_user_id: targetUserId,
            event_type: eventType
        });

        if (error) {
            console.error('Failed to track event:', error);
        }
    } catch (err) {
        console.error('Event tracking error:', err);
    }
}

/**
 * Track profile view
 */
export async function trackProfileView(profileOwnerId: string) {
    await trackEvent(profileOwnerId, 'profile_viewed');
}

/**
 * Track WhatsApp click
 */
export async function trackWhatsAppClick(profileOwnerId: string) {
    await trackEvent(profileOwnerId, 'whats app_clicked');
}

/**
 * Track post creation
 */
export async function trackPostCreated(userId: string) {
    await trackEvent(userId, 'post_created');
}

/**
 * Track credit purchase
 */
export async function trackCreditPurchase(userId: string) {
    await trackEvent(userId, 'credit_purchased');
}

/**
 * Track post highlight
 */
export async function trackPostHighlighted(userId: string) {
    await trackEvent(userId, 'post_highlighted');
}
