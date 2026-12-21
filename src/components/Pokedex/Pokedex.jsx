import { useEffect, useMemo, useState } from 'react'
import './Pokedex.css'

const DIAS_CORTOS = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb']

const dosDig = (n) => String(n).padStart(2, '0')

// Colores oficiales de los tipos Pokémon
const TIPOS = {
  Normal: '#a8a77a',
  Fuego: '#ee8130',
  Agua: '#6390f0',
  Eléctrico: '#f7d02c',
  Planta: '#7ac74c',
  Hielo: '#96d9d6',
  Lucha: '#c22e28',
  Veneno: '#a33ea1',
  Tierra: '#e2bf65',
  Volador: '#a98ff3',
  Psíquico: '#f95587',
  Bicho: '#a6b91a',
  Roca: '#b6a136',
  Fantasma: '#735797',
  Dragón: '#6f35fc',
  Acero: '#b7b7ce',
  Hada: '#d685ad',
}

// Un Pokémon representativo por cada mes del año
const MESES = {
  1: { nombre: 'Enero', corto: 'ENE', pokemon: 'Charizard', img: '/img/pokemon/charizard.png', tipos: ['Fuego', 'Volador'] },
  2: { nombre: 'Febrero', corto: 'FEB', pokemon: 'Jigglypuff', img: '/img/pokemon/jigglypuff.png', tipos: ['Hada'] },
  3: { nombre: 'Marzo', corto: 'MAR', pokemon: 'Bulbasaur', img: '/img/pokemon/bulbasaur.png', tipos: ['Planta', 'Veneno'] },
  4: { nombre: 'Abril', corto: 'ABR', pokemon: 'Vaporeon', img: '/img/pokemon/vaporeon.png', tipos: ['Agua'] },
  5: { nombre: 'Mayo', corto: 'MAY', pokemon: 'Pikachu', img: '/img/pokemon/pikachu.png', tipos: ['Eléctrico'] },
  6: { nombre: 'Junio', corto: 'JUN', pokemon: 'Lapras', img: '/img/pokemon/lapras.png', tipos: ['Agua', 'Hielo'] },
  7: { nombre: 'Julio', corto: 'JUL', pokemon: 'Snorlax', img: '/img/pokemon/snorlax.png', tipos: ['Normal'] },
  8: { nombre: 'Agosto', corto: 'AGO', pokemon: 'Alakazam', img: '/img/pokemon/alakazam.png', tipos: ['Psíquico'] },
  9: { nombre: 'Septiembre', corto: 'SEP', pokemon: 'Scizor', img: '/img/pokemon/scizor.png', tipos: ['Bicho', 'Acero'] },
  10: { nombre: 'Octubre', corto: 'OCT', pokemon: 'Gengar', img: '/img/pokemon/gengar.png', tipos: ['Fantasma', 'Veneno'] },
  11: { nombre: 'Noviembre', corto: 'NOV', pokemon: 'Dragonite', img: '/img/pokemon/dragonite.png', tipos: ['Dragón', 'Volador'] },
  12: { nombre: 'Diciembre', corto: 'DIC', pokemon: 'Delibird', img: '/img/pokemon/delibird.png', tipos: ['Hielo', 'Volador'] },
}

