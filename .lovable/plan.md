
# Plano de Correção: Erros de Build e Espaçamentos do Feed

## Erros Identificados

### 1. **Erro: Import duplicado do PostCard** (HomeFeed.tsx)
- Linha 12: `import PostCard from './PostCard';`
- Linha 269: `import PostCard from './PostCard';` (duplicado)
- **Solução:** Remover o import duplicado da linha 269-271

### 2. **Erro: `err` é do tipo `unknown`** (stripe-webhook/index.ts)
- Linha 26: `return new Response(err.message, { status: 400 })`
- **Solução:** Adicionar type assertion: `(err as Error).message`

### 3. **Erro: `revenue` não existe no tipo do state** (AdminDashboard.tsx)
- Linha 8: `useState({ users: 0, posts: 0 })` - não inclui `revenue`
- Linha 28: tenta usar `revenue`
- **Solução:** Adicionar `revenue: 0` ao estado inicial

### 4. **Ajuste de Espaçamento** (HomeFeed.tsx)
- Adicionar margem superior de ~5cm (aproximadamente `mt-12` ou `pt-12`) entre os filtros e o grid de cards

---

## Arquivos a Modificar

| Arquivo | Alteração |
|---------|-----------|
| `src/components/HomeFeed.tsx` | Remover import duplicado (linhas 269-271) + adicionar espaçamento `mt-12` ao grid |
| `supabase/functions/stripe-webhook/index.ts` | Corrigir tipagem do erro para `(err as Error)` |
| `src/pages/AdminDashboard.tsx` | Adicionar `revenue: 0` ao estado inicial |

---

## Seção Técnica

### HomeFeed.tsx - Remover import duplicado e ajustar espaçamento

```typescript
// Remover linhas 269-271:
// import PostCard from './PostCard';
// // Removed internal PostCard definition

// Alterar linha 235 - adicionar mt-12 para espaçamento
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 p-3 md:p-5 mt-12">
```

### stripe-webhook/index.ts - Corrigir tipagem

```typescript
// Linha 26: mudar de
return new Response(err.message, { status: 400 })
// Para:
return new Response((err as Error).message, { status: 400 })
```

### AdminDashboard.tsx - Corrigir estado inicial

```typescript
// Linha 8: mudar de
const [stats, setStats] = useState({ users: 0, posts: 0 });
// Para:
const [stats, setStats] = useState({ users: 0, posts: 0, revenue: 0 });
```

---

## Resultado Esperado

1. Build sem erros
2. Cards do feed com 5cm (~48px) de distância dos filtros
3. Todas as informações visíveis sem cortes
