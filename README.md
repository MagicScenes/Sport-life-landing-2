# Sport Life — Landing Page Imersiva

Landing page da **Academia Sport Life** (Rua Rio Paraná, 201, Jardim Santo Amaro, Cambé, PR). Reconstruída como experiência imersiva: preloader de EKG, sistema 3D de partículas que morfa ao longo do scroll, capítulos claro/escuro e micro-interações de assinatura.

> A versão anterior (single-file HTML, tema vermelho/preto, com blog) está preservada em [`legacy/index.html`](./legacy/index.html).

## Rodando

```bash
npm install
npm run dev      # desenvolvimento (http://localhost:5173)
npm run build    # produção (gera dist/)
```

## Stack

- React 19 + Vite
- Tailwind CSS 3.4 (tokens em variáveis CSS)
- GSAP 3 + ScrollTrigger (coreografia de scroll)
- Lenis (smooth scroll)
- Three.js (Points + ShaderMaterial — sistema de partículas, lazy-loaded)
- Lucide React (ícones pontuais)

## Sistema de partículas "Energia em Forma"

Um único canvas fixo atravessa a página morfando entre quatro estados, com scrub pelo ScrollTrigger ([src/three/Particles.jsx](./src/three/Particles.jsx)):

| Estado | Seção | Forma |
|---|---|---|
| 0 | Hero | Anilha girando (disco com furo) |
| 1 | Modalidades | Onda de EKG pulsando a 70 bpm |
| 2 | Avaliação Física | Enxame turbulento (responde à velocidade do scroll) |
| 3 | CTA Final | Coração geométrico pulsando |

10 mil partículas no desktop, 4 mil no mobile. Render pausado com a aba oculta; desativado em `prefers-reduced-motion` ou sem WebGL.

## Identidade visual (ETAPA PENDENTE)

Os tokens vivem em [src/index.css](./src/index.css). **Antes de publicar**, extraia as duas cores dominantes do logo oficial (PNG ou screenshot do Instagram [@academiasportlifeof](https://www.instagram.com/academiasportlifeof)) e substitua:

- `--brand-primary` (+ `--brand-primary-rgb`)
- `--brand-accent` (+ `--brand-accent-rgb`)

Os pares hex/RGB devem ser atualizados juntos (o RGB alimenta os modificadores de opacidade do Tailwind). A troca reflete no site inteiro, incluindo as partículas (cor em `src/three/Particles.jsx`, constante `ACCENT`).

## Conteúdo editável

Todo o conteúdo dinâmico está em arrays no topo de [src/data.js](./src/data.js): modalidades, estrutura, equipe, planos, depoimentos, horários e links de WhatsApp. Pendências com a cliente estão marcadas com `// CONFIRMAR COM CLIENTE`:

- Valores dos planos (hoje "R$ consultar")
- Horário de sábado
- Fotos reais da academia (hoje placeholders do Unsplash)
- Retrato e citação real da Fernanda Rios
- Nomes/fotos dos demais professores
- Depoimentos reais (Google/Instagram)
- Números dos contadores (alunos ativos, aulas/semana)
- Política de aula experimental gratuita (título do CTA final)

## Contato configurado

- WhatsApp: links `wa.me/5543988002315` com mensagens pré-preenchidas por contexto
- Telefone: (43) 3251-1500
- Indicador "ABERTO AGORA" calculado em tempo real contra o fuso de Brasília (seg–sex 05h–22h)

## SEO

Title/description locais, Open Graph e JSON-LD `ExerciseGym` (endereço, telefone, horários, geolocalização) em [index.html](./index.html).
