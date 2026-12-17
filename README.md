# JB Oceanic Services OCESE S.A.

Sitio web de la agencia marítima JB OCESE (Esmeraldas, Ecuador). Hecho con **Astro**, **Tailwind CSS 4** y **GSAP**.

## Uso

Requiere Node 22.23.4 o superior.

```bash
npm install
npm run dev      # http://localhost:2020, con recarga en vivo
npm run build    # sitio estático en dist/
npm run preview  # revisa lo compilado
npm run check    # tipos
```

## Dónde está cada cosa

| Qué | Archivo |
|---|---|
| Teléfono, correo, servicios y etapas de la escala | `src/data/sitio.ts` |
| Colores, tipografía y botones | `src/styles/global.css` |
| Carta náutica animada | `src/components/Escala.astro`, `src/scripts/escala.ts` |
| Banderas de señales | `src/scripts/banderas.ts` |
| Formularios (EmailJS) | `src/components/Formulario.astro` |

## Docker

```bash
docker build -f dockerfile -t jb-ocese .
docker run -p 2020:2020 jb-ocese
```

## Autor

[@Joaokiller360](https://www.github.com/Joaokiller360)
