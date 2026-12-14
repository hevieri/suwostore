# PENDIENTES — SUWO / Pokédex de cumpleaños

> Actualizado 14/12/2026. Build OK. Los tests de clic/viewport se corrieron
> vía CDP (Chrome headless + `Emulation.setDeviceMetricsOverride`), así que
> ya no hace falta probar "a mano" lo que está marcado como VERIFICADO.

---

## 1. HECHO y VERIFICADO (tests automatizados)

- **El sitio es solo la Pokédex**: sin Navbar, Footer, Home ni router.
- **Sin scroll** en desktop y mobile (medido, no solo por CSS):
  | Viewport | scrollW×scrollH | Resultado |
  |---|---|---|
  | 1440×900 | 1440×900 | sin scroll |
  | 1414×807 | 1414×807 | sin scroll |
  | 820×1180 | 820×1180 | sin scroll |
  | 768×1024 | 768×1024 | sin scroll |
  | **390×844** | 390×844 | sin scroll (ancho real, vía CDP) |
  | 360×740 | 360×740 | sin scroll |
  | 844×390 (acostado) | 844×744 | scrollea (fallback `max-height:540px`, a propósito) |
  | 1400×500 (ventana baja) | 1400×707 | scrollea (mismo fallback) |
- **El tamaño NO cambia al clickear** (ítem viejo nº1): Δ = 0 en los 8
  casos, midiendo `.pokedex__disp` y `.pokedex__pantalla` antes de clic →
  después de clic (ficha) → y al volver a LISTA.
  - Fix aplicado en esta sesión: `.pokedex__disp` ahora tiene
    `flex: 1 1 auto` en **todos** los anchos (antes solo desde 900px → en
    tablet 820px la ficha achicaba el aparato 277px al clickear).
  - Fix 2: en el fallback `@media (max-height: 540px)` la pantalla ahora
    tiene altura propia `clamp(300px, 68vh, 560px)` → en celular acostado
    el aparato tampoco cambia de tamaño entre LISTA y FICHA.
- **Vista DETALLE en mobile probada**: botón `◀ Lista` visible y funciona,
  el detalle scrollea adentro (433px de contenido en 384px de pantalla),
  el D-pad ▶/◀ cambia de ficha sin tocar el tamaño, botón LISTA vuelve.
- **Ancho real 390px probado** (ítem viejo nº3): resuelto con CDP
  `Emulation.setDeviceMetricsOverride` — ya no hace falta forzar
  `--window-size` (que Chromium limitaba a 492px).
- **Limpieza (ítem viejo nº7)**: borrados
  `src/lib/{navegacion,reveal,utils}.js`, `src/components/ui/` y los
  componentes huérfanos `Hero, Sorteos, Venta, Testimonios, Comunidad,
  ComoFunciona, Cambio`. En `src/` solo quedan `Pokedex` + `pages`.
  (Estaban en git → recuperables con `git checkout e2f82a0 -- <ruta>`.)
- **`react-router-dom` fuera de `package.json`** (ítem viejo nº8) + `pnpm install` hecho.
- **`pnpm build` OK** (35 módulos, CSS 16.57 kB, JS 151.62 kB).
- **Aparato achicado a 640px** (pedido del 14/12): `max-width: 640px` en
  `.pagina--dex .container`, `.pokedex__disp` y `.pokedex__nota` (antes
  980px). La cabecera quedó en columna (sin `nowrap`/ellipsis en `.bajada`).
  Sigue teniendo las **dos partes: tapita + pantalla**.
- **Stats nuevas de la ficha**: `Pokémon capturados`, `Torneos`,
  `Asistencias` en **fila (3 columnas)** con barras en **verde**. Valores
  inventados pero fijos por nombre → `statsDe()` en `Pokedex.jsx`
  (`{label, valor, max}`; ancho de barra = `valor/max*100`). Cuando haya
  datos reales se cambia solo ese arreglo.
  - `.pokedex__art` ahora es `flex: 1 1 auto` (absorbe el espacio que
    sobra → la ficha no deja huecos vacíos y no crece la caja).

