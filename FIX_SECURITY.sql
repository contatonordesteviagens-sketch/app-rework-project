-- Habilitar RLS nas tabelas críticas
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.activity_events ENABLE ROW LEVEL SECURITY;

-- Política para PROFILES:
-- Todo mundo pode ver (leitura pública para exibição de perfil), MAS...
-- Pelo aviso de segurança, você talvez queira restringir campos sensíveis.
-- Por enquanto, vamos manter leitura pública mas restringir UPDATE.

CREATE POLICY "Public profiles are viewable by everyone" 
ON public.profiles FOR SELECT 
USING (true);

CREATE POLICY "Users can insert their own profile" 
ON public.profiles FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own profile" 
ON public.profiles FOR UPDATE 
USING (auth.uid() = user_id);

-- Política para ACTIVITY_EVENTS (Segurança Crítica mencionada):
-- Ninguém deve ver eventos dos outros, apenas os seus.
CREATE POLICY "Users can view their own activity" 
ON public.activity_events FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own activity" 
ON public.activity_events FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Política para POSTS:
CREATE POLICY "Posts are viewable by everyone" 
ON public.posts FOR SELECT 
USING (true);

CREATE POLICY "Users can insert their own posts" 
ON public.posts FOR INSERT 
WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts" 
ON public.posts FOR UPDATE 
USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts" 
ON public.posts FOR DELETE 
USING (auth.uid() = user_id);
