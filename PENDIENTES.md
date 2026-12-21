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
- **`pnpm build` OK** (35 módulos, CSS 21.86 kB, JS 155.32 kB).
- **Aparato achicado a 640px** (pedido del 14/12): `max-width: 640px` en
  `.pagina--dex .container`, `.pokedex__disp` y `.pokedex__nota` (antes
  980px). La cabecera quedó en columna (sin `nowrap`/ellipsis en `.bajada`).
  Sigue teniendo las **dos partes: tapita + pantalla**.
- **Panel HOY + PRÓX arriba de la lista** (pedido del 14/12), dos renglones:
  1. `HOY` → **cronómetro** (rediseño del 17/12): pantalla oscura con el
     botón rojo `HOY`, fecha apagada y **hora en dígitos verdes** grandes
     monoespaciados con los **dos puntos parpadeando** (se actualiza cada
     segundo, `setInterval` en `Pokedex.jsx`),
  2. `PRÓX` (chip verde) → **próximo cumpleaños** con fecha y días
     (`Agus F · 26/12 · en 12 días`).
  - El tercer chip `DIC` (cumpleaños del mes) se **quitó de la lista**:
    el usuario sintió que saturaba → esa data vive ahora en la portada.
- **Portada "Inicio" = mini-calendario** (rediseño pedido el 14/12: "que
  parezca más un calendario y no tanto palabrerío"). En el panel derecho,
  vista inicial `vista='inicio'`:
  - `HOY` → **cronómetro** (mismo estilo que en el panel de la lista),
  - **calendario real del mes** con forma de **hoja de calendario**:
    banda de encabezado en verde con `‹ DICIEMBRE 2026 ›` (flechas para
    mover de mes, con cambio de año), fila de días
    `L M X J V S D` (lunes primero) y grilla con **líneas finas** (no
    chips sueltos),
  - celda con cumpleaños → **verde** con el nombre adentro y **al clickear
    abre la ficha** de esa persona; celda de **hoy** → número dentro de un
    **círculo rojo** (y fondo rosado),
  - el chip `N CUMPLEAÑOS` de la banda se **quitó** (17/12, "saturaba"):
    el encabezado queda en un solo renglón y nunca corta el mes
    (medido con `suwo-header.mjs`: `scrollWidth - clientWidth = 0` en
    360/390/columna angosta),
  - `PRÓX` (chip verde) → próximo cumpleaños,
  - se quitaron las filas `DEX`/`DIC`, la grilla de 12 meses y el hint
    (menos texto), y se acortó la `.bajada`.
  - **Botones del aparato**: `HOY` (rojo) → portada; `LISTA` (azul) →
    lista de cumpleaños.
  - **La portada ocupa TODA la pantalla** (en cualquier ancho): la columna
    izquierda queda oculta hasta que se toca `LISTA`, que la "despliega"
    (vuelve a 2 columnas en desktop: lista + portada/ficha).
  - Test: secuencia `inicio > clic en día del calendario > lista > detalle >
    lista > inicio` en los 8 viewports.
- **Fix de overflow en ventanas bajas** (1400×500): el `flex: 0 0 auto` del
  fallback `@media (max-height: 540px)` en `Paginas.css` se refería al
  **ancho** (el marco va en fila) → la pantalla no podía encogerse y el
  calendario la desbordaba 100px. Ahora es `flex: 1 1 auto; min-width: 0`
  (igual que `.pokedex__pantalla` base, que ahora también tiene
  `min-width: 0` porque la grilla fijaba un min-content de ~1080px).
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
(los scripts `suwo-verify.mjs` (8 viewports + clic en un día del
calendario), `suwo-cdp-test.mjs`, `suwo-debug.mjs`, `suwo-cadena*.js`,
`suwo-overflow.mjs` (qué elemento desborda), `suwo-console.mjs` (errores
de consola) y `suwo-css-check.mjs` (chequea reglas CSS en vivo) viven en
`%TEMP%\opencode\`). Si el reinicio del server/PC mató al Chrome:

```powershell
& 'C:\Program Files\Google\Chrome\Application\chrome.exe' --headless=new `
  --remote-debugging-port=9333 --user-data-dir="$env:TEMP\opencode\chrome-suwo" `
  --window-size=1440,900 about:blank
```

Capturas que deja `suwo-verify.mjs`: `suwo-fix-{desktop,tablet,mobile}-
{inicio,lista,detalle}.png` + `suwo-fix-desktop-kadabra.png`.

> Ojo con Vite: si el dev server queda con un transform cacheado viejo
> (suele pasar tras un edit con error de sintaxis), la página sirve código
> anterior → reiniciar `pnpm dev`. `suwo-verify.mjs` además desactiva la
> caché del navegador (`Network.setCacheDisabled`).

---

## 2. Decisiones del usuario (resueltas el 14/12)

1. **Ivan = Sudowoodo**: queda así. Si algún día se ve Jigglypuff es caché
   vieja → **Ctrl+F5**. (Alternativa sin usar:
   `public/img/Sudowoodo pensativo minimalista.png`.)
2. **Gabi = Snorlax**: era confirmado, pero en la tanda del 14/12 el usuario
   pidió **sombra** para Gabi → quedó `sombra: true` (avisarle: pisa la
   confirmación vieja; si quiere, vuelve a Snorlax con una línea).
3. **`Agus F` y `Fusa` (los dos 26/12)**: **son personas distintas** →
   quedan las dos filas en `MIEMBROS`.
4. **Cambios de Pokémon (tanda del 14/12)**:
   - Karen → **Lapras**, Hevieri → **Kadabra** (imagen nueva
     `public/img/pokemon/kadabra.png`, oficial-artwork nº64 de PokeAPI),
     Ivan → **Sudowoodo** (ya estaba).
   - **Sombra / "pokemon sin definir"**: `Agus F`, `Fusa`, `Gabi`,
     `Giselle`, `Aldana`, `Marcela` (Marvela), `Daro` y `Nieve` →
     `sombra: true` en `MIEMBROS`. La ficha muestra la **silueta negra**
     del Pokémon del mes con un `?` encima, badge de tipo `???`, dato
     `Pokémon: ???` y chip `?` en la lista (`.pokedex__art.es-sombra img
     { filter: brightness(0) }`).
5. **Dependencias sin uso**: **borradas todas**. `package.json` quedó con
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

1. ~~Commitear~~ → **hecho**: checkpoint previo `286fa17`, tanda del 14/12
   (ancho 640px + stats) `798bef4`, ambos en `origin/main`.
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