### Receta de los tests (se pueden re-correr)

```powershell
pnpm dev   # en una terminal
node C:\Users\hevie\AppData\Local\Temp\opencode\suwo-verify.mjs
```
Requiere Chrome headless con `--remote-debugging-port=9333`
(los scripts `suwo-verify.mjs`, `suwo-cdp-test.mjs` y `suwo-debug.mjs`
viven en `%TEMP%\opencode\`).

---

## 2. Decisiones del usuario (resueltas el 14/12)

1. **Ivan = Sudowoodo**: queda así. Si algún día se ve Jigglypuff es caché
   vieja → **Ctrl+F5**. (Alternativa sin usar:
   `public/img/Sudowoodo pensativo minimalista.png`.)
2. **Gabi = Snorlax**: **confirmado por el usuario**, no se toca.
3. **`Agus F` y `Fusa` (los dos 26/12)**: **son personas distintas** →
   quedan las dos filas en `MIEMBROS`.
4. **Dependencias sin uso**: **borradas todas**. `package.json` quedó con
   solo `react` + `react-dom` (deps) y `@vitejs/plugin-react` + `vite`
   (dev). También se fuera Tailwind del proyecto:
   - quitados `@tailwind base/components/utilities` de `src/index.css`
     (se dejó el `@layer base { … }`, que es CSS nativo y funciona igual),
   - borrados `tailwind.config.js` y `postcss.config.js`,
   - quitados `tailwindcss`, `postcss` y `autoprefixer` de devDependencies
     (los prefijos `-webkit-` que hace falta están escritos a mano).
   - `pnpm build` OK: CSS bajó de 18.05 kB → **16.45 kB**, sin warnings.
   - Ojo: si el dev server quedó abierto de antes, reiniciarlo (con las
     configs borradas el proceso viejo tira
     *"`@layer base` is used but no matching `@tailwind base` directive"*).

## 3. Sigue pendiente (opcional)

1. **Commitear y pushear** los cambios del 14/12 (ancho 640px + stats).
   El checkpoint previo ya está subido como `286fa17`. Decime si querés
   que suba esta tanda.
2. **Cambiar los valores de las stats** por datos reales (cuando los
   tengas): solo se toca `statsDe()` en `src/components/Pokedex/Pokedex.jsx`.

---

## 4. Cómo arrancar

```powershell
cd C:\Users\hevie\Downloads\hevieri\dev\suwo
pnpm dev          # → http://localhost:5173/
pnpm build        # build de producción
```

---

## 5. Receta del overlay de debug (mediciones en pantalla)

Insertar en `index.html`, justo después de `<div id="root"></div>`:

```html
<script>
  function medir() {
    const q = (s) => {
      const e = document.querySelector(s)
      if (!e) return s + ':NONE'
      const r = e.getBoundingClientRect()
      return s + '=' + Math.round(r.x) + '/' + Math.round(r.width) + 'x' + Math.round(r.height)
    }
    const out = [
      'vp=' + window.innerWidth + 'x' + window.innerHeight,
      'scrollW=' + document.documentElement.scrollWidth,
      'scrollH=' + document.documentElement.scrollHeight,
      q('.pagina--dex'), q('.container'), q('.pokedex__disp'),
      q('.pokedex__marco'), q('.pokedex__pantalla'),
    ].join('  ')
    let d = document.getElementById('mediciones')
    if (!d) {
      d = document.createElement('div')
      d.id = 'mediciones'
      d.style.cssText = 'position:fixed;left:0;top:0;z-index:99999;background:#000;color:#0f0;font:13px monospace;padding:4px'
      document.body.appendChild(d)
    }
    d.textContent = out
  }
  window.addEventListener('load', () => { medir(); setTimeout(medir, 600) })
</script>
```
