// Estado compartilhado do sistema de partículas.
// GSAP/ScrollTrigger mutam; o loop de render só lê.
// Vive em módulo próprio para o App não puxar o three.js
// no bundle inicial (Particles é lazy).
export const particleState = {
  progress: 0, // 0 logo · 1 onda EKG · 2 enxame · 3 coração
  opacity: 1,
  turb: 0,
  heroReady: false, // true quando o preloader sai: dispara a intro anilha→logo
}
