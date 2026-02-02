
# Plano de Correção: Layout, Espaçamentos e Navegação

## Resumo dos Problemas Identificados

Analisando as capturas de tela, identifiquei os seguintes problemas:

1. **Informações cortadas** - Títulos e descrições aparecem truncados sem indicação visual clara
2. **Espaçamentos inadequados** - Cards precisam de melhor organização interna
3. **Botão "Início" não funciona** - A navegação para o topo do feed não está funcionando corretamente
4. **Cards muito densos no desktop** - Muita informação em pouco espaço

---

## Correções Propostas

### 1. Melhorar o PostCard com informações expansíveis

**Arquivo:** `src/components/HomeFeed.tsx`

Alterações no componente `PostCard`:

- Adicionar estado para expandir/recolher descrição
- Mudar `line-clamp-2` para descrição com botão "ver mais"
- Ajustar espaçamentos internos (`p-4` → `p-5` no mobile, `p-6` no desktop)
- Título com truncamento adequado e altura máxima
- Remover informações desnecessárias em visualização compacta
- Adicionar indicador visual quando texto está truncado

**Visual proposto:**
```text
┌─────────────────────────────────┐
│ CATEGORIA               [BADGE] │
│                                 │
│ Título do Post                  │
│                                 │
│ Descrição com até 3 linhas...   │
│ [ver mais]                      │
│                                 │
│ VALOR MÉDIO           ★ 4.5    │
│ R$ 3.000                        │
│                                 │
│ ─────────────────────────────── │
│ ♡  ➤              [WA] [IG]    │
└─────────────────────────────────┘
```

### 2. Corrigir espaçamentos e responsividade

**Arquivo:** `src/components/HomeFeed.tsx`

- Aumentar padding interno dos cards: `p-5 md:p-6`
- Ajustar gap entre elementos: `gap-3` → `gap-4`
- Melhorar espaçamento do grid: `gap-4 md:gap-6` → `gap-5 md:gap-8`
- Adicionar `min-h` para garantir altura mínima consistente

### 3. Corrigir botão "Início" na navegação

**Arquivo:** `src/components/Layout.tsx`

O problema é que o `window.scrollTo` pode não funcionar se o container de scroll não for a janela. Vou corrigir:

- Usar `ref` para o container principal
- Implementar scroll correto para o feed
- Adicionar navegação programática com `useNavigate` antes do scroll

**Arquivo:** `src/components/DesktopSidebar.tsx`

- Adicionar mesma lógica de scroll para o link "Início" no desktop

### 4. Ajustar filtros fixos que cortam conteúdo

**Arquivo:** `src/components/HomeFeed.tsx`

- A barra de filtros está com `sticky top-16 md:top-[73px]` mas pode estar sobrepondo conteúdo
- Ajustar `padding-top` do grid para compensar a altura dos filtros
- Verificar z-index para evitar sobreposição

---

## Arquivos a Modificar

| Arquivo | Alteração |
|---------|-----------|
| `src/components/HomeFeed.tsx` | Refatorar PostCard com expansão, melhorar espaçamentos, ajustar grid |
| `src/components/Layout.tsx` | Corrigir lógica de scroll para "Início" |
| `src/components/DesktopSidebar.tsx` | Adicionar scroll-to-top no link "Início" |
| `src/index.css` | Adicionar classes utilitárias para truncamento inteligente |

---

## Seção Técnica

### PostCard com estado expansível

```typescript
const PostCard = ({ post, ... }) => {
  const [expanded, setExpanded] = useState(false);
  
  return (
    <div className="bg-card rounded-2xl p-5 md:p-6 ...">
      {/* Descrição com toggle */}
      <p className={`text-sm text-muted-foreground ${expanded ? '' : 'line-clamp-3'}`}>
        {post.description}
      </p>
      {post.description.length > 120 && (
        <button onClick={() => setExpanded(!expanded)}>
          {expanded ? 'ver menos' : 'ver mais'}
        </button>
      )}
    </div>
  );
};
```

### Scroll para o topo corrigido

```typescript
// Layout.tsx - NavLink para "Início"
onClick={(e) => {
  if (path === '/') {
    e.preventDefault();
    navigate('/');
    // Aguardar navegação e então fazer scroll
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 100);
  }
}}
```

### Espaçamentos atualizados

```typescript
// Grid de posts
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 p-4 md:p-8">

// PostCard
<div className="p-5 md:p-6">
  <h3 className="text-base md:text-lg font-bold leading-snug line-clamp-2 mb-3">
  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
</div>
```

---

## Resultado Esperado

Após implementação:

1. Títulos e descrições não serão mais cortados abruptamente
2. Usuários poderão expandir descrições longas com "ver mais"
3. Espaçamentos consistentes em mobile e desktop
4. Botão "Início" voltará ao topo do feed corretamente
5. Cards com visual mais limpo e organizado
6. Melhor legibilidade em todas as resoluções
