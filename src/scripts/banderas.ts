/**
 * Empavesado: banderas del Código Internacional de Señales colgadas de un cabo,
 * con la tela dibujada por columnas para que ondee. Acepta A-Z usadas en el sitio
 * y los gallardetes numéricos 4 y 0.
 */
const AZUL = '#1c4fc4';
const ROJO = '#d3121a';
const BLANCO = '#ffffff';
const AMARILLO = '#f7c815';
const NEGRO = '#10131f';

const W = 300;
const H = 240;
type Pincel = (c: CanvasRenderingContext2D) => void;

const franjas =
  (colores: string[], vertical = false): Pincel =>
  (c) =>
    colores.forEach((color, i) => {
      c.fillStyle = color;
      const n = colores.length;
      if (vertical) c.fillRect((W / n) * i, 0, W / n + 1, H);
      else c.fillRect(0, (H / n) * i, W, H / n + 1);
    });

const recorte = (c: CanvasRenderingContext2D, puntos: number[][]) => {
  c.beginPath();
  puntos.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  c.clip();
};
const gallardete = [[0, 0], [W, H * 0.3], [W, H * 0.7], [0, H]];

const PATRONES: Record<string, Pincel> = {
  J: franjas([AZUL, BLANCO, AZUL]),
  B: (c) => {
    recorte(c, [[0, 0], [W, 0], [W * 0.72, H / 2], [W, H], [0, H]]);
    franjas([ROJO])(c);
  },
  O: (c) => {
    franjas([ROJO])(c);
    c.fillStyle = AMARILLO;
    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.fill();
  },
  C: franjas([AZUL, BLANCO, ROJO, BLANCO, AZUL]),
  E: franjas([AZUL, ROJO]),
  S: (c) => {
    franjas([BLANCO])(c);
    c.fillStyle = AZUL;
    c.fillRect(W / 3, H / 3, W / 3, H / 3);
  },
  P: (c) => {
    franjas([AZUL])(c);
    c.fillStyle = BLANCO;
    c.fillRect(W / 3, H / 3, W / 3, H / 3);
  },
  I: (c) => {
    franjas([AMARILLO])(c);
    c.fillStyle = NEGRO;
    c.beginPath();
    c.arc(W / 2, H / 2, H * 0.24, 0, Math.PI * 2);
    c.fill();
  },
  '4': (c) => {
    recorte(c, gallardete);
    franjas([ROJO])(c);
    c.fillStyle = BLANCO;
    c.fillRect(0, H * 0.42, W, H * 0.16);
    c.fillRect(W * 0.26, 0, H * 0.16, H);
  },
  '0': (c) => {
    recorte(c, gallardete);
    franjas([AMARILLO, ROJO, AMARILLO], true)(c);
  },
};

const tela = (letra: string) => {
  const lienzo = document.createElement('canvas');
  lienzo.width = W;
  lienzo.height = H;
  PATRONES[letra]?.(lienzo.getContext('2d')!);
  return lienzo;
};

const suave = (t: number) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

