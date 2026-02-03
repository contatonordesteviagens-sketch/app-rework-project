import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
            <h1 className="text-3xl md:text-4xl font-black mb-8">Política de Privacidade - b2bico</h1>

            <div className="prose prose-sm md:prose-base max-w-none space-y-6">
                <section>
                    <h2 className="text-2xl font-bold mb-4">1. Informações que Coletamos</h2>

                    <h3 className="text-xl font-semibold mb-3">1.1 Dados Fornecidos por Você</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Cadastro:</strong> Nome, email, telefone, localização</li>
                        <li><strong>Perfil Profissional:</strong> Foto, bio, experiência, portfólio</li>
                        <li><strong>Contatos:</strong> WhatsApp, Instagram, redes sociais</li>
                        <li><strong>Pagamentos:</strong> Informações de transação (processadas por Stripe)</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-3 mt-4">1.2 Dados Coletados Automaticamente</h3>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Endereço IP e localização geográfica</li>
                        <li>Tipo de dispositivo e navegador</li>
                        <li>Páginas visitadas e tempo de uso</li>
                        <li>Cliques, interações e preferências</li>
                        <li>Cookies e tecnologias similares</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">2. Como Usamos Seus Dados</h2>
                    <p className="text-muted-foreground mb-3">Utilizamos suas informações para:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Criar e gerenciar sua conta</li>
                        <li>Conectar você com profissionais ou clientes</li>
                        <li>Processar pagamentos e créditos</li>
                        <li>Enviar notificações importantes (novos contatos, mensagens)</li>
                        <li>Melhorar a plataforma através de análises e estatísticas</li>
                        <li>Prevenir fraudes e garantir segurança</li>
                        <li>Cumprir obrigações legais</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">3. Compartilhamento de Dados</h2>
                    <div className="bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-500 p-4">
                        <p className="font-bold text-blue-800 dark:text-blue-200">🔒 Garantia de Privacidade</p>
                        <p className="text-sm text-blue-700 dark:text-blue-300 mt-2">
                            Nós NUNCA vendemos seus dados pessoais para terceiros.
                        </p>
                    </div>

                    <p className="text-muted-foreground mt-4 mb-3">Compartilhamos dados apenas com:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Stripe:</strong> Para processamento de pagamentos (conforme política deles)</li>
                        <li><strong>Supabase:</strong> Hospedagem de banco de dados (dados criptografados)</li>
                        <li><strong>Resend:</strong> Envio de emails transacionais</li>
                        <li><strong>Autoridades:</strong> Quando exigido por lei ou ordem judicial</li>
                        <li><strong>Outros Usuários:</strong> Informações públicas do seu perfil são visíveis na plataforma</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">4. Seus Direitos (LGPD)</h2>
                    <p className="text-muted-foreground mb-3">De acordo com a Lei Geral de Proteção de Dados, você tem direito a:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li><strong>Acesso:</strong> Solicitar cópia de todos os seus dados</li>
                        <li><strong>Correção:</strong> Atualizar informações incorretas</li>
                        <li><strong>Exclusão:</strong> Deletar sua conta e dados associados</li>
                        <li><strong>Portabilidade:</strong> Exportar seus dados em formato legível</li>
                        <li><strong>Revogação:</strong> Retirar consentimento para tratamento de dados</li>
                        <li><strong>Oposição:</strong> Opor-se a certos usos de seus dados</li>
                    </ul>

                    <div className="mt-4 p-4 bg-secondary rounded-lg">
                        <p className="font-semibold">Para exercer seus direitos, entre em contato:</p>
                        <p className="text-sm text-muted-foreground mt-2">Email: privacidade@b2bico.com</p>
                        <p className="text-sm text-muted-foreground">Prazo de resposta: até 15 dias úteis</p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">5. Segurança dos Dados</h2>
                    <p className="text-muted-foreground mb-3">Implementamos medidas técnicas e organizacionais:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Criptografia SSL/TLS para transmissão de dados</li>
                        <li>Senhas armazenadas com hash bcrypt</li>
                        <li>Acesso restrito a dados por funcionários autorizados</li>
                        <li>Backups regulares e redundantes</li>
                        <li>Monitoramento de atividades suspeitas</li>
                    </ul>
                    <p className="text-muted-foreground mt-4 text-sm italic">
                        ⚠️ Importante: Nenhum sistema é 100% seguro. Você também deve proteger suas credenciais de acesso.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">6. Cookies e Rastreamento</h2>
                    <p className="text-muted-foreground mb-3">Usamos cookies para:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Manter você logado</li>
                        <li>Lembrar suas preferências</li>
                        <li>Analisar uso da plataforma (via analytics anônimos)</li>
                    </ul>
                    <p className="text-muted-foreground mt-3">
                        Você pode desabilitar cookies nas configurações do navegador, mas isso pode afetar funcionalidades.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">7. Retenção de Dados</h2>
                    <p className="text-muted-foreground">
                        Mantemos seus dados enquanto sua conta estiver ativa. Após exclusão:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-3">
                        <li>Dados pessoais são deletados em até 30 dias</li>
                        <li>Dados de transações financeiras são mantidos por 5 anos (exigência fiscal)</li>
                        <li>Dados anonimizados podem ser retidos indefinidamente para estatísticas</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">8. Menores de Idade</h2>
                    <p className="text-muted-foreground">
                        A plataforma é destinada a maiores de 18 anos. Não coletamos intencionalmente dados
                        de menores. Se identificarmos tal situação, deletaremos imediatamente.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">9. Transferência Internacional de Dados</h2>
                    <p className="text-muted-foreground">
                        Alguns de nossos prestadores de serviço (ex: Stripe, Supabase) podem estar localizados
                        fora do Brasil. Garantimos que tais transferências cumprem requisitos legais de proteção.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">10. Alterações nesta Política</h2>
                    <p className="text-muted-foreground">
                        Podemos atualizar esta política periodicamente. Mudanças substanciais serão comunicadas
                        por email ou aviso na plataforma. Recomendamos revisar regularmente.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">11. Contato - Encarregado de Dados (DPO)</h2>
                    <div className="p-4 bg-secondary rounded-lg">
                        <p className="font-semibold">Para questões sobre privacidade:</p>
                        <ul className="list-none space-y-2 text-muted-foreground mt-3">
                            <li><strong>Email:</strong> dpo@b2bico.com</li>
                            <li><strong>WhatsApp:</strong> (inserir número)</li>
                            <li><strong>Endereço:</strong> (inserir endereço da empresa)</li>
                        </ul>
                    </div>
                </section>

                <div className="border-t pt-6 mt-8">
                    <p className="text-sm text-muted-foreground text-center">
                        Última atualização: {new Date().toLocaleDateString('pt-BR')}
                    </p>
                    <p className="text-center mt-4">
                        <Link to="/" className="text-accent hover:underline">
                            ← Voltar para o Início
                        </Link>
                        {' | '}
                        <Link to="/terms" className="text-accent hover:underline">
                            Ver Termos de Uso
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
