import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './useAuth';
import { toast } from 'sonner';

export interface Notification {
    id: string;
    user_id: string;
    title: string;
    message: string;
    read: boolean;
    created_at: string;
    link?: string;
    type: 'LIKE' | 'COMMENT' | 'SYSTEM' | 'CHALLENGE';
}

export const useNotifications = () => {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        if (!user) return;

        // fetch initial notifications
        const fetchNotifications = async () => {
            const { data } = await supabase
                .from('notifications') // Assuming this table exists, if not we create it next
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false })
                .limit(20);

            if (data) {
                setNotifications(data as any);
                setUnreadCount(data.filter((n: any) => !n.read).length);
            }
        };

        fetchNotifications();

        // Subscribe to changes
        const channel = supabase
            .channel('public:notifications')
            .on(
                'postgres_changes',
                {
                    event: 'INSERT',
                    schema: 'public',
                    table: 'notifications',
                    filter: `user_id=eq.${user.id}`,
                },
                (payload) => {
                    const newNotification = payload.new as Notification;
                    setNotifications((prev) => [newNotification, ...prev]);
                    setUnreadCount((prev) => prev + 1);

                    // Toast Notification
                    toast(newNotification.title, {
                        description: newNotification.message,
                        action: {
                            label: 'Ver',
                            onClick: () => window.location.href = newNotification.link || '/notifications'
                        }
                    });
                }
            )
            .subscribe();

        return () => {
            supabase.removeChannel(channel);
        };
    }, [user]);

    const markAsRead = async (id: string) => {
        await supabase.from('notifications').update({ read: true }).eq('id', id);
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
        setUnreadCount(prev => Math.max(0, prev - 1));
    };

    return { notifications, unreadCount, markAsRead };
};