// Miembros de SUWO: sumá o quitá filas acá mismo
// Si la fila trae `pokemon`/`img`/`tipos`, se usa ese Pokémon en vez del del mes.
const MIEMBROS = [
  { nombre: 'Hevieri', mes: 12, dia: 6, pokemon: 'Kadabra', img: '/img/pokemon/kadabra.png', tipos: ['Psíquico'] },
  { nombre: 'Nahuel', mes: 1, dia: 5, pokemon: 'Slowpoke', img: '/img/pokemon/slowpoke.png', tipos: ['Agua', 'Psíquico'] },
  // `sombra: true` → la ficha muestra una silueta (pokemon sin definir)
  { nombre: 'Aldana', mes: 7, dia: 21, sombra: true },
  { nombre: 'Daro', mes: 10, dia: 5, sombra: true },
  { nombre: 'Karen', mes: 11, dia: 7, pokemon: 'Lapras', img: '/img/pokemon/lapras.png', tipos: ['Agua', 'Hielo'] },
  { nombre: 'Yisus', mes: 11, dia: 27, pokemon: 'Tauros', img: '/img/pokemon/tauros.png', tipos: ['Normal'] },
  { nombre: 'Nieve', mes: 12, dia: 5, sombra: true },
  { nombre: 'Nico', mes: 12, dia: 11 },
  { nombre: 'Nana', mes: 12, dia: 13, pokemon: 'Sylveon', img: '/img/pokemon/sylveon.png', tipos: ['Hada'] },
  { nombre: 'Agus F', mes: 12, dia: 26, sombra: true },
  { nombre: 'Ivan', mes: 2, dia: 28, pokemon: 'Sudowoodo', img: '/img/pokemon/sudowoodo.png', tipos: ['Roca'] },
  { nombre: 'Gabi', mes: 1, dia: 6, sombra: true },
  { nombre: 'Nox', mes: 11, dia: 18 },
  { nombre: 'Marcela', mes: 9, dia: 14, sombra: true },
  { nombre: 'Giselle', mes: 6, dia: 8, sombra: true },
  { nombre: 'Fusa', mes: 12, dia: 26, sombra: true },
  { nombre: 'Gusta', mes: 9, dia: 2 },
  { nombre: 'Hollow', mes: 1, dia: 14, pokemon: 'Mimikyu', img: '/img/pokemon/mimikyu.png', tipos: ['Fantasma', 'Hada'] },
  { nombre: 'Franco', mes: 10, dia: 10, pokemon: 'Blastoise', img: '/img/pokemon/blastoise.png', tipos: ['Agua'] },
]

const DIA_MS = 86400000

function fechaDeEsteAnio(mes, dia, anio) {
  const f = new Date(anio, mes - 1, dia)
  // si el día no existe (29 de febrero), usamos el último día del mes
  return f.getMonth() === mes - 1 ? f : new Date(anio, mes, 0)
}

function armarFichas(hoy) {
  const base = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate())

  const fichas = MIEMBROS.map((m) => {
    let prox = fechaDeEsteAnio(m.mes, m.dia, hoy.getFullYear())
    if (prox < base) prox = fechaDeEsteAnio(m.mes, m.dia, hoy.getFullYear() + 1)

    const dias = Math.round((prox - base) / DIA_MS)
    const info = m.sombra
      ? { ...MESES[m.mes], sombra: true }
      : m.pokemon
        ? { ...MESES[m.mes], pokemon: m.pokemon, img: m.img, tipos: m.tipos }
        : MESES[m.mes]

    return {
      ...m,
      id: `${m.nombre}-${m.mes}-${m.dia}`,
      info,
      prox,
      dias,
      esHoy: dias === 0,
    }
  })

  // orden de calendario: primero el cumpleaños de hoy, después los próximos
  fichas.sort((a, b) => a.prox - b.prox)
  fichas.forEach((f, i) => {
    f.num = i + 1
  })

  return fichas
}

function textoSobre(hex) {
  const n = parseInt(hex.slice(1), 16)
  const r = n >> 16
  const g = (n >> 8) & 255
  const b = n & 255
  const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255
  return lum > 0.6 ? '#17190f' : '#ffffff'
}

// Stats de la ficha: fijos y determinísticos según el nombre, así cada
// miembro queda distinto sin cargar datos. Los valores son inventados por
// ahora (si hay datos reales, se cambia solo este arreglo).
function statsDe(nombre) {
  let h = 0
  for (const c of nombre) h = (h * 31 + c.charCodeAt(0)) % 100000
  const rnd = (i, min, max) => min + ((h >> (i * 5)) % (max - min + 1))
  return [
    { label: 'Pokémon capturados', valor: rnd(0, 45, 151), max: 151 },
    { label: 'Torneos', valor: rnd(1, 2, 24), max: 24 },
    { label: 'Asistencias', valor: rnd(2, 6, 60), max: 60 },
  ]
}

function diasTexto(dias) {
  if (dias === 0) return '¡Es hoy!'
  if (dias === 1) return 'Mañana'
  if (dias < 30) return `En ${dias} días`
  if (dias < 60) return `En 1 mes`
  return `En ${Math.round(dias / 30)} meses`
}

