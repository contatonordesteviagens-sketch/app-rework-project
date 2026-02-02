import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Button } from '@/components/ui/button';

interface ContactGuardProps {
    children: React.ReactNode;
    blurText?: string;
}

/**
 * ContactGuard - Protects sensitive contact information from guest users
 * 
 * Shows real content to logged-in users, blurred placeholder to guests.
 * Clicking the blur redirects to /auth for login.
 */
const ContactGuard: React.FC<ContactGuardProps> = ({
    children,
    blurText = "Entre para ver"
}) => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // If logged in, show real content
    if (user) {
        return <>{children}</>;
    }

    // If guest, show blur with login prompt
    return (
        <div
            className="relative cursor-pointer group"
            onClick={() => navigate('/auth')}
        >
            <div className="filter blur-sm pointer-events-none select-none">
                {children}
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-background/60 backdrop-blur-[1px]">
                <Button
                    variant="default"
                    size="sm"
                    className="brand-gradient-bg text-white font-bold shadow-lg"
                >
                    🔒 {blurText}
                </Button>
            </div>
        </div>
    );
};

export default ContactGuard;
