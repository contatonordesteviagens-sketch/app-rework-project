import React from 'react';
import { ArrowLeft, User, Bell, Shield, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import AffiliateDashboard from '@/components/AffiliateDashboard';

const Settings = () => {
    const navigate = useNavigate();
    const { signOut, user } = useAuth();

    return (
        <div className="animate-in fade-in duration-500 pb-20 p-4 md:p-8 max-w-2xl mx-auto">
            <div className="mb-8 flex items-center gap-4">
                <button onClick={() => navigate(-1)} className="p-2 hover:bg-secondary rounded-full md:hidden">
                    <ArrowLeft size={24} />
                </button>
                <h1 className="text-2xl font-black">Configurações ⚙️</h1>
            </div>

            <AffiliateDashboard />

            <div className="space-y-4">
                {/* Account Section */}
                <div className="bg-card border border-border rounded-2xl overflow-hidden">
                    <div className="p-4 border-b border-border bg-secondary/30">
                        <h2 className="font-bold text-sm uppercase text-muted-foreground">Sua Conta</h2>
                    </div>
                    <div className="divide-y divide-border">
                        <div className="p-4 flex items-center justify-between hover:bg-secondary/50 cursor-pointer">
                            <div className="flex items-center gap-3">
                                <User className="text-primary" size={20} />
                                <div>
                                    <p className="font-medium text-sm">Editar Perfil</p>
                                    <p className="text-xs text-muted-foreground">{user?.email}</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 flex items-center justify-between hover:bg-secondary/50 cursor-pointer">
                            <div className="flex items-center gap-3">
                                <Bell className="text-primary" size={20} />
                                <div>
                                    <p className="font-medium text-sm">Notificações</p>
                                    <p className="text-xs text-muted-foreground">Gerenciar alertas</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-4 flex items-center justify-between hover:bg-secondary/50 cursor-pointer">
                            <div className="flex items-center gap-3">
                                <Shield className="text-primary" size={20} />
                                <div>
                                    <p className="font-medium text-sm">Segurança</p>
                                    <p className="text-xs text-muted-foreground">Senha e autenticação</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Logout Button */}
                <button
                    onClick={() => signOut()}
                    className="w-full p-4 flex items-center justify-center gap-2 text-red-500 font-bold bg-red-500/10 hover:bg-red-500/20 rounded-xl transition-all"
                >
                    <LogOut size={20} />
                    Sair da Conta
                </button>

                <div className="text-center pt-8">
                    <p className="text-xs text-muted-foreground">B2bico App v1.0.2</p>
                </div>
            </div>
        </div>
    );
};

export default Settings;