function montar(lienzo: HTMLCanvasElement) {
  const texto = lienzo.dataset.banderas!;
  const conLetras = lienzo.dataset.letras !== undefined;
  const letras = [...texto].map((l) => (l === ' ' ? null : { l, img: tela(l), viento: 0 }));
  const ctx = lienzo.getContext('2d')!;
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ancho = 0;
  let alto = 0;
  let inicio = 0;
  let cuadro = 0;
  let puntero = -1e4;

  const medir = () => {
    const dpr = Math.min(devicePixelRatio, 2);
    ancho = lienzo.clientWidth;
    alto = lienzo.clientHeight;
    lienzo.width = ancho * dpr;
    lienzo.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (quieto || !cuadro) pintar(quieto ? 1e6 : 0);
  };

  function pintar(ms: number) {
    const t = ms / 1000;
    ctx.clearRect(0, 0, ancho, alto);
    const unidades = letras.reduce((s, l) => s + (l ? 1.16 : 0.5), 0);
    const fw = Math.min((ancho * 0.94) / unidades, (alto * 0.56 * W) / H, 190);
    const fh = (fw * H) / W;
    const izado = suave(t / 1.5);
    const comba = Math.min(alto * 0.16, ancho * 0.06) * (1 + (1 - izado) * 1.6);
    const base = alto * 0.07 + (1 - izado) * alto * 0.6;
    const cabo = (x: number) => {
      const u = (x / ancho) * 2 - 1;
      return base + comba * (1 - u * u) + Math.sin(t * 0.9 + x * 0.004) * 2.5;
    };

    ctx.strokeStyle = 'rgba(255,255,255,.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = -4; x <= ancho + 4; x += 12) ctx.lineTo(x, cabo(x));
    ctx.stroke();

    let x0 = (ancho - unidades * fw + fw * 0.16) / 2;
    letras.forEach((b, i) => {
      if (!b) return void (x0 += fw * 0.5);
      const cerca = Math.max(0, 1 - Math.abs(puntero - (x0 + fw / 2)) / (fw * 1.6));
      b.viento += (cerca - b.viento) * 0.06;
      const abre = suave((t - 0.45 - i * 0.09) / 1.1);
      const fuerza = fh * (0.035 + b.viento * 0.07);
      const paso = 2;
      for (let dx = 0; dx < fw; dx += paso) {
        const u = dx / fw;
        const fase = t * (2.1 + b.viento * 2.4) - u * 5.2 + i * 1.7;
        const y = cabo(x0 + dx) + 3;
        const h = (fh + Math.sin(fase) * fuerza + Math.sin(fase * 0.5 + 1) * fuerza * 0.6) * abre;
        const w = Math.min(paso, fw - dx);
        ctx.drawImage(b.img, u * W, 0, (w / fw) * W, H, x0 + dx, y, w + 0.6, h);
      }
      // Pliegues: luces y sombras que viajan con la misma onda, solo sobre la tela
      const pliegue = ctx.createLinearGradient(x0, 0, x0 + fw, 0);
      for (let k = 0; k <= 8; k++) {
        const luz = Math.cos(t * (2.1 + b.viento * 2.4) - (k / 8) * 5.2 + i * 1.7);
        pliegue.addColorStop(k / 8, luz > 0 ? `rgba(255,255,255,${luz * 0.16})` : `rgba(5,8,40,${-luz * 0.3})`);
      }
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      ctx.fillStyle = pliegue;
      ctx.fillRect(x0, 0, fw, alto);
      ctx.restore();

      if (conLetras) {
        ctx.globalAlpha = abre;
        ctx.fillStyle = '#fff';
        ctx.font = `650 ${Math.max(15, fw * 0.17)}px "Archivo Variable", sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText(b.l, x0 + fw / 2, cabo(x0 + fw / 2) + fh * 1.12 + Math.max(16, fw * 0.2));
        ctx.globalAlpha = 1;
      }
      x0 += fw * 1.16;
    });
  }

  const bucle = (ms: number) => {
    inicio ||= ms;
    pintar(ms - inicio);
    cuadro = requestAnimationFrame(bucle);
  };

  new ResizeObserver(medir).observe(lienzo);
  document.fonts.ready.then(medir);
  if (quieto) return;

  new IntersectionObserver(
    ([e]) => {
      cancelAnimationFrame(cuadro);
      cuadro = e.isIntersecting ? requestAnimationFrame(bucle) : 0;
    },
    { threshold: 0.15 },
  ).observe(lienzo);
  lienzo.addEventListener('pointermove', (e) => (puntero = e.offsetX));
  lienzo.addEventListener('pointerleave', () => (puntero = -1e4));
}

document.querySelectorAll<HTMLCanvasElement>('canvas[data-banderas]').forEach(montar);
