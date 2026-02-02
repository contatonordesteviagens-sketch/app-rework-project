import React from 'react';
import { Shield, FileText, CheckCircle2 } from 'lucide-react';

interface TermsOfServiceProps {
    onAccept?: () => void;
}

const TermsOfService: React.FC<TermsOfServiceProps> = ({ onAccept }) => {
    return (
        <div className="bg-card text-foreground p-6 rounded-xl border border-border shadow-sm max-h-[80vh] overflow-y-auto">
            <div className="flex items-center gap-2 mb-4 text-accent">
                <Shield size={24} />
                <h2 className="text-xl font-bold">Termos de Uso e Segurança</h2>
            </div>

            <div className="space-y-4 text-sm text-muted-foreground mb-6">
                <p>
                    Ao utilizar a plataforma <strong>b2bico</strong>, você concorda com os seguintes termos, criados para proteger nossa comunidade:
                </p>

                <div className="p-3 bg-secondary/50 rounded-lg border border-border">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-1">
                        <FileText size={16} /> 1. Conta Única por Pessoa
                    </h3>
                    <p>
                        Para garantir a segurança, cada usuário deve possuir apenas um perfil, vinculado ao seu CPF/CNPJ. O sistema monitora duplicidades para evitar fraudes.
                    </p>
                </div>

                <div className="p-3 bg-secondary/50 rounded-lg border border-border">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-1">
                        <Shield size={16} /> 2. Isenção de Responsabilidade
                    </h3>
                    <p>
                        O b2bico conecta profissionais e contratantes, mas <strong>não participa</strong> das negociações, pagamentos ou execução dos serviços.
                        Não nos responsabilizamos por golpes, não entrega de serviços ou conflitos entre usuários. Use o bom senso e verifique as avaliações.
                    </p>
                </div>

                <div className="p-3 bg-secondary/50 rounded-lg border border-border">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-1">
                        <CheckCircle2 size={16} /> 3. Pagamentos e Créditos
                    </h3>
                    <p>
                        Os pagamentos de créditos são processados de forma segura via <strong>Stripe</strong>.
                        A plataforma não armazena dados de cartão de crédito. Créditos utilizados para impulsionar publicações não são reembolsáveis após o uso.
                    </p>
                </div>

                <div className="p-3 bg-secondary/50 rounded-lg border border-border">
                    <h3 className="font-bold text-foreground flex items-center gap-2 mb-1">
                        <CheckCircle2 size={16} /> 4. Sistema de Avaliação
                    </h3>
                    <p>
                        Cada usuário pode avaliar outro usuário apenas uma vez por transação/interação, garantindo que a reputação seja justa e não manipulada.
                    </p>
                </div>
            </div>

            {onAccept && (
                <button
                    onClick={onAccept}
                    className="w-full py-3 bg-accent text-white font-bold rounded-xl hover:opacity-90 transition-opacity"
                >
                    Li e Concordo
                </button>
            )}
        </div>
    );
};

export default TermsOfService;
