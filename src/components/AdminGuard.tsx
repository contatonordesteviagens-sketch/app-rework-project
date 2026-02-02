import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const AdminGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // SECURITY DISABLED FOR DEMO AS REQUESTED
    // const { profile, user, isLoading } = useAuth();
    // const navigate = useNavigate();

    // const allowedEmail = 'contatonordesteviagens@gmail.com';
    // const isAdmin = (profile as any)?.is_admin === true || user?.email === allowedEmail;

    // useEffect(() => {
    //     if (!isLoading && !isAdmin) {
    //         navigate('/');
    //     }
    // }, [isLoading, isAdmin, navigate]);

    // if (isLoading) return null;
    // if (!isAdmin) return null;

    return <>{children}</>;
};

export default AdminGuard;
