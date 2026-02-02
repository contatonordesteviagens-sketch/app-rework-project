import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Loader2, Info, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { usePosts, CATEGORY_OPTIONS } from '@/hooks/usePosts';
import { XP_REWARDS, calculateLevel } from '@/lib/gamification';

const CreatePost: React.FC = () => {
  const navigate = useNavigate();
  const { profile, updateProfile } = useAuth();
  const { createPost } = usePosts();

  const [step, setStep] = useState(1);
  const [type, setType] = useState<'SERVICE' | 'OPPORTUNITY'>('SERVICE');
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

  const submit = async () => {
    if (!profile || profile.credits < COST) {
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

    const { error } = await createPost(postData);

    if (error) {
      console.error('Error creating post:', error);
      alert('Erro ao criar publicação. Tente novamente.');
      setIsSubmitting(false);
      return;
    }

    // Deduct credits and add XP/Stats
    const newXp = (profile.xp || 0) + XP_REWARDS.POST_CREATED;
    const newLevel = calculateLevel(newXp);

    await updateProfile({
      credits: profile.credits - COST,
      xp: newXp,
      level: newLevel,
      total_posts: (profile.total_posts || 0) + 1
    });

    setStep(4);
    setTimeout(() => navigate('/'), 2000);
  };

  return (
    <div className="p-6 max-w-md mx-auto slide-in-from-right">
      {/* Step Indicator */}
      <div className="flex gap-2 mb-8">
        {[1, 2, 3].map(i => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-all ${step >= i ? 'brand-gradient-bg' : 'bg-border'
              }`}
          />
        ))}
      </div>

      {/* Step 1: Choose type */}
      {step === 1 && (
        <div className="space-y-6 animate-in">
          <h2 className="text-3xl font-black tracking-tight text-foreground">
            O que você quer fazer?
          </h2>
          <div className="grid gap-4">
            <button
              onClick={() => { setType('SERVICE'); setStep(2); }}
              className="p-6 border-2 border-border rounded-3xl text-left hover:border-accent hover:bg-accent/5 transition-all group"
            >
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">🚀</div>
              <h4 className="font-bold text-lg text-foreground">Oferecer meu serviço</h4>
              <p className="text-sm text-muted-foreground">
                Apareça para centenas de empresas e suba no ranking.
              </p>
            </button>
            <button
              onClick={() => { setType('OPPORTUNITY'); setStep(2); }}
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
                rows={5}
                placeholder="Fale sobre o que você faz..."
                className="w-full p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent transition-all text-foreground placeholder:text-muted-foreground resize-none"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
          </div>

          <button
            onClick={() => setStep(3)}
            disabled={!formData.description}
            className="w-full py-4 bg-primary text-primary-foreground font-black rounded-2xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            Próximo Passo <ArrowRight size={18} />
          </button>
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
                    placeholder="Preço mínimo (R$)"
                    className="p-4 bg-secondary border border-border rounded-2xl outline-none focus:ring-2 focus:ring-accent text-foreground placeholder:text-muted-foreground"
                    value={formData.priceMin}
                    onChange={e => setFormData({ ...formData, priceMin: e.target.value })}
                  />
                  <input
                    type="number"
                    placeholder="Preço máximo (R$)"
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

          <button
            onClick={submit}
            disabled={!terms || isSubmitting}
            className="w-full py-4 brand-gradient-bg disabled:opacity-50 text-white font-black rounded-2xl shadow-xl hover:opacity-90 transition-all flex items-center justify-center gap-2"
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
          <button
            onClick={() => setStep(2)}
            className="w-full text-xs font-bold text-muted-foreground hover:text-foreground transition-colors"
          >
            Voltar
          </button>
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
