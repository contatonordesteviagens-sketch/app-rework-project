import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const AdminGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { profile, isLoading } = useAuth();
    const navigate = useNavigate();

    // Placeholder: In a real app, you'd check profile?.is_admin or specific emails
    // For this MVP, we'll allow access if the profile has is_admin = true (needs DB update)
    // OR for demo purposes, we can allow a specific email or just rely on the DB.

    // Let's assume the user will manually set is_admin in Supabase for their account.
    // We cast profile to any to avoid TS error if types aren't updated yet.
    const isAdmin = (profile as any)?.is_admin === true;

    useEffect(() => {
        if (!isLoading && !isAdmin) {
            navigate('/');
        }
    }, [isLoading, isAdmin, navigate]);

    if (isLoading) return null;

    if (!isAdmin) return null;

    return <>{children}</>;
};

export default AdminGuard;
