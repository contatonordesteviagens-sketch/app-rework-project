import React from 'react';
import { Link } from 'react-router-dom';

const Terms: React.FC = () => {
    return (
        <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
            <h1 className="text-3xl md:text-4xl font-black mb-8">Termos de Uso - b2bico</h1>

            <div className="prose prose-sm md:prose-base max-w-none space-y-6">
                <section>
                    <h2 className="text-2xl font-bold mb-4">1. Aceitação dos Termos</h2>
                    <p className="text-muted-foreground">
                        Ao acessar e usar a plataforma b2bico, você concorda com estes Termos de Uso.
                        Se você não concorda com qualquer parte destes termos, não deve usar nossa plataforma.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">2. Natureza do Serviço</h2>
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border-l-4 border-yellow-500 p-4 mb-4">
                        <p className="font-bold text-yellow-800 dark:text-yellow-200">⚠️ IMPORTANTE - ISENÇÃO DE RESPONSABILIDADE</p>
                        <p className="text-sm text-yellow-700 dark:text-yellow-300 mt-2">
                            A b2bico é APENAS uma plataforma de intermediação e marketplace que conecta profissionais
                            e clientes. NÃO somos parte de nenhuma relação contratual, prestação de serviços ou
                            transação comercial realizada entre usuários.
                        </p>
                    </div>
                    <p className="text-muted-foreground">
                        <strong>A b2bico:</strong>
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Não valida a qualidade, legalidade ou segurança dos serviços oferecidos</li>
                        <li>Não garante a capacidade de prestadores de cumprir obrigações</li>
                        <li>Não é responsável por danos, prejuízos ou disputas entre usuários</li>
                        <li>Não participa de negociações, contratos ou pagamentos entre partes</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">3. Responsabilidades do Usuário</h2>

                    <h3 className="text-xl font-semibold mb-3 mt-4">3.1 Para Profissionais (Prestadores de Serviço)</h3>
                    <p className="text-muted-foreground mb-2">Você é TOTALMENTE responsável por:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Veracidade das informações fornecidas (experiência, qualificações, portfólio)</li>
                        <li>Cumprimento de prazos e entregas acordadas com clientes</li>
                        <li>Qualidade do trabalho executado</li>
                        <li>Obrigações fiscais e tributárias relacionadas à sua atividade</li>
                        <li>Obtenção de licenças, alvarás e certificações necessárias</li>
                        <li>Seguro profissional (quando aplicável)</li>
                    </ul>

                    <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Para Contratantes (Clientes)</h3>
                    <p className="text-muted-foreground mb-2">Você é TOTALMENTE responsável por:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Verificar credenciais, referências e histórico de profissionais</li>
                        <li>Estabelecer contratos claros e por escrito</li>
                        <li>Pagamento pelos serviços conforme acordado</li>
                        <li>Fornecer informações precisas sobre o projeto/trabalho</li>
                        <li>Cumprir obrigações trabalhistas (se aplicável)</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">4. Sistema de Créditos</h2>
                    <p className="text-muted-foreground mb-3">
                        Créditos são a moeda virtual da plataforma, usados para:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Publicar anúncios de serviços ou vagas</li>
                        <li>Destacar publicações para maior visibilidade</li>
                        <li>Acessar recursos premium (quando disponíveis)</li>
                    </ul>
                    <div className="bg-red-50 dark:bg-red-900/20 border-l-4 border-red-500 p-4 mt-4">
                        <p className="font-bold text-red-800 dark:text-red-200">📌 Política de Reembolso</p>
                        <p className="text-sm text-red-700 dark:text-red-300 mt-2">
                            Créditos adquiridos são <strong>NÃO REEMBOLSÁVEIS</strong>, exceto em casos de:
                        </p>
                        <ul className="list-disc pl-6 mt-2 text-sm text-red-700 dark:text-red-300">
                            <li>Erro técnico comprovado da plataforma</li>
                            <li>Cobrança duplicada</li>
                            <li>Determinação judicial</li>
                        </ul>
                        <p className="text-sm text-red-700 dark:text-red-300 mt-2">
                            Solicitações de reembolso devem ser feitas em até 7 dias via suporte.
                        </p>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">5. Conduta Proibida</h2>
                    <p className="text-muted-foreground mb-3">É ESTRITAMENTE PROIBIDO:</p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                        <li>Publicar conteúdo ilegal, ofensivo, discriminatório ou fraudulento</li>
                        <li>Usar a plataforma para esquemas de pirâmide, marketing multinível ou golpes</li>
                        <li>Assediar, ameaçar ou intimidar outros usuários</li>
                        <li>Criar múltiplas contas para burlar limitações</li>
                        <li>Fazer spam ou enviar mensagens não solicitadas</li>
                        <li>Violar direitos autorais ou propriedade intelectual</li>
                        <li>Tentar hackear, interferir ou comprometer a segurança da plataforma</li>
                    </ul>
                    <p className="text-muted-foreground mt-4">
                        <strong>Penalidades:</strong> Violações podem resultar em suspensão ou banimento permanente,
                        sem direito a reembolso de créditos.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">6. Propriedade Intelectual</h2>
                    <p className="text-muted-foreground">
                        Todo conteúdo da plataforma (design, código, marca) é propriedade exclusiva da b2bico.
                        Ao postar conteúdo (fotos, textos, vídeos), você concede à b2bico uma licença não exclusiva
                        para exibir e promover esse conteúdo na plataforma.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">7. Privacidade e Proteção de Dados</h2>
                    <p className="text-muted-foreground">
                        O uso de seus dados pessoais é regido por nossa{' '}
                        <Link to="/privacy" className="text-accent hover:underline font-semibold">
                            Política de Privacidade
                        </Link>.
                        Ao usar a plataforma, você concorda com a coleta e processamento de dados conforme
                        descrito na política.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">8. Limitação de Responsabilidade</h2>
                    <div className="bg-gray-100 dark:bg-gray-800 p-4 rounded-lg">
                        <p className="text-muted-foreground">
                            A b2bico NÃO se responsabiliza por:
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-2">
                            <li>Qualidade, segurança ou legalidade de serviços oferecidos por terceiros</li>
                            <li>Condutas de usuários fora da plataforma</li>
                            <li>Perdas financeiras decorrentes de transações entre usuários</li>
                            <li>Danos diretos, indiretos, incidentais ou consequenciais</li>
                            <li>Interrupções temporárias no serviço</li>
                            <li>Perda de dados</li>
                        </ul>
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">9. Modificações nos Termos</h2>
                    <p className="text-muted-foreground">
                        Reservamos o direito de modificar estes termos a qualquer momento.
                        Alterações significativas serão notificadas via email ou na plataforma.
                        O uso contínuo após mudanças constitui aceitação dos novos termos.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">10. Lei Aplicável e Jurisdição</h2>
                    <p className="text-muted-foreground">
                        Estes termos são regidos pelas leis da República Federativa do Brasil.
                        Quaisquer disputas serão resolvidas no foro da comarca de [SUA CIDADE], com exclusão de qualquer outro.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold mb-4">11. Contato</h2>
                    <p className="text-muted-foreground">
                        Para dúvidas sobre estes termos, entre em contato:
                    </p>
                    <ul className="list-none space-y-2 text-muted-foreground mt-3">
                        <li><strong>Email:</strong> suporte@b2bico.com</li>
                        <li><strong>WhatsApp:</strong> (inserir número)</li>
                        <li><strong>Endereço:</strong> (inserir endereço da empresa)</li>
                    </ul>
                </section>

                <div className="border-t pt-6 mt-8">
                    <p className="text-sm text-muted-foreground text-center">
                        Última atualização: {new Date().toLocaleDateString('pt-BR')}
                    </p>
                    <p className="text-center mt-4">
                        <Link to="/" className="text-accent hover:underline">
                            ← Voltar para o Início
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Terms;
