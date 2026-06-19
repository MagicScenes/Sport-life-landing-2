import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { particleState } from './state'

// ============================================================
// SISTEMA "ENERGIA EM FORMA"
// 8–12 mil partículas (4 mil no mobile) morfando entre:
//   0 LOGO  → 1 ONDA EKG → 2 ENXAME → 3 CORAÇÃO
// O estado inicial desenha a LOGO da academia (amostrada da
// imagem em /logo-sportlife.png). progress/opacity são mutados
// por GSAP/ScrollTrigger fora daqui; o loop de render apenas lê
// este estado (ver ./state.js).
// ============================================================

const ACCENT = new THREE.Color('#e11d22')

// --- Geradores de alvos -------------------------------------

// Anilha: disco com furo central — usado como fallback enquanto a
// imagem da logo carrega (ou se o canvas 2D estiver indisponível)
function genAnilha(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const band = Math.random()
    let r
    if (band < 0.18) r = 0.38 + Math.random() * 0.07 // aro interno
    else if (band < 0.42) r = 1.05 + Math.random() * 0.1 // borda externa
    else r = 0.45 + Math.sqrt(Math.random()) * 0.6 // face do disco
    const a = Math.random() * Math.PI * 2
    arr[i * 3] = Math.cos(a) * r
    arr[i * 3 + 1] = Math.sin(a) * r
    arr[i * 3 + 2] = (Math.random() - 0.5) * 0.14
  }
  return arr
}

// Logo: amostra os pixels "tinta" (escuros) da imagem e distribui as
// partículas sobre eles, centralizando e escalando para a largura alvo.
// Retorna null se a imagem não puder ser lida (mantém o fallback).
function sampleLogo(img, count, targetW) {
  const W = 340
  const H = Math.max(1, Math.round((W * img.height) / img.width))
  const c = document.createElement('canvas')
  c.width = W
  c.height = H
  const ctx = c.getContext('2d', { willReadFrequently: true })
  if (!ctx) return null
  ctx.drawImage(img, 0, 0, W, H)
  let data
  try {
    data = ctx.getImageData(0, 0, W, H).data
  } catch {
    return null // canvas "tainted": cai no fallback da anilha
  }

  // máscara de "tinta" (preto, cinza e vermelho do logo sobre o fundo claro)
  let mask = new Uint8Array(W * H)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4
      if (data[i + 3] < 128) continue
      const lum = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255
      if (lum < 0.58) mask[y * W + x] = 1
    }
  }

  // contorno: mantém só os pixels de tinta que fazem fronteira com o fundo,
  // para as partículas desenharem o CONTORNO das letras (ocas).
  const ink = []
  let minX = W, maxX = 0, minY = H, maxY = 0
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x
      if (!mask[i]) continue
      // pixel interior (todos os 4 vizinhos são tinta) → não é contorno
      if (mask[i - 1] && mask[i + 1] && mask[i - W] && mask[i + W]) continue
      ink.push(x, y)
      if (x < minX) minX = x
      if (x > maxX) maxX = x
      if (y < minY) minY = y
      if (y > maxY) maxY = y
    }
  }

  const m = ink.length / 2
  if (m < 50) return null

  const bbW = Math.max(1, maxX - minX)
  const cx = (minX + maxX) / 2
  const cy = (minY + maxY) / 2
  const scale = targetW / bbW

  const arr = new Float32Array(count * 3)
  for (let p = 0; p < count; p++) {
    const k = ((Math.random() * m) | 0) * 2
    const px = ink[k] + (Math.random() - 0.5) * 0.5
    const py = ink[k + 1] + (Math.random() - 0.5) * 0.5
    arr[p * 3] = (px - cx) * scale
    arr[p * 3 + 1] = -(py - cy) * scale
    arr[p * 3 + 2] = (Math.random() - 0.5) * 0.1
  }
  return arr
}