export default function Pokedex() {
  const hoy = useMemo(() => new Date(), [])
  const fichas = useMemo(() => armarFichas(hoy), [hoy])

  // Reloj en vivo para el renglón HOY (fecha + hora)
  const [ahora, setAhora] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setAhora(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const [seleccion, setSeleccion] = useState(null)
  // 'inicio' = pantalla de portada con los datos generales (antes de elegir
  // a nadie), 'lista' = calendario, 'detalle' = ficha de una persona
  const [vista, setVista] = useState('inicio')

  // Mes/año que se muestra el mini-calendario de la portada
  const [cal, setCal] = useState(() => ({
    anio: ahora.getFullYear(),
    mes: ahora.getMonth() + 1,
  }))

  const indice = seleccion
    ? Math.max(
        0,
        fichas.findIndex((f) => f.id === seleccion)
      )
    : -1
  const actual = indice >= 0 ? fichas[indice] : null

  // Panel HOY: fecha + hora en vivo
  const fechaHoy = `${DIAS_CORTOS[ahora.getDay()]} ${dosDig(ahora.getDate())}/${dosDig(
    ahora.getMonth() + 1
  )}/${ahora.getFullYear()}`
  const horaHoy = `${dosDig(ahora.getHours())}:${dosDig(ahora.getMinutes())}:${dosDig(
    ahora.getSeconds()
  )}`

  // Los dos puntos de la hora van en su propio span para poder hacerlos
  // parpadear: el renglón HOY se lee como la pantalla de un cronómetro
  const horaCrono = (
    <b className="pokedex__hora">
      {horaHoy.split(':').map((p, i) => (
        <span key={i}>
          {i > 0 && <span className="pokedex__punto">:</span>}
          {p}
        </span>
      ))}
    </b>
  )

  const proximo = fichas.find((f) => f.dias > 0) ?? fichas[0]
  const proximoTxt = `${proximo.nombre} · ${dosDig(proximo.dia)}/${
    dosDig(proximo.mes)
  } · ${diasTexto(proximo.dias).toLowerCase()}`

  // Mini-calendario del mes elegido en la portada:
  // celdas de 1 a los días del mes, con el cumpleañero adentro.
  const celdas = useMemo(() => {
    const { anio, mes } = cal
    const hueco = (new Date(anio, mes - 1, 1).getDay() + 6) % 7 // lunes = 0
    const diasDelMes = new Date(anio, mes, 0).getDate()
    const porDia = {}
    for (const f of fichas) {
      if (f.mes === mes) (porDia[f.dia] ??= []).push(f)
    }
    const arr = Array.from({ length: hueco }, (_, i) => ({ vacio: true, k: `v${i}` }))
    for (let d = 1; d <= diasDelMes; d++) {
      arr.push({
        dia: d,
        cumple: porDia[d] ?? [],
        esHoy:
          anio === hoy.getFullYear() &&
          mes === hoy.getMonth() + 1 &&
          d === hoy.getDate(),
        k: `d${d}`,
      })
    }
    while (arr.length % 7) arr.push({ vacio: true, k: `f${arr.length}` })
    return arr
  }, [cal, fichas, hoy])

  const moverCal = (paso) => {
    setCal(({ anio, mes }) => {
      const i = mes - 1 + paso
      const f = new Date(anio, i, 1)
      return { anio: f.getFullYear(), mes: f.getMonth() + 1 }
    })
  }

  const elegir = (f) => {
    setSeleccion(f.id)
    setVista('detalle')
  }

  const mover = (paso) => {
    // sin selección arranca desde el extremo elegido (para que el D-pad
    // abra la primera o la última ficha en lugar de saltar una)
    const base = seleccion ? indice : paso > 0 ? -1 : 0
    const i = (base + paso + fichas.length) % fichas.length
    setSeleccion(fichas[i].id)
    setVista('detalle')
  }

  // Botón HOY del aparato: lleva a la portada (pantalla de inicio)
  const irAInicio = () => {
    setSeleccion(null)
    setVista('inicio')
  }

  const stats = actual ? statsDe(actual.nombre) : []

  return (
    <section className="pokedex seccion" id="pokedex">
      <div className="container">
        <header className="pokedex__cabecera">
          <span className="ojo">Calendario de la comunidad</span>
          <p className="bajada">
            Cada miembro de SUWO tiene su ficha: el Pokémon depende del mes en
            que nació. Tocá un día del calendario para abrirlo.
          </p>
        </header>

        <div className="pokedex__disp">
          <div className="pokedex__tapa">
            <span className="pokedex__lente" aria-hidden="true" />
            <span className="pokedex__marca">
              SUWO<b>DEX</b>
            </span>
            <span className="pokedex__luces" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </div>

          <div className="pokedex__marco">
            <div className="pokedex__pantalla" data-vista={vista}>
              {/* Listado / calendario */}
              <div className="pokedex__lista">
                <div className="pokedex__listaBarra">
                  <div className="pokedex__hoyFila pokedex__hoyFila--crono">
                    <span className="pokedex__chip pokedex__chip--hoy">HOY</span>
                    <span className="pokedex__hoyFecha">
                      {fechaHoy}
                      {horaCrono}
                    </span>
                  </div>
                  <div className="pokedex__hoyFila">
                    <span className="pokedex__chip pokedex__chip--prox">PRÓX</span>
                    <span className="pokedex__hoyTxt">{proximoTxt}</span>
                  </div>
                </div>

                <ul className="pokedex__items">
                  {fichas.map((f) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        className={`pokedex__ficha ${
                          f.esHoy ? 'is-hoy' : ''
                        } ${actual?.id === f.id ? 'is-sel' : ''}`}
                        aria-pressed={actual?.id === f.id}
                        onClick={() => elegir(f)}
                      >
                        <span className="pokedex__fichaNum">
                          {String(f.num).padStart(3, '0')}
                        </span>
                        <span className="pokedex__fichaNom">{f.nombre}</span>
                        <span
                          className={`pokedex__fichaTipo ${
                            f.info.sombra ? 'is-desconocido' : ''
                          }`}
                          style={
                            f.info.sombra
                              ? undefined
                              : {
                                  background: TIPOS[f.info.tipos[0]],
                                  color: textoSobre(TIPOS[f.info.tipos[0]]),
                                }
                          }
                        >
                          {f.info.sombra ? '?' : f.info.tipos[0]}
                        </span>
                        <span className="pokedex__fichaFecha">
                          {String(f.dia).padStart(2, '0')} {f.info.corto}
                        </span>
                        <span className="pokedex__fichaDias">
                          {f.esHoy ? '¡HOY!' : `en ${f.dias} d`}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Portada (sin selección) o ficha individual */}
              <div className="pokedex__detalle">
                <div className="pokedex__detalleBarra">
                  <button
                    type="button"
                    className="pokedex__volver"
                    onClick={() => setVista('lista')}
                  >
                    ◀ Lista
                  </button>
                  <span className="pokedex__num">
                    {actual
                      ? `N.º ${String(actual.num).padStart(3, '0')}`
                      : 'SUWODEX'}
                  </span>
                  <span className="pokedex__vista">
                    {actual ? 'Ficha' : 'Inicio'}
                  </span>
                </div>

                {actual ? (
                  <>
                <div
                  className={`pokedex__art ${actual.info.sombra ? 'es-sombra' : ''}`}
                >
                  <img
                    src={actual.info.img}
                    alt={actual.info.sombra ? 'Pokémon sin definir' : actual.info.pokemon}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                  {actual.info.sombra && (
                    <span className="pokedex__artSigno" aria-hidden="true">
                      ?
                    </span>
                  )}
                </div>

                <div className="pokedex__identidad">
                  <h3>{actual.nombre}</h3>
                  <div className="pokedex__tipos">
                    {actual.info.sombra ? (
                      <span className="pokedex__tipoDesconocido">???</span>
                    ) : (
                      actual.info.tipos.map((t) => (
                        <span
                          key={t}
                          style={{
                            background: TIPOS[t],
                            color: textoSobre(TIPOS[t]),
                          }}
                        >
                          {t}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {actual.esHoy && (
                  <p className="pokedex__alerta">¡Hoy cumple años!</p>
                )}

                <dl className="pokedex__datos">
                  <div>
                    <dt>Cumpleaños</dt>
                    <dd>
                      {actual.dia} de {actual.info.nombre.toLowerCase()}
                    </dd>
                  </div>
                  <div>
                    <dt>Pokémon</dt>
                    <dd>{actual.info.sombra ? '???' : actual.info.pokemon}</dd>
                  </div>
                  <div>
                    <dt>Próximo cumpleaños</dt>
                    <dd>{diasTexto(actual.dias)}</dd>
                  </div>
                </dl>

                <div className="pokedex__stats">
                  {stats.map((s) => (
                    <div className="pokedex__stat" key={s.label}>
                      <span>{s.label}</span>
                      <div className="pokedex__barra">
                        <i
                          style={{
                            width: `${Math.round((s.valor / s.max) * 100)}%`,
                          }}
                        />
                      </div>
                      <b>{s.valor}</b>
                    </div>
                  ))}
                </div>
                  </>
                ) : (
                  <div className="pokedex__inicio">
                    <div className="pokedex__inicioCuerpo">
                      <div className="pokedex__hoyFila pokedex__hoyFila--crono">
                        <span className="pokedex__chip pokedex__chip--hoy">
                          HOY
                        </span>
                        <span className="pokedex__hoyFecha">
                          {fechaHoy}
                          {horaCrono}
                        </span>
                      </div>

                      <div className="pokedex__cal">
                        <div className="pokedex__calCab">
                          <button
                            type="button"
                            className="pokedex__calNav"
                            aria-label="Mes anterior"
                            onClick={() => moverCal(-1)}
                          >
                            ‹
                          </button>
                          <span className="pokedex__calMes">
                            <b>{MESES[cal.mes].nombre}</b>
                            <i>{cal.anio}</i>
                          </span>
                          <button
                            type="button"
                            className="pokedex__calNav"
                            aria-label="Mes siguiente"
                            onClick={() => moverCal(1)}
                          >
                            ›
                          </button>
                        </div>

                        <div className="pokedex__calDias" aria-hidden="true">
                          {['L', 'M', 'X', 'J', 'V', 'S', 'D'].map((d) => (
                            <span key={d}>{d}</span>
                          ))}
                        </div>

                        <div className="pokedex__calGrilla">
                          {celdas.map((c) =>
                            c.vacio ? (
                              <span
                                key={c.k}
                                className="pokedex__calCelda is-vacia"
                                aria-hidden="true"
                              />
                            ) : (
                              <button
                                key={c.k}
                                type="button"
                                className={`pokedex__calCelda ${
                                  c.cumple.length ? 'is-cumple' : ''
                                } ${c.esHoy ? 'is-hoy' : ''}`}
                                disabled={!c.cumple.length}
                                title={
                                  c.cumple.length
                                    ? `${c.dia} · ${c.cumple
                                        .map((f) => f.nombre)
                                        .join(' y ')}`
                                    : `${c.dia}`
                                }
                                onClick={() =>
                                  c.cumple.length && elegir(c.cumple[0])
                                }
                              >
                                <b>{c.dia}</b>
                                {c.cumple.length > 0 && (
                                  <em>{c.cumple.map((f) => f.nombre).join(' · ')}</em>
                                )}
                              </button>
                            )
                          )}
                        </div>
                      </div>

                      <div className="pokedex__hoyFila">
                        <span className="pokedex__chip pokedex__chip--prox">
                          PRÓX
                        </span>
                        <span className="pokedex__hoyTxt">{proximoTxt}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="pokedex__controles">
            <div className="pokedex__pad">
              <button
                type="button"
                className="pokedex__padArriba"
                aria-label="Ficha anterior"
                onClick={() => mover(-1)}
              >
                ▲
              </button>
              <button
                type="button"
                className="pokedex__padIzq"
                aria-label="Ficha anterior"
                onClick={() => mover(-1)}
              >
                ◀
              </button>
              <span className="pokedex__padCentro" aria-hidden="true" />
              <button
                type="button"
                className="pokedex__padDer"
                aria-label="Ficha siguiente"
                onClick={() => mover(1)}
              >
                ▶
              </button>
              <button
                type="button"
                className="pokedex__padAbajo"
                aria-label="Ficha siguiente"
                onClick={() => mover(1)}
              >
                ▼
              </button>
            </div>

            <div className="pokedex__parlante" aria-hidden="true" />

            <div className="pokedex__botones">
              <button
                type="button"
                className="pokedex__boton pokedex__boton--rojo"
                title="Ir a la portada"
                onClick={irAInicio}
              >
                HOY
              </button>
              <button
                type="button"
                className="pokedex__boton pokedex__boton--azul"
                title="Volver a la lista de cumpleaños"
                onClick={() => setVista('lista')}
              >
                LISTA
              </button>
            </div>
          </div>
        </div>

        <p className="pokedex__nota">
          {fichas[0].esHoy
            ? `Hoy cumple ${fichas[0].nombre} — su ficha está primera.`
            : `Próximo cumpleaños: ${fichas[0].nombre}, ${
                fichas[0].dias === 1 ? 'mañana' : `en ${fichas[0].dias} días`
              }.`}
        </p>
      </div>
    </section>
  )
}
