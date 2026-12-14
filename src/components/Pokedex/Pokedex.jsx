import { useMemo, useState } from 'react'
import './Pokedex.css'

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
  { nombre: 'Hevieri', mes: 12, dia: 6, pokemon: 'Eevee', img: '/img/pokemon/eevee.png', tipos: ['Normal'] },
  { nombre: 'Nahuel', mes: 1, dia: 5, pokemon: 'Slowpoke', img: '/img/pokemon/slowpoke.png', tipos: ['Agua', 'Psíquico'] },
  { nombre: 'Aldana', mes: 7, dia: 21 },
  { nombre: 'Daro', mes: 10, dia: 5 },
  { nombre: 'Karen', mes: 11, dia: 7 },
  { nombre: 'Yisus', mes: 11, dia: 27, pokemon: 'Tauros', img: '/img/pokemon/tauros.png', tipos: ['Normal'] },
  { nombre: 'Nieve', mes: 12, dia: 5 },
  { nombre: 'Nico', mes: 12, dia: 11 },
  { nombre: 'Nana', mes: 12, dia: 13, pokemon: 'Sylveon', img: '/img/pokemon/sylveon.png', tipos: ['Hada'] },
  { nombre: 'Agus F', mes: 12, dia: 26 },
  { nombre: 'Ivan', mes: 2, dia: 28, pokemon: 'Sudowoodo', img: '/img/pokemon/sudowoodo.png', tipos: ['Roca'] },
  { nombre: 'Gabi', mes: 1, dia: 6, pokemon: 'Snorlax', img: '/img/pokemon/snorlax.png', tipos: ['Normal'] },
  { nombre: 'Nox', mes: 11, dia: 18 },
  { nombre: 'Marcela', mes: 9, dia: 14 },
  { nombre: 'Giselle', mes: 6, dia: 8 },
  { nombre: 'Fusa', mes: 12, dia: 26 },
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
    const info = m.pokemon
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

  const [seleccion, setSeleccion] = useState(null)
  const [vista, setVista] = useState('lista')

  const indice = Math.max(
    0,
    fichas.findIndex((f) => f.id === seleccion)
  )
  const actual = fichas[indice] ?? fichas[0]

  const hoyTxt = `${String(hoy.getDate()).padStart(2, '0')}/${String(
    hoy.getMonth() + 1
  ).padStart(2, '0')}`

  const elegir = (f) => {
    setSeleccion(f.id)
    setVista('detalle')
  }

  const mover = (paso) => {
    const i = (indice + paso + fichas.length) % fichas.length
    setSeleccion(fichas[i].id)
    setVista('detalle')
  }

  const irAHoy = () => {
    setSeleccion(fichas[0].id)
    setVista('detalle')
  }

  const stats = statsDe(actual.nombre)

  return (
    <section className="pokedex seccion" id="pokedex">
      <div className="container">
        <header className="pokedex__cabecera">
          <span className="ojo">Calendario de la comunidad</span>
          <p className="bajada">
            Cada miembro de SUWO tiene su ficha: el Pokémon y el tipo dependen del
            mes en el que nació. La Pokédex funciona como calendario — la ficha de
            hoy va primero y después siguen los próximos cumpleaños.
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
                  <span>Calendario SUWO</span>
                  <span>Hoy {hoyTxt}</span>
                </div>

                <ul className="pokedex__items">
                  {fichas.map((f) => (
                    <li key={f.id}>
                      <button
                        type="button"
                        className={`pokedex__ficha ${
                          f.esHoy ? 'is-hoy' : ''
                        } ${actual.id === f.id ? 'is-sel' : ''}`}
                        aria-pressed={actual.id === f.id}
                        onClick={() => elegir(f)}
                      >
                        <span className="pokedex__fichaNum">
                          {String(f.num).padStart(3, '0')}
                        </span>
                        <span className="pokedex__fichaNom">{f.nombre}</span>
                        <span
                          className="pokedex__fichaTipo"
                          style={{
                            background: TIPOS[f.info.tipos[0]],
                            color: textoSobre(TIPOS[f.info.tipos[0]]),
                          }}
                        >
                          {f.info.tipos[0]}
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

              {/* Ficha individual */}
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
                    N.º {String(actual.num).padStart(3, '0')}
                  </span>
                  <span className="pokedex__vista">Ficha</span>
                </div>

                <div className="pokedex__art">
                  <img
                    src={actual.info.img}
                    alt={actual.info.pokemon}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>

                <div className="pokedex__identidad">
                  <h3>{actual.nombre}</h3>
                  <div className="pokedex__tipos">
                    {actual.info.tipos.map((t) => (
                      <span
                        key={t}
                        style={{
                          background: TIPOS[t],
                          color: textoSobre(TIPOS[t]),
                        }}
                      >
                        {t}
                      </span>
                    ))}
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
                    <dd>{actual.info.pokemon}</dd>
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
                title="Ir al cumpleaños de hoy"
                onClick={irAHoy}
              >
                HOY
              </button>
              <button
                type="button"
                className="pokedex__boton pokedex__boton--azul"
                title="Volver a la lista"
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