// Onda de batimento cardíaco tridimensional
function genWave(count) {
  const g = (u, c, w) => Math.exp(-((u - c) * (u - c)) / w)
  const complex = (u) =>
    0.14 * g(u, -0.32, 0.012) + // onda P
    1.0 * g(u, 0, 0.0018) - // pico R
    0.22 * g(u, 0.09, 0.0025) + // onda S
    0.28 * g(u, 0.42, 0.022) // onda T
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const x = (Math.random() - 0.5) * 5.2
    const y = (complex(x + 1.1) + complex(x - 1.1)) * 1.15
    arr[i * 3] = x
    arr[i * 3 + 1] = y + (Math.random() - 0.5) * 0.08
    arr[i * 3 + 2] = (Math.random() - 0.5) * 0.5
  }
  return arr
}

// Enxame caótico controlado
function genSwarm(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2
    const v = Math.acos(2 * Math.random() - 1)
    const r = 0.6 + Math.pow(Math.random(), 0.5) * 1.7
    arr[i * 3] = r * Math.sin(v) * Math.cos(u)
    arr[i * 3 + 1] = r * Math.sin(v) * Math.sin(u) * 0.75
    arr[i * 3 + 2] = r * Math.cos(v) * 0.7
  }
  return arr
}

// Coração geométrico de baixa densidade
function genHeart(count) {
  const arr = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    const t = Math.random() * Math.PI * 2
    const shell = 0.82 + Math.random() * 0.18 // casca, não preenchido
    const x = 16 * Math.pow(Math.sin(t), 3)
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)
    arr[i * 3] = (x / 13) * shell * 1.05
    arr[i * 3 + 1] = (y / 13) * shell * 1.05 + 0.1
    arr[i * 3 + 2] = (Math.random() - 0.5) * 0.35
  }
  return arr
}

// --- Shaders -------------------------------------------------

const VERT = /* glsl */ `
attribute vec3 aLogo;
attribute vec3 aWave;
attribute vec3 aSwarm;
attribute vec3 aHeart;
attribute float aRand;
uniform float uProgress;
uniform float uTime;
uniform float uBeat;
uniform float uTurb;
uniform float uSize;
uniform float uIntro;
varying float vRand;

// Simplex noise 3D (Ashima Arts, MIT)
vec3 mod289(vec3 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 mod289(vec4 x){return x-floor(x*(1.0/289.0))*289.0;}
vec4 permute(vec4 x){return mod289(((x*34.0)+10.0)*x);}
vec4 taylorInvSqrt(vec4 r){return 1.79284291400159-0.85373472095314*r;}
float snoise(vec3 v){
  const vec2 C=vec2(1.0/6.0,1.0/3.0);
  const vec4 D=vec4(0.0,0.5,1.0,2.0);
  vec3 i=floor(v+dot(v,C.yyy));
  vec3 x0=v-i+dot(i,C.xxx);
  vec3 g=step(x0.yzx,x0.xyz);
  vec3 l=1.0-g;
  vec3 i1=min(g.xyz,l.zxy);
  vec3 i2=max(g.xyz,l.zxy);
  vec3 x1=x0-i1+C.xxx;
  vec3 x2=x0-i2+C.yyy;
  vec3 x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.0,i1.z,i2.z,1.0))+i.y+vec4(0.0,i1.y,i2.y,1.0))+i.x+vec4(0.0,i1.x,i2.x,1.0));
  float n_=0.142857142857;
  vec3 ns=n_*D.wyz-D.xzx;
  vec4 j=p-49.0*floor(p*ns.z*ns.z);
  vec4 x_=floor(j*ns.z);
  vec4 y_=floor(j-7.0*x_);
  vec4 x=x_*ns.x+ns.yyyy;
  vec4 y=y_*ns.x+ns.yyyy;
  vec4 h=1.0-abs(x)-abs(y);
  vec4 b0=vec4(x.xy,y.xy);
  vec4 b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.0+1.0;
  vec4 s1=floor(b1)*2.0+1.0;
  vec4 sh=-step(h,vec4(0.0));
  vec4 a0=b0.xzyw+s0.xzyw*sh.xxyy;
  vec4 a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x);
  vec3 p1=vec3(a0.zw,h.y);
  vec3 p2=vec3(a1.xy,h.z);
  vec3 p3=vec3(a1.zw,h.w);
  vec4 norm=taylorInvSqrt(vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3)));
  p0*=norm.x;p1*=norm.y;p2*=norm.z;p3*=norm.w;
  vec4 m=max(0.5-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.0);
  m=m*m;
  return 105.0*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}

void main() {
  float p = uProgress;
  // stagger por partícula para o morf parecer orgânico
  float d = aRand * 0.25;
  float t1 = smoothstep(d, 1.0 - d * 0.5, clamp(p, 0.0, 1.0));
  float t2 = smoothstep(d, 1.0 - d * 0.5, clamp(p - 1.0, 0.0, 1.0));
  float t3 = smoothstep(d, 1.0 - d * 0.5, clamp(p - 2.0, 0.0, 1.0));

  // Estado 0a — anilha: borda vibra como energia escapando
  vec3 anilha = position;
  float r = length(position.xy);
  anilha.xy += normalize(position.xy + 0.0001) * step(1.0, r) * sin(uTime * 5.0 + aRand * 40.0) * 0.02;

  // Intro: a anilha aparece e depois morfa para a LOGO (uIntro 0→1)
  vec3 state0 = mix(anilha, aLogo, uIntro);

  // Estado 2 — onda EKG pulsando a 70 bpm
  vec3 wave = aWave;
  wave.y *= 0.55 + 0.65 * uBeat;

  // Estado 3 — enxame com turbulência (curl-like noise)
  vec3 swarm = aSwarm;
  float amp = 0.35 + uTurb * 1.4;
  swarm += vec3(
    snoise(aSwarm * 0.9 + uTime * 0.28),
    snoise(aSwarm * 0.9 + 17.0 + uTime * 0.31),
    snoise(aSwarm * 0.9 + 31.0 + uTime * 0.25)
  ) * amp;

  // Estado 4 — coração pulsando devagar
  vec3 heart = aHeart * (1.0 + uBeat * 0.06);

  vec3 pos = mix(state0, wave, t1);
  pos = mix(pos, swarm, t2);
  pos = mix(pos, heart, t3);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = uSize * (0.6 + aRand * 0.9) * (300.0 / -mv.z);
  gl_Position = projectionMatrix * mv;
  vRand = aRand;
}
`

