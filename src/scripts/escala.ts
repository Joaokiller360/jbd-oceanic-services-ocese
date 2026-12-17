import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const seccion = document.querySelector<HTMLElement>('[data-escala]');

if (seccion && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const $ = <T extends Element>(s: string) => seccion.querySelector<T>(s)!;
  const $$ = <T extends Element>(s: string) => [...seccion.querySelectorAll<T>(s)];

  const mapa = $<HTMLElement>('[data-mapa]');
  const svg = mapa.querySelector('svg')!;
  const mundo = $<SVGGElement>('[data-mundo]');
  const estela = $<SVGPathElement>('[data-estela]');
  const derrota = $<SVGPathElement>('#derrota');
  const buque = $<SVGGElement>('[data-buque]');
  const lancha = $<SVGGElement>('[data-lancha]');
  const rosa = $<SVGGElement>('[data-rosa]');
  const remolcadores = $$<SVGGElement>('[data-remolcador]');
  const carros = $$<SVGRectElement>('[data-carro]');
  const pasos = $$<HTMLElement>('[data-paso]');
  const ETAPAS = pasos.length;

  seccion.dataset.viva = '';
  // El encuadre lo lleva la cámara, en píxeles
  svg.removeAttribute('viewBox');

  const largo = derrota.getTotalLength();
  const punto = (f: number) => derrota.getPointAtLength(f * largo);
  const fraccion = (x: number, y: number) => {
    let mejor = 0;
    let d = Infinity;
    for (let i = 0; i <= 600; i++) {
      const p = punto(i / 600);
      const q = (p.x - x) ** 2 + (p.y - y) ** 2;
      if (q < d) [d, mejor] = [q, i / 600];
    }
    return mejor;
  };
  const fondeo = fraccion(640, 420);
  const embarque = fraccion(765, 640);
  const bocana = fraccion(1000, 985);
  const muelle = fraccion(1260, 1042);

  const e = {
    buque: 0.05, x: 560, y: 470, zoom: 0.95,
    lancha: 0, lanchaVisible: 0, remolque: 0, carga: 0,
  };
  let ancho = 0;
  let alto = 0;

  const poner = (n: Element, x: number, y: number, giro: number) =>
    n.setAttribute('transform', `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${giro.toFixed(2)})`);

  function pintar() {
    const k = (e.zoom * Math.max(ancho, alto)) / 1200;
    mundo.setAttribute(
      'transform',
      `translate(${(ancho / 2 - e.x * k).toFixed(2)} ${(alto / 2 - e.y * k).toFixed(2)}) scale(${k.toFixed(4)})`,
    );

    const p = punto(e.buque);
    const a = punto(Math.max(0, e.buque - 0.012));
    const b = punto(Math.min(1, e.buque + 0.012));
    const giro = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    poner(buque, p.x, p.y, giro);
    estela.style.strokeDashoffset = String(1 - e.buque);

    // La lancha sale del puerto, se abarloa al buque y lo acompaña
    const r = (giro * Math.PI) / 180;
    const lx = p.x + Math.cos(r) * 14 + Math.sin(r) * 24;
    const ly = p.y + Math.sin(r) * 14 - Math.cos(r) * 24;
    const t = e.lancha;
    const ox = 1130, oy = 930;
    const vx = ox + (lx - ox) * t + Math.sin(t * Math.PI) * 50;
    const vy = oy + (ly - oy) * t - Math.sin(t * Math.PI) * 60;
    const rumbo = (Math.atan2(ly - oy, lx - ox) * 180) / Math.PI;
    poner(lancha, vx, vy, t < 0.92 ? rumbo : rumbo + ((t - 0.92) / 0.08) * (giro - rumbo + (giro - rumbo < -180 ? 360 : 0)));
    lancha.setAttribute('opacity', String(e.lanchaVisible));

    // Dos remolcadores empujan el costado hacia el muelle
    remolcadores.forEach((n, i) => {
      const lado = i ? 50 : -52;
      poner(n, p.x + lado, p.y - 38 - (1 - e.remolque) * 150, 90);
      n.setAttribute('opacity', String(Math.min(1, e.remolque * 2.5)));
    });

    carros.forEach((c, i) => {
      const vaiven = (1 - Math.cos((e.carga * 3 + i * 0.33 * Math.min(1, e.carga * 4)) * Math.PI * 2)) / 2;
      c.setAttribute('y', String(1082 - vaiven * 46));
    });
    rosa.setAttribute('transform', `rotate(${(giro * 0.18).toFixed(2)})`);
  }

  const tl = gsap.timeline({ defaults: { ease: 'power1.inOut' } });
  // 0 · Aviso de arribo
  tl.to(e, { buque: fondeo * 0.55, duration: 0.95, ease: 'none' }, 0)
    // 1 · Fondeo
    .to(e, { buque: fondeo, duration: 0.65, ease: 'power2.out' }, 0.95)
    .to(e, { x: 660, y: 440, zoom: 1.55, duration: 0.65 }, 0.9)
    // 2 · Practicaje
    .to(e, { lanchaVisible: 1, duration: 0.08 }, 1.8)
    .to(e, { x: 890, y: 770, zoom: 1.45, duration: 0.55 }, 1.78)
    .to(e, { buque: embarque, duration: 0.45 }, 1.9)
    .to(e, { lancha: 1, duration: 0.55 }, 1.85)
    .to(e, { buque: bocana, duration: 0.6 }, 2.4)
    // 3 · Operación en muelle
    .to(e, { x: 1240, y: 1030, zoom: 1.9, duration: 0.5 }, 2.85)
    .to(e, { lanchaVisible: 0, duration: 0.15 }, 2.95)
    .to(e, { buque: muelle, duration: 0.42, ease: 'power2.out' }, 3)
    .to(e, { remolque: 1, duration: 0.3 }, 2.98)
    .to(e, { remolque: 0, duration: 0.2 }, 3.4)
    .to(e, { carga: 1, duration: 0.6, ease: 'none' }, 3.36)
    // 4 · Zarpe
    .to(e, { buque: 0.93, duration: 0.95, ease: 'power1.in' }, 4)
    .to(e, { x: 1560, y: 660, zoom: 0.95, duration: 0.8 }, 4);

  let activo = -1;
  const avisar = (progreso: number) => {
    const pos = progreso * ETAPAS;
    const i = Math.min(ETAPAS - 1, Math.floor(pos + 0.0001));
    pasos[Math.min(i, ETAPAS - 1)].style.setProperty('--avance', String(Math.min(1, pos - i)));
    if (i === activo) return;
    activo = i;
    pasos.forEach((p, j) => {
      p.classList.toggle('activo', j === i);
      p.classList.toggle('hecho', j < i);
      if (j !== i) p.style.setProperty('--avance', j < i ? '1' : '0');
      const boton = p.querySelector('button')!;
      if (j === i) boton.setAttribute('aria-current', 'step');
      else boton.removeAttribute('aria-current');
    });
  };

  const st = ScrollTrigger.create({
    trigger: seccion,
    start: 'top top',
    end: 'bottom bottom',
    scrub: 0.6,
    animation: tl,
    onUpdate: (s) => avisar(s.progress),
  });
  tl.eventCallback('onUpdate', pintar);

  $$<HTMLButtonElement>('[data-ir]').forEach((b) =>
    b.addEventListener('click', () => {
      const i = Number(b.dataset.ir);
      scrollTo({ top: st.start + ((st.end - st.start) * (i + 0.72)) / ETAPAS, behavior: 'smooth' });
    }),
  );

  new ResizeObserver(() => {
    ancho = mapa.clientWidth;
    alto = mapa.clientHeight;
    pintar();
  }).observe(mapa);
  avisar(0);
}
