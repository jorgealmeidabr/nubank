# Nubank App Replica

Réplica PWA do Nubank com login, painel admin, Pix fictício e notificações agendadas de Pix recebido.

## Run & Operate

- `pnpm --filter @workspace/nubank-app run dev` — run the Nubank app (via workflow)
- `pnpm --filter @workspace/nubank-app run typecheck` — typecheck the app

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- React 19 + Vite + Tailwind CSS v4
- State: React Context + localStorage (no backend)
- PWA: manifest.json + service worker (`public/sw.js`)
- Design: Nu-System (Hanken Grotesk, #820ad1 primary)

## Where things live

- `artifacts/nubank-app/src/contexts/AppContext.tsx` — global state (balance, users, pix notifs, transactions)
- `artifacts/nubank-app/src/pages/` — all 10 screens
- `artifacts/nubank-app/src/components/` — BottomNav, PixNotification
- `artifacts/nubank-app/public/manifest.json` — PWA manifest
- `artifacts/nubank-app/public/sw.js` — service worker
- `artifacts/nubank-app/src/index.css` — Nu-System design tokens

## Logins padrão

| Usuário | Senha | Tipo |
|---------|-------|------|
| zerojuizo@gmail.com | Je!#2021 | Admin (acessa painel) |
| usuario | 1234 | Usuário (acessa app) |

## Architecture decisions

- Sem backend — tudo em React Context + localStorage para persistência
- Admin vai diretamente para painel; usuário comum vê splash → home
- Notificações Pix agendadas usam `setTimeout` disparado no login do usuário
- Pix enviado deduz do saldo em tempo real e adiciona ao histórico de transações
- Tailwind v4 com `@theme inline` para todos os tokens de cor Nu-System

## Product

- Login com controle de acesso por usuário (admin pode habilitar/bloquear usuários)
- Painel admin: configurar saldo, fatura, nome da conta, gerenciar usuários, agendar notificações Pix
- Fluxo completo de Pix: Área Pix → Teclado de valor → Revisar → Comprovante
- Notificação de Pix recebido aparece após timer configurado pelo admin (deduz saldo, adiciona ao histórico)
- PWA instalável no celular (manifest + service worker)
- 8 telas fiéis às referências: Splash, Login, Home, Conta, Cartão, Área Pix, Transferir, Revisar, Comprovante, Admin

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Tailwind v4 usa `--color-X` no `@theme inline`, não `tailwind.config.js`
- Ao mudar usuários no contexto, re-login é necessário para aplicar o novo `displayName`
- Service worker em dev é registrado mas não interfere com HMR

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