const FRAG = /* glsl */ `
uniform vec3 uColor;
uniform float uOpacity;
varying float vRand;
void main() {
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.12, d) * (0.55 + 0.45 * vRand) * uOpacity;
  if (a < 0.01) discard;
  gl_FragColor = vec4(uColor * (0.8 + 0.35 * vRand), a);
}
`

// --- Componente ----------------------------------------------

export default function Particles() {
  const mountRef = useRef(null)

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: false,
        powerPreference: 'high-performance',
      })
    } catch {
      return // WebGL indisponível: fallback é o fundo estático
    }

    const isMobile = matchMedia('(max-width: 768px)').matches
    const COUNT = isMobile ? 6000 : 14000

    renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
    renderer.setSize(innerWidth, innerHeight)
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(50, innerWidth / innerHeight, 0.1, 30)
    camera.position.z = 5

    const geo = new THREE.BufferGeometry()
    // position = ANILHA (estado-base mostrado primeiro)
    geo.setAttribute('position', new THREE.BufferAttribute(genAnilha(COUNT), 3))
    // aLogo = LOGO da academia (carrega async; até lá repete a anilha,
    // então a intro anilha→logo não distorce nada)
    const logoAttr = new THREE.BufferAttribute(genAnilha(COUNT), 3)
    geo.setAttribute('aLogo', logoAttr)
    geo.setAttribute('aWave', new THREE.BufferAttribute(genWave(COUNT), 3))
    geo.setAttribute('aSwarm', new THREE.BufferAttribute(genSwarm(COUNT), 3))
    geo.setAttribute('aHeart', new THREE.BufferAttribute(genHeart(COUNT), 3))
    const rand = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) rand[i] = Math.random()
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))

    const mat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uBeat: { value: 0 },
        uTurb: { value: 0 },
        uIntro: { value: 0 },
        uSize: { value: isMobile ? 0.095 : 0.075 },
        uColor: { value: ACCENT.clone() },
        uOpacity: { value: 1 },
      },
    })

    const points = new THREE.Points(geo, mat)
    scene.add(points)

    // Carrega a LOGO no atributo aLogo. A intro (anilha→logo) só começa
    // depois que a imagem chega E o hero aparece (particleState.heroReady).
    let logoLoaded = false
    const logo = new Image()
    logo.onload = () => {
      const pts = sampleLogo(logo, COUNT, isMobile ? 1.2 : 2.8)
      if (pts) {
        logoAttr.array.set(pts)
        logoAttr.needsUpdate = true
        logoLoaded = true
      }
    }
    logo.src = '/sport-life-particles.jpg'

    // Mouse parallax leve (lerp 0.04)
    const mouse = { x: 0, y: 0 }
    const onMouse = (e) => {
      mouse.x = (e.clientX / innerWidth) * 2 - 1
      mouse.y = (e.clientY / innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMouse)

    const onResize = () => {
      camera.aspect = innerWidth / innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(innerWidth, innerHeight)
    }
    window.addEventListener('resize', onResize)

    // Pausa quando a aba some
    let visible = true
    const onVis = () => { visible = document.visibilityState === 'visible' }
    document.addEventListener('visibilitychange', onVis)

    const clock = new THREE.Clock()
    let raf
    let introStartT = null
    const tick = () => {
      raf = requestAnimationFrame(tick)
      if (!visible || particleState.opacity < 0.01) {
        renderer.domElement.style.opacity = particleState.opacity
        return
      }
      const t = clock.getElapsedTime()
      const s = particleState

      // batimento a 70 bpm
      const phase = (t * 70) / 60
      const beat = Math.pow(Math.max(0, Math.sin(phase * Math.PI * 2)), 5)

      // Intro anilha→logo: começa quando o hero aparece e a logo carregou
      if (introStartT === null && s.heroReady && logoLoaded) introStartT = t
      let intro = 0
      if (introStartT !== null) {
        const k = Math.min(1, Math.max(0, (t - introStartT - 0.35) / 1.5))
        intro = k * k * (3 - 2 * k) // smoothstep
      }

      mat.uniforms.uTime.value = t
      mat.uniforms.uProgress.value = s.progress
      mat.uniforms.uBeat.value = beat
      mat.uniforms.uTurb.value += (s.turb - mat.uniforms.uTurb.value) * 0.06
      mat.uniforms.uIntro.value = intro
      mat.uniforms.uOpacity.value = s.opacity
      renderer.domElement.style.opacity = Math.min(1, s.opacity * 3)

      // anilha/logo à direita no hero (desktop), centra ao morfar
      const anilhaInf = Math.max(0, 1 - s.progress)
      points.position.x = isMobile ? 0 : anilhaInf * 1.8
      points.position.y = isMobile ? anilhaInf * 1.45 : 0

      // enquanto é anilha (intro<1) gira como disco; ao virar logo fica de
      // frente. Ao morfar para wave/swarm/heart, a rotação relaxa a zero.
      const spinF = (1 - intro) * anilhaInf
      points.rotation.z += 0.02 * spinF
      points.rotation.z += (0 - points.rotation.z) * 0.06 * (1 - spinF)
      points.rotation.x += ((-mouse.y * 0.10 * anilhaInf + spinF * 0.3) - points.rotation.x) * 0.04
      points.rotation.y += ((mouse.x * 0.14 * anilhaInf) - points.rotation.y) * 0.04

      renderer.render(scene, camera)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMouse)
      window.removeEventListener('resize', onResize)
      document.removeEventListener('visibilitychange', onVis)
      geo.dispose()
      mat.dispose()
      renderer.dispose()
      mount.removeChild(renderer.domElement)
    }
  }, [])

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none [&>canvas]:transition-opacity [&>canvas]:duration-300"
    />
  )
}
