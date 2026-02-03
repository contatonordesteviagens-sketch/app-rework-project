import React, { useState } from 'react';
import { usePosts, CATEGORY_OPTIONS } from '@/hooks/usePosts';
import { useAuth } from '@/hooks/useAuth';
import { Loader2, CheckCircle, AlertTriangle } from 'lucide-react';

const AdminSeeder: React.FC = () => {
    const { createPost } = usePosts();
    const { profile } = useAuth();
    const [status, setStatus] = useState<string[]>([]);
    const [isSeeding, setIsSeeding] = useState(false);
    const [progress, setProgress] = useState(0);

    // Auto-Run Seeder on Mount
    // Auto-Run Seeder on Mount
    // React.useEffect(() => {
    //     if (profile && !isSeeding && status.length === 0) {
    //         handleSeed();
    //     }
    // }, [profile]);

    const CONTACT_PHONE = '85 9 9845-8995';
    const CONTACT_INSTA = 'LucasFerrari.pro';

    const SERVICE_DESCRIPTIONS = [
        "Especialista com vasta experiência na área. Garanto entrega rápida e de alta qualidade. Vamos elevar o nível do seu projeto!",
        "Profissional dedicado e focado em resultados. Tenho portfólio comprovado e estou pronto para atender sua demanda.",
        "Soluções criativas e eficientes para o seu negócio. Atendimento personalizado e suporte contínuo.",
        "Experiência de mercado e técnica apurada. Transformo suas ideias em realidade com profissionalismo.",
        "Serviço premium com foco em performance e retorno sobre investimento. Agende uma conversa!"
    ];

    const TITLES = [
        "Profissional Especialista",
        "Solução Completa para seu Negócio",
        "Consultoria e Execução Premium",
        "Expert Dedicado ao seu Projeto",
        "Qualidade e Rapidez Garantidas"
    ];

    const handleSeed = async () => {
        if (!profile) return;
        setIsSeeding(true);
        setStatus(prev => [...prev, '🚀 Iniciando o processo de população de dados...']);

        let totalCreated = 0;
        const TOTAL_TO_CREATE = CATEGORY_OPTIONS.length * 5;

        for (const category of CATEGORY_OPTIONS) {
            setStatus(prev => [...prev, `📂 Processando categoria: ${category.label}...`]);

            for (let i = 0; i < 5; i++) {
                // Create 3 Services and 2 Opportunities per category to vary content
                const type = i < 3 ? 'SERVICE' : 'OPPORTUNITY';
                const description = SERVICE_DESCRIPTIONS[i];
                const title = TITLES[i];

                const postData = type === 'SERVICE'
                    ? {
                        type: 'SERVICE' as const,
                        category: category.value,
                        description: `${description}\n\nEntre em contato: ${CONTACT_PHONE}`,
                        location: 'Remoto',
                        years_experience: 3 + i,
                        price_min: 100 * (i + 1),
                        price_max: 500 * (i + 1),
                        instagram_handle: CONTACT_INSTA
                    }
                    : {
                        type: 'OPPORTUNITY' as const,
                        category: category.value,
                        description: `PROCURO PROFISSIONAL: ${description}`,
                        location: 'Remoto',
                        title: `${title} - ${category.label}`,
                        budget: 1000 * (i + 1)
                    };

                const { error } = await createPost(postData);

                if (error) {
                    setStatus(prev => [...prev, `❌ Erro ao criar post ${i + 1} em ${category.label}: ${error.message}`]);
                } else {
                    totalCreated++;
                    setProgress(Math.round((totalCreated / TOTAL_TO_CREATE) * 100));
                }

                // Small delay to prevent rate limiting
                await new Promise(resolve => setTimeout(resolve, 200));
            }
        }

        setStatus(prev => [...prev, '✅ Processo finalizado com sucesso!']);
        setIsSeeding(false);
    };

    return (
        <div className="p-8 max-w-2xl mx-auto bg-card rounded-xl shadow-lg border border-border mt-10">
            <h1 className="text-2xl font-black mb-4 flex items-center gap-2">
                <AlertTriangle className="text-yellow-500" />
                Admin Seeder
            </h1>
            <p className="mb-6 text-muted-foreground">
                Esta ferramenta irá popular o banco de dados com 5 posts para cada uma das {CATEGORY_OPTIONS.length} categorias.
                <br />
                <strong>Total estimado:</strong> {CATEGORY_OPTIONS.length * 5} publicações.
            </p>

            <div className="bg-secondary p-4 rounded-lg mb-6 max-h-60 overflow-y-auto font-mono text-xs">
                {status.map((s, i) => (
                    <div key={i} className="mb-1">{s}</div>
                ))}
            </div>

            <div className="w-full bg-secondary h-2 rounded-full mb-6 overflow-hidden">
                <div
                    className="bg-accent h-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
            </div>

            <button
                onClick={handleSeed}
                disabled={isSeeding || !profile}
                className="w-full py-4 bg-primary text-primary-foreground font-bold rounded-xl flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
            >
                {isSeeding ? (
                    <>
                        <Loader2 className="animate-spin" />
                        Populando Dados ({progress}%)
                    </>
                ) : (
                    <>
                        <CheckCircle />
                        Iniciar População em Massa
                    </>
                )}
            </button>
        </div>
    );
};

export default AdminSeeder;
