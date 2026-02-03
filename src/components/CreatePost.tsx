import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Sparkles, Loader2, Info, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { usePosts, CATEGORY_OPTIONS } from '@/hooks/usePosts';
import ConfirmModal from './ConfirmModal';
import { trackPostCreated } from '@/lib/tracking';

const SERVICE_TEMPLATE = "Sou especialista nesta área e ofereço um serviço de alta qualidade. \n\nExperiência: [X] anos\nDiferencial: [Seu diferencial]\n\nEntre em contato para discutirmos seu projeto!";
const JOB_TEMPLATE = "Estou procurando um profissional para um projeto. \n\nRequisitos: [Listar requisitos]\nPrazo: [Data/Prazo]\n\nPor favor, envie seu portfólio e proposta.";

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAuth();
  const { createPost, updatePost, posts } = usePosts(); // Added updatePost and posts from hook

  const [searchParams] = useSearchParams();
  const editId = searchParams.get('edit');
  const existingPost = editId ? posts.find(p => p.id === editId) : null;

  const [step, setStep] = useState(1);
  const [type, setType] = useState<'SERVICE' | 'OPPORTUNITY'>('SERVICE');
  const [showExitConfirm, setShowExitConfirm] = useState(false);
  const [formData, setFormData] = useState({
    category: 'VIDEO_EDITOR',
    title: '',
    description: '',
    priceMin: '',
    priceMax: '',
    budget: '',
    experience: '1',
    insta: profile?.instagram_handle || '',
    location: 'Remoto'
  });

  // Populate form if editing
  React.useEffect(() => {
    if (existingPost) {
      setType(existingPost.type);
      setFormData({
        category: existingPost.category,
        title: existingPost.title || '',
        description: existingPost.description || '',
        priceMin: existingPost.price_min?.toString() || '',
        priceMax: existingPost.price_max?.toString() || '',
        budget: existingPost.budget?.toString() || '',
        experience: existingPost.years_experience?.toString() || '1',
        insta: existingPost.instagram_handle || profile?.instagram_handle || '',
        location: existingPost.location || 'Remoto'
      });
      setStep(2); // Skip step 1 if editing
    }
  }, [existingPost, profile]);

  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [terms, setTerms] = useState(false);

  const COST = 1;

  const handleEnhance = async () => {
    if (!formData.description) return;
    setLoading(true);
    // Simulate AI enhancement
    await new Promise(resolve => setTimeout(resolve, 1500));
    const enhanced = formData.description + ' ✨ [Texto melhorado com IA]';
    setFormData({ ...formData, description: enhanced });
    setLoading(false);
  };

  const handleTypeSelect = (selectedType: 'SERVICE' | 'OPPORTUNITY') => {
    setType(selectedType); // Update the type state

    // Auto-fill template based on type
    if (selectedType === 'SERVICE') {
      const template = `Olá, sou especialista nesta área.\n\n🧑‍💼 **Minha Experiência:**\nAtuo há X anos no mercado, com foco em qualidade e prazo.\n\n🛠️ **Metodologia:**\nTrabalho de forma organizada, entregando parciais e garantindo satisfação.\n\n📞 **Contato:**\nEntre em contato pelo botão abaixo para um orçamento sem compromisso!`;
      setFormData(prev => ({ ...prev, description: prev.description || template }));
    } else {
      const template = `Procuramos profissional qualificado.\n\n📋 **Descrição da Vaga:**\nPrecisamos de alguém para atuar com [Habilidade Principal].\n\n✅ **Requisitos:**\n- Experiência prévia\n- Comprometimento\n\n💰 **Benefícios:**\n- Pagamento justo\n- Ambiente flexível`;
      setFormData(prev => ({ ...prev, description: template }));
    }

    setStep(2);
  };

  const submit = async () => {
    // Skip credit check if editing
    if (!editId && (!profile || profile.credits < COST)) {
      alert("Créditos insuficientes");
      return;
    }

    setIsSubmitting(true);

    const postData = type === 'SERVICE'
      ? {
        type: 'SERVICE' as const,
        category: formData.category,
        description: formData.description,
        location: formData.location,
        years_experience: parseInt(formData.experience) || 0,
        price_min: parseFloat(formData.priceMin) || 0,
        price_max: parseFloat(formData.priceMax) || 0,
        instagram_handle: formData.insta
      }
      : {
        type: 'OPPORTUNITY' as const,
        category: formData.category,
        description: formData.description,
        location: formData.location,
        title: formData.title,
        budget: parseFloat(formData.budget) || 0
      };

    let error;

    if (editId) {
      const result = await updatePost(editId, postData);
      error = result.error;
    } else {
      const result = await createPost(postData);
      error = result.error;
    }

    if (error) {
      console.error('Error saving post:', error);
      alert('Erro ao salvar publicação. Tente novamente.');
      setIsSubmitting(false);
      return;
    }

    if (!editId) {
      // Deduct credits only for new posts
      await updateProfile({
        credits: profile!.credits - COST
      });

      // Track XP for creating a post
      if (profile!.user_id) {
        await trackPostCreated(profile!.user_id);
      }
    }

    setStep(4);
    setTimeout(() => navigate('/'), 2000);
  };

  const handleClose = () => {
    if ((formData.title || formData.description) && step < 4) {
      setShowExitConfirm(true);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto slide-in-from-right relative min-h-screen md:min-h-0">
      <ConfirmModal
        isOpen={showExitConfirm}
        onClose={() => setShowExitConfirm(false)}
        onConfirm={() => navigate('/')}
        title="Descartar rascunho?"
        description="Se você sair agora, perderá todas as informações preenchidas nesta publicação."
        confirmLabel="Sair sem salvar"
        variant="destructive"
      />

      {/* Header with Exit Button */}
      {step < 4 && (
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-2 flex-1 mr-4">
            {[1, 2, 3].map(i => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all ${step >= i ? 'brand-gradient-bg' : 'bg-border'
                  }`}
              />
            ))}
          </div>
          <button
            onClick={handleClose}
            className="p-2 -mr-2 text-muted-foreground hover:text-destructive transition-colors rounded-full hover:bg-secondary"
          >
            <X size={24} />
          </button>
        </div>
      )}

      {/* Step 1: Choose type */}
      {step === 1 && (
        <div className="space-y-6 animate-in">
          <h2 className="text-3xl font-black tracking-tight text-foreground">
            O que você quer fazer?
          </h2>
          <div className="grid gap-4">
            <button
              onClick={() => {
                setType('SERVICE');
                setFormData(prev => ({ ...prev, description: prev.description || SERVICE_TEMPLATE }));
                setStep(2);
              }}
              className="p-6 border-2 border-border rounded-3xl text-left hover:border-accent hover:bg-accent/5 transition-all group"
            >
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🚀</div>
              <h4 className="font-bold text-lg text-foreground">Oferecer meu serviço</h4>
              <p className="text-sm text-muted-foreground">
                Apareça para centenas de empresas e suba no ranking.
              </p>
            </button>
            <button
              onClick={() => {
                setType('OPPORTUNITY');
                setFormData(prev => ({ ...prev, description: prev.description || JOB_TEMPLATE }));
                setStep(2);
              }}
              className="p-6 border-2 border-border rounded-3xl text-left hover:border-success hover:bg-success/5 transition-all group"
            >
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🔍</div>
              <h4 className="font-bold text-lg text-foreground">Publicar uma vaga</h4>
              <p className="text-sm text-muted-foreground">
                Encontre o talento perfeito para seu projeto hoje.
              </p>
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Details */}
      {step === 2 && (
        <div className="space-y-5 animate-in">
          <h2 className="text-2xl font-black text-foreground">
            Detalhes do {type === 'SERVICE' ? 'Serviço' : 'Projeto'}
          </h2>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-black uppercase text-muted-foreground mb-1 block">
                Categoria
              </label>
              <select
                className="w-full p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent transition-all text-foreground"
                value={formData.category}
                onChange={e => setFormData({ ...formData, category: e.target.value })}
              >
                {CATEGORY_OPTIONS.map(({ value, label }) => (
                  <option key={value} value={value}>{label}</option>
                ))}
              </select>
            </div>

            {type === 'OPPORTUNITY' && (
              <input
                type="text"
                placeholder="Título da vaga"
                className="w-full p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                value={formData.title}
                onChange={e => setFormData({ ...formData, title: e.target.value })}
              />
            )}

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-black uppercase text-muted-foreground block">
                  Descrição
                </label>
                <button
                  onClick={handleEnhance}
                  className="text-2xs font-bold text-accent flex items-center gap-1 hover:underline"
                >
                  {loading ? <Loader2 size={12} className="animate-spin" /> : <Sparkles size={12} />}
                  IA MAGIC
                </button>
              </div>
              <textarea
                rows={8}
                placeholder="Fale sobre o que você faz..."
                className="w-full p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent transition-all text-foreground placeholder:text-muted-foreground resize-none text-sm leading-relaxed"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="px-6 py-4 border border-border text-muted-foreground font-bold rounded-2xl hover:bg-secondary transition-all"
            >
              Voltar
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!formData.description}
              className="flex-1 py-4 bg-primary text-primary-foreground font-black rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              Próximo <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Finalize */}
      {step === 3 && (
        <div className="space-y-6 animate-in">
          <h2 className="text-2xl font-black text-foreground">Finalizando</h2>

          <div className="space-y-4">
            {type === 'SERVICE' ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Anos Exp."
                    className="p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                    value={formData.experience}
                    onChange={e => setFormData({ ...formData, experience: e.target.value })}
                  />
                  <input
                    type="text"
                    placeholder="@instagram"
                    className="p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                    value={formData.insta}
                    onChange={e => setFormData({ ...formData, insta: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <input
                    type="number"
                    placeholder="Min (R$)"
                    className="p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                    value={formData.priceMin}
                    onChange={e => setFormData({ ...formData, priceMin: e.target.value })}
                  />
                  <input
                    type="number"
                    placeholder="Max (R$)"
                    className="p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                    value={formData.priceMax}
                    onChange={e => setFormData({ ...formData, priceMax: e.target.value })}
                  />
                </div>
              </>
            ) : (
              <input
                type="number"
                placeholder="Orçamento total (R$)"
                className="w-full p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                value={formData.budget}
                onChange={e => setFormData({ ...formData, budget: e.target.value })}
              />
            )}

            {/* Info box */}
            <div className="p-4 bg-accent/10 border border-accent/20 rounded-2xl flex gap-3">
              <Info size={20} className="text-accent shrink-0" />
              <p className="text-xs text-foreground leading-snug">
                Ao publicar você aceita o Código de Defesa do Consumidor e se compromete com a entrega.
                <b className="text-accent"> Custo: {COST} créditos.</b>
              </p>
            </div>

            {/* Terms checkbox */}
            <label className="flex items-center gap-3 p-4 bg-secondary border border-border rounded-2xl cursor-pointer hover:bg-border/50 transition-colors">
              <input
                type="checkbox"
                checked={terms}
                onChange={e => setTerms(e.target.checked)}
                className="w-5 h-5 accent-accent rounded"
              />
              <span className="text-xs font-bold text-foreground">Eu li e aceito os termos</span>
            </label>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="px-6 py-4 border border-border text-muted-foreground font-bold rounded-2xl hover:bg-secondary transition-all"
            >
              Voltar
            </button>
            <button
              onClick={submit}
              disabled={!terms || isSubmitting}
              className="flex-1 py-4 brand-gradient-bg disabled:opacity-50 text-white font-black rounded-2xl shadow-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Publicando...
                </>
              ) : (
                'Publicar Agora'
              )}
            </button>
          </div>
        </div>
      )}

      {/* Step 4: Success */}
      {step === 4 && (
        <div className="flex flex-col items-center justify-center py-20 animate-in">
          <CheckCircle2 size={80} className="text-success mb-4" />
          <h2 className="text-2xl font-black text-foreground">Postado com Sucesso!</h2>
          <p className="text-muted-foreground text-sm">Redirecionando para o feed...</p>
        </div>
      )}
    </div>
  );
};

export default CreatePost;
