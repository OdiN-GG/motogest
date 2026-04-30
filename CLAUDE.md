# MotoGest — Claude Context

## Projeto

App mobile para motociclistas entregadores. Controle de consumo, ganhos, manutenção e metas.

## Monorepo (pnpm + turborepo)

```
apps/
  mobile/   → Expo (React Native + NativeWind)
  api/      → Fastify
  web/      → Astro
packages/
  types/    → tipos compartilhados
```

## Stack mobile

- Expo SDK + expo-router (file-based routing)
- NativeWind (Tailwind para RN, mas a maioria das telas usa StyleSheet)
- DM Sans + DM Serif Display (fontes)

## Design de referência

Pasta: `apps/mobile/uie lcaude disigner/`

| Arquivo | Conteúdo |
|---|---|
| `screens-auth.jsx` | Splash, Login, Cadastro (3 passos), EsqueciSenha |
| `screens-1.jsx` | Onboarding, Dashboard |
| `screens-2.jsx` | Corrida (ao vivo) + TripAnalysis overlay |
| `screens-3.jsx` | Abastecimento, Manutenção |
| `screens-4.jsx` | Ganhos, Relatório |
| `screens-5.jsx` | Metas, PerfilMoto |
| `screens-mapa.jsx` | Mapa (postos, oficinas, acessórios) |
| `styles.css` | Tokens CSS do design (referência) |
| `mg-primitives.jsx` | Componentes base do design |

## Design system (theme.ts)

```ts
bg: '#0F0F0F'       card: '#161616'     card2: '#1C1C1C'
border: '#242424'   border2: '#2E2E2E'
primary: '#FF5E1A'  primarySoft: rgba(255,94,26,0.12)  primaryGlow: rgba(255,94,26,0.35)
green: '#2ECC71'    red: '#FF4444'      yellow: '#FFB020'
text: '#F5F5F5'     text2: '#A8A8A8'    text3: '#666666'
serif: 'DMSerifDisplay_400Regular'
sans: 'DMSans_400Regular'  sansMedium: '...500'  sansSemiBold: '...600'  sansBold: '...700'
```

## Componentes UI (`components/ui/`)

| Componente | Props principais |
|---|---|
| `Button` | `variant` (primary/ghost/danger), `loading` — só aceita string como children |
| `Input` | `label`, `prefix`, `suffix`, `secureTextEntry` |
| `Card` | `highlighted`, `highlightColor` |
| `Header` | `title`, `back`, `onBack`, `action` |
| `Chip` | `label`, `selected`, `onPress` |
| `Badge` | `variant` (ok/warn/danger) |
| `ProgressBar` | `value` (0–100), `color` |
| `Stagger` | animação de entrada em cascata |

## Ícones (`components/icons/index.tsx`)

Usa `@expo/vector-icons` (Ionicons). Principais: IcBike, IcGauge, IcRoute, IcFuel, IcCoin, IcWrench, IcBell, IcLock, IcShield, IcArrowL/R, IcChevD/U/R, IcPlus, IcCheck, IcEdit, IcTarget, IcDoc, IcCal, IcMap, IcSpark, IcAlert, IcUser, IcCog.

## Rotas (expo-router)

```
app/
  login.tsx
  cadastro.tsx
  esqueci.tsx
  onboarding.tsx
  splash.tsx
  abastecimento.tsx
  metas.tsx          ← tela full (fora de tabs)
  relatorio.tsx
  mapa.tsx
  modal.tsx
  (tabs)/
    _layout.tsx      → tabs: index, ganhos, corrida, manutencao, perfil
    index.tsx        → Dashboard
    ganhos.tsx
    corrida.tsx
    manutencao.tsx
    perfil.tsx
```

## Padrões de UI (fidelidade ao design)

### Auth screens (login, cadastro, esqueci)
- Layout **flat** no fundo escuro — sem card wrapper envolvendo o formulário
- Header: `<Header title="..." onBack={...} />`
- Ícone do logo: `64×64`, `borderRadius: 18`, bg `theme.primary` sólido, sombra `primaryGlow`
- Inputs sem prefix emoji — campos limpos

### Progress de steps (cadastro)
- 3 segmentos de linha (`height: 4`, `borderRadius: 100`) — NÃO pills com texto
- Cor primária nos steps concluídos

### Onboarding
- Ícone: container 200×200 com 3 camadas — glow radial + ring + círculo interno (116×116, card bg, border colorida)
- Kicker colorido acima do título
- Dots: 6px inativo → 26px ativo (pill)

### Telas principais (tabs)
- Header da dashboard: data label + saudação (`theme.serif`) + bell com ponto vermelho
- Cards de stats: icon + label uppercase small + valor (`theme.serif`)
- Gráfico de barras: interativo, barra ativa em primary, inativa em border2
- Segmented control: bg `theme.card`, active = `theme.primary` com texto `#0F0F0F`

### Manutenção
- Ícone de item: `40×40`, `borderRadius: 12`, bg colorida soft
- Badge de urgência inline

### Metas
- Hero card com glow radial no canto superior direito
- Ícone de meta: `40×40`, `borderRadius: 12`, `color + '22'` como bg

## hooks

- `useCountUp(target, { duration, decimals, key })` → string animada para exibição de números

## Status das telas (última revisão: 2026-04-30)

| Tela | Status | Design ref |
|---|---|---|
| login.tsx | ✅ | screens-auth.jsx Login |
| esqueci.tsx | ✅ | screens-auth.jsx EsqueciSenha |
| cadastro.tsx | ✅ | screens-auth.jsx Cadastro |
| onboarding.tsx | ✅ | screens-1.jsx Onboarding |
| splash.tsx | ✅ | screens-auth.jsx Splash |
| (tabs)/index.tsx | ✅ | screens-1.jsx Dashboard |
| (tabs)/ganhos.tsx | ✅ | screens-4.jsx Ganhos |
| (tabs)/corrida.tsx | ✅ | screens-2.jsx Corrida + TripAnalysis |
| (tabs)/manutencao.tsx | ✅ | screens-3.jsx Manutencao |
| (tabs)/perfil.tsx | ✅ | screens-5.jsx PerfilMoto (SVG ring) |
| abastecimento.tsx | ✅ | screens-3.jsx Abastecimento |
| metas.tsx | ✅ | screens-5.jsx Metas |
| mapa.tsx | ✅ | screens-mapa.jsx Mapa |
| relatorio.tsx | ✅ | screens-4.jsx Relatorio |

## Notas técnicas importantes

- `Button` só aceita **string** como children — não passar ícones JSX como filhos
- `perfil.tsx` usa `react-native-svg` para o anel de saúde (disponível no projeto)
- Corrida usa overlay inline (`StyleSheet.absoluteFill`) em vez de Modal
- Mapa usa faux map com grid de linhas + pins posicionados por `%`
- `useCountUp(target, { duration, decimals, key })` — `key` muda reseta a animação
