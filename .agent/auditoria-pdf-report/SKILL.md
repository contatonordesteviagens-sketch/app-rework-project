---
name: "auditoria-pdf-report"
description: "Geração de Relatórios PDF via Edge Functions"
---

# Skill: Geração de Relatórios PDF (Sofia Intelligence)

## Contexto

A noiva deseja ter "paz de espírito" baixando seus dados (Orçamento, Tarefas, Fornecedores) em um formato físico/imutável (PDF). A preocupação principal é não sobrecarregar o banco de dados.

## Arquitetura Solicitada (Safe & Scalable)

Utilizaremos uma arquitetura **Serverless / Edge** para geração do PDF. Isso garante que o processamento "pesado" de renderizar o documento não congestione o banco de dados principal.

### Fluxo de Dados

1.  **Trigger:** Noiva clica em "Gerar Relatório" ou pede à Sofia.
2.  **Data Fetch (Lightweight):** O frontend (ou Edge Function) busca apenas o JSON cru do Supabase via REST API.
    - _Carga:_ ~5kb-50kb de texto JSON.
    - _Impacto no Banco:_ Insignificante (equivalente a abrir a dashboard).
3.  **PDF Generation (Compute Heavy):**
    - Uma **Edge Function (Supabase Functions)** ou **Browser Worker (`@react-pdf/renderer`)** recebe o JSON.
    - A renderização visual acontece na memória dessa função isolada.
4.  **Delivery:**
    - O PDF é gerado e devolvido como Blob/Stream para download direto.
    - _Opcional:_ Salvar cópia no Supabase Storage para histórico.

## Stack Técnica Recomendada

- **Lib:** `@react-pdf/renderer` (Permite desenhar PDFs usando sintaxe React/JSX family).
- **Execução:** Client-side (Navegador) para custo zero de servidor, OU Edge Function para maior robustez em mobile.
- **Design:** Layout minimalista, focado em "Impressão".

## Estrutura do Relatório

1.  **Capa:** Nome do Casal, Data, Foto de Capa (se houver).
2.  **Resumo Executivo (Sofia):** Texto gerado pela IA "Olá [Nome], aqui está o status do seu sonho...".
3.  **Financeiro:** Tabela de Orçamento (Previsto vs Gasto).
4.  **Checklist:** Tarefas Pendentes e Próximos Prazos.
5.  **Fornecedores:** Lista de contatos contratados.

## Next Steps

1.  Instalar `@react-pdf/renderer`.
2.  Criar componente `WeddingReportDocument.tsx`.
3.  Adicionar botão de download no `BrideSettingsPage` ou `BrideDashboard`.
