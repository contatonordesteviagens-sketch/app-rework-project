import React, { useState } from 'react';
import { Plus, Zap, CreditCard, Gift, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import ReferralModal from './ReferralModal';

const FloatingActions: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showReferralModal, setShowReferralModal] = useState(false);
    const { profile } = useAuth();

    if (!profile) return null; // Only show for logged-in users

    return (
        <>
            <div className="fixed bottom-24 md:bottom-8 right-4 md:right-6 z-40">
                {/* Expanded Actions */}
                {isOpen && (
                    <div className="absolute bottom-16 right-0 flex flex-col gap-3 animate-in slide-in-from-right">
                        {/* Buy Credits */}
                        <Link
                            to="/buy-credits"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-full shadow-lg transition-all group"
                        >
                            <CreditCard size={20} />
                            <span className="text-sm font-bold whitespace-nowrap">Comprar Créditos</span>
                        </Link>

                        {/* New Post */}
                        <Link
                            to="/create"
                            onClick={() => setIsOpen(false)}
                            className="flex items-center gap-3 bg-purple-600 hover:bg-purple-700 text-white px-4 py-3 rounded-full shadow-lg transition-all"
                        >
                            <Zap size={20} />
                            <span className="text-sm font-bold whitespace-nowrap">Nova Publicação</span>
                        </Link>

                        {/* Refer Friend */}
                        <button
                            onClick={() => {
                                setIsOpen(false);
                                setShowReferralModal(true);
                            }}
                            className="flex items-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 rounded-full shadow-lg transition-all"
                        >
                            <Gift size={20} />
                            <span className="text-sm font-bold whitespace-nowrap">Indicar Amigo</span>
                        </button>
                    </div>
                )}

                {/* Main FAB Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all ${isOpen
                        ? 'bg-red-500 hover:bg-red-600 rotate-45'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90'
                        }`}
                >
                    {isOpen ? (
                        <X size={24} className="text-white" />
                    ) : (
                        <Plus size={28} className="text-white" />
                    )}
                </button>
            </div>

            {/* Referral Modal */}
            <ReferralModal
                isOpen={showReferralModal}
                onClose={() => setShowReferralModal(false)}
            />
        </>
    );
};

export default FloatingActions;
