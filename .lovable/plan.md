
# Plano de Lançamento B2BICO - Responsividade Total e Produção

## Resumo Executivo

Este plano transforma o B2BICO de um app mobile-only para uma aplicação responsiva completa (Mobile + Desktop) com suporte PWA, preparada para produção.

---

## 1. PWA (Progressive Web App)

### O que será feito
Instalar e configurar o plugin `vite-plugin-pwa` para habilitar funcionalidades offline e instalação na tela inicial.

### Arquivos a criar/modificar

**`vite.config.ts`** - Adicionar configuração PWA:
- Plugin VitePWA com manifest completo
- Service worker para cache offline (workbox)
- Estratégias de cache para assets e API

**`public/manifest.json`** - Manifest da aplicação:
- Nome: "B2BICO - Marketplace"
- Tema: cores da marca (roxo #8B5CF6)
- Orientação: portrait
- Display: standalone

**`public/`** - Ícones PWA:
- `icon-192.png` e `icon-512.png`
- `apple-touch-icon.png` (para iOS)

**`index.html`** - Meta tags adicionais:
- `apple-mobile-web-app-capable`
- `apple-mobile-web-app-status-bar-style`
- Link para manifest
- Theme-color meta tag

---

## 2. Layout Responsivo Desktop com Sidebar

### Arquitetura do Layout

```text
┌─────────────────────────────────────────────────────────────┐
│  DESKTOP (md+)                                              │
│  ┌──────────┬──────────────────────────────────────────────┐│
│  │          │  HEADER (brand + créditos + logout)          ││
│  │ SIDEBAR  ├──────────────────────────────────────────────┤│
│  │  - Home  │                                              ││
│  │  - Busca │     FEED EM GRID (2-3 colunas)               ││
│  │  - Criar │                                              ││
│  │  - Perfil│     Container max-w-7xl                      ││
│  │          │                                              ││
│  └──────────┴──────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────┐
│  MOBILE (< md)          │
│  ┌─────────────────────┐│
│  │ HEADER              ││
│  ├─────────────────────┤│
│  │                     ││
│  │ FEED (1 coluna)     ││
│  │                     ││
│  ├─────────────────────┤│
│  │ BOTTOM NAV          ││
│  └─────────────────────┘│
└─────────────────────────┘
```

### Arquivos a modificar

**`src/components/Layout.tsx`** - Reestruturação completa:
- Usar `SidebarProvider` do shadcn
- Sidebar visível apenas em `md:` (desktop)
- Bottom nav visível apenas em mobile (`md:hidden`)
- Container responsivo `max-w-7xl` no lugar de `max-w-md`

**`src/components/DesktopSidebar.tsx`** (novo):
- Logo B2BICO no topo
- Links de navegação: Home, Busca, Criar, Perfil
- Botão de logout
- Avatar e créditos do usuário

**`src/components/HomeFeed.tsx`** - Grid responsivo:
- `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` para os posts
- Ajuste de padding e espaçamento para telas grandes

**`src/components/ProfileView.tsx`** - Layout desktop:
- Bio ao lado do avatar em telas grandes
- Grid de posts com mais colunas

---

## 3. Safe Areas (Notch/Barras do Sistema)

### Arquivos a modificar

**`index.html`**:
```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
```

**`src/index.css`** - Classes utilitárias:
```css
/* Safe area insets */
.safe-top { padding-top: env(safe-area-inset-top); }
.safe-bottom { padding-bottom: env(safe-area-inset-bottom); }
.safe-left { padding-left: env(safe-area-inset-left); }
.safe-right { padding-right: env(safe-area-inset-right); }
```

**`src/components/Layout.tsx`**:
- Header com `safe-top`
- Bottom nav com `safe-bottom`

---

## 4. Pull-to-Refresh

### Implementação

**`src/hooks/usePullToRefresh.ts`** (novo):
- Hook customizado que detecta gesto de arrastar para baixo
- Threshold configurável (ex: 80px)
- Callback para recarregar dados

**`src/components/HomeFeed.tsx`**:
- Integrar hook de pull-to-refresh
- Indicador visual de loading no topo
- Função para recarregar posts (mock agora, API futura)

---

## 5. Permissões de Câmera/Galeria

### Preparação para Capacitor (futuro)

**Nota importante:** As permissões de câmera/galeria são nativas e requerem Capacitor. Por ora, vamos preparar a estrutura:

**`src/hooks/useMediaPicker.ts`** (novo):
- Hook que usa `<input type="file" accept="image/*">` como fallback web
- Estrutura preparada para integração com `@capacitor/camera` quando nativo

**`src/components/ProfileView.tsx`**:
- Botão para mudar foto de perfil usando o hook

---

## 6. Proteção do localStorage

### Robustez do carregamento inicial

**`src/App.tsx`** - Melhorias:
- Try/catch mais robusto ao parsear dados
- Validação de schema dos dados salvos
- Fallback gracioso se dados estiverem corrompidos

**`src/lib/storage.ts`** (novo):
- Funções auxiliares: `safeGetItem`, `safeSetItem`
- Validação com Zod antes de usar dados

---

## 7. Instalação de Dependências

```bash
npm install vite-plugin-pwa workbox-window
```

---

## Cronograma de Implementação

| Ordem | Tarefa | Arquivos |
|-------|--------|----------|
| 1 | PWA Setup | vite.config.ts, index.html, public/* |
| 2 | Safe Areas CSS | index.css |
| 3 | Layout Responsivo | Layout.tsx, DesktopSidebar.tsx |
| 4 | Feed Grid | HomeFeed.tsx |
| 5 | Profile Desktop | ProfileView.tsx |
| 6 | Pull-to-Refresh | usePullToRefresh.ts, HomeFeed.tsx |
| 7 | Media Picker | useMediaPicker.ts, ProfileView.tsx |
| 8 | Storage Safety | storage.ts, App.tsx |

---

## Seção Técnica

### Dependências Novas
- `vite-plugin-pwa` - Plugin para PWA no Vite
- `workbox-window` - Cliente para service worker

### Configuração PWA (vite.config.ts)
```typescript
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        name: 'B2BICO - Marketplace',
        short_name: 'B2BICO',
        theme_color: '#8B5CF6',
        background_color: '#fafafa',
        display: 'standalone',
        icons: [...]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}']
      }
    })
  ]
})
```

### Breakpoints Tailwind
- Mobile: `< 768px` (default, bottom nav)
- Desktop: `md:` e `lg:` (sidebar + grid)

### CSS Safe Areas
```css
header { padding-top: max(0.75rem, env(safe-area-inset-top)); }
.bottom-nav { padding-bottom: max(1rem, env(safe-area-inset-bottom)); }
```

### Pull-to-Refresh (simplificado)
```typescript
const usePullToRefresh = (onRefresh: () => Promise<void>) => {
  // Detecta touchstart, touchmove, touchend
  // Calcula distância do arraste
  // Dispara onRefresh quando threshold é atingido
}
```

---

## Resultado Esperado

Ao final da implementação:

1. App instalável via navegador (Add to Home Screen)
2. Funciona offline com cache de assets
3. Layout adapta automaticamente: sidebar no desktop, bottom nav no mobile
4. Feed em grid de 2-3 colunas no desktop
5. Não há sobreposição com notch ou barras do sistema
6. Gesto de pull-to-refresh funcional no mobile
7. Estrutura pronta para upload de fotos
8. Dados persistidos com segurança
