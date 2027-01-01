import type { ReactNode } from 'react'

/*
 * Dibujos propios de las guías. Los textos van fuera del dibujo o dentro del
 * SVG como texto real; los iconos son decorativos porque el texto está al lado.
 */
const ink = '#3b2724'
const line = { stroke: ink, strokeLinecap: 'round', strokeLinejoin: 'round', strokeWidth: 1.6 } as const

const icons: Record<string, ReactNode> = {
  agua: (
    <path {...line} d="M24 6c7 9 12 15 12 22a12 12 0 0 1-24 0c0-7 5-13 12-22Z" fill="#a9d3ea" />
  ),
  alcohol: (
    <>
      <path d="M14 20h20l-2 8a8 8 0 0 1-16 0Z" fill="#b5475f" />
      <path {...line} d="M13 7h22l-3 21a8 8 0 0 1-16 0ZM24 36v6m-7 0h14" fill="none" />
    </>
  ),
  alerta: (
    <>
      <path {...line} d="M24 6 44 41H4Z" fill="#f4a3a3" />
      <path {...line} d="M24 18v11m0 5.500v.1" fill="none" strokeWidth="3" />
    </>
  ),
  animo: (
    <>
      <path {...line} d="M12 14c-6-2-8 4-7 13 3 2 6 0 7-3M36 14c6-2 8 4 7 13-3 2-6 0-7-3" fill="#a9713f" />
      <path {...line} d="M12 20c0-8 5-12 12-12s12 4 12 12v8c0 8-5 13-12 13s-12-5-12-13Z" fill="#e2b27c" />
      <path {...line} d="M19 22v.1M29 22v.1" strokeWidth="3.5" />
      <path {...line} d="M21 29h6l-3 3ZM24 32v3m-4 1c2 2 6 2 8 0" fill={ink} />
    </>
  ),
  blanda: (
    <>
      <ellipse {...line} cx="24" cy="36" fill="#b98a5a" rx="19" ry="6" />
      <path {...line} d="M11 34c-1-6 4-8 8-8-1-5 3-7 7-7 5 0 8 4 6 8 5 0 7 4 5 7-6 4-20 4-26 0Z" fill="#b98a5a" />
    </>
  ),
  calcio: (
    <path
      {...line}
      d="M14 27 27 14c-2-5 2-9 6-7 2 1 2 3 2 5 2 0 5 0 6 3 1 4-3 7-7 6L21 34c1 4-2 8-6 7-3-1-3-4-3-6-2 0-4 0-5-2-2-4 2-8 7-6Z"
      fill="#fff"
    />
  ),
  carne: (
    <>
      <path {...line} d="M8 18c4-9 17-12 26-7 9 4 9 14 3 19-5 4-9 3-13 7-5 5-13 4-16-3-2-5-2-11 0-16Z" fill="#d9626b" />
      <path d="M13 21c4-6 12-8 19-5 5 3 5 7 1 10-5 3-9 3-13 7-3 2-7 1-8-3-1-3-1-6 1-9Z" fill="#ee9a9c" />
      <circle {...line} cx="29" cy="20" fill="#fff" r="3.5" />
    </>
  ),
  cebolla: (
    <>
      <path {...line} d="M24 5c0 7 15 10 15 22 0 9-7 14-15 14S9 36 9 27C9 15 24 12 24 5Z" fill="#d9a3c0" />
      <path {...line} d="M24 13c-9 7-9 20 0 28 9-8 9-21 0-28ZM20 41l-1 3m5-3v3m4-3 1 3" fill="none" />
    </>
  ),
  chocolate: (
    <>
      <rect {...line} fill="#7a4a32" height="34" rx="2" width="26" x="11" y="7" />
      <path {...line} d="M24 7v34M11 18.300h26M11 29.700h26" stroke="#4d2c1c" />
    </>
  ),
  cuenco: (
    <>
      <path {...line} d="M10 23c1-6 6-6 8-4 1-6 9-6 11-1 4-3 9 0 9 5Z" fill="#c98a5a" />
      <path {...line} d="M5 23h38l-5 16H10Z" fill="#f2c4cf" />
    </>
  ),
  firme: (
    <>
      <rect {...line} fill="#8a5a38" height="10" rx="5" width="34" x="7" y="28" />
      <rect {...line} fill="#8a5a38" height="10" rx="5" width="24" x="13" y="17" />
      <path {...line} d="M19 28v4m10-4v4m-5-15v4" fill="none" />
    </>
  ),
  grasas: (
    <>
      <path {...line} d="M19 5h10v7c0 4 6 5 6 12v17a2 2 0 0 1-2 2H15a2 2 0 0 1-2-2V24c0-7 6-8 6-12Z" fill="#fff" />
      <path d="M14 25h20v16H14Z" fill="#e9bd4d" />
      <path {...line} d="M18 11h12" />
    </>
  ),
  macadamia: (
    <>
      <circle {...line} cx="18" cy="27" fill="#9a6a45" r="12" />
      <circle {...line} cx="33" cy="23" fill="#f3e2c2" r="10" />
      <path {...line} d="M12 22c2-3 5-4 8-3" fill="none" />
    </>
  ),
  musculo: (
    <>
      <path
        {...line}
        d="M5 20c4 0 6-3 9-4 7-2 15-1 20-2l4-5 2 5 4 2c0 4-3 5-6 5-1 5-2 7-2 10l1 10h-4l-3-10c-4 1-8 1-11 0l-3 10h-4l1-12c-2-2-3-5-3-7-2 1-4 0-5-2Z"
        fill="#e2b27c"
      />
      <path {...line} d="M15 21c2 0 4 2 4 6m10-7c-2 1-3 4-2 7" fill="none" />
    </>
  ),
  peso: (
    <>
      <rect {...line} fill="#f2c4cf" height="32" rx="5" width="36" x="6" y="9" />
      <path {...line} d="M14 24a10 10 0 0 1 20 0ZM24 24l4-6" fill="#fff" />
    </>
  ),
  uvas: (
    <>
      <path {...line} d="M24 12c0-4 2-6 5-7" fill="none" />
      <path {...line} d="M24 11c-3-6-10-6-12-3 3 4 8 5 12 3Z" fill="#8fb36b" />
      {[
        [16, 18], [24, 17], [32, 18], [20, 25], [28, 25], [24, 32], [16.5, 31], [31.5, 31], [24, 39],
      ].map(([x, y]) => (
        <circle {...line} cx={x} cy={y} fill="#8a6aa8" key={`${x}-${y}`} r="4.8" />
      ))}
    </>
  ),
  vegetales: (
    <>
      <path {...line} d="M30 17c0-6 2-10 6-12m-5 13c4-4 8-5 12-4m-14 2c-3-4-3-8-1-11" fill="none" stroke="#5f8a45" strokeWidth="3" />
      <path {...line} d="M33 21c-1 8-14 20-27 22 1-13 12-27 21-28 4 0 7 3 6 6Z" fill="#ee8d3d" />
      <path {...line} d="m17 24 4 3m-8 4 4 3m7-15 3 2" fill="none" />
    </>
  ),
  visceras: (
    <>
      <path {...line} d="M5 21c2-10 15-12 25-9 9 2 14 7 13 12-2 6-10 4-15 9-4 5-11 6-16 2-5-3-8-8-7-14Z" fill="#94434a" />
      <path {...line} d="M25 13c-2 6 0 11 5 17" fill="none" />
    </>
  ),
  vitaminas: (
    <>
      <circle {...line} cx="16" cy="30" fill="#fff" r="10" />
      <path {...line} d="m10 34 12-8" />
      <circle {...line} cx="33" cy="17" fill="#f7d489" r="9" />
      <path {...line} d="M27 14l12 6" />
    </>
  ),
  xilitol: (
    <>
      <path {...line} d="M8 12h32v26H8Z" fill="#9fd3c0" />
      <path {...line} d="m8 12 3-4 3 4 3-4 3 4 4-4 4 4 3-4 3 4 3-4 3 4" fill="#fff" />
      <rect {...line} fill="#fff" height="9" rx="3" width="20" x="14" y="21" />
    </>
  ),
  yodo: (
    <>
      <rect {...line} fill="#fff" height="28" rx="4" width="24" x="12" y="15" />
      <rect {...line} fill="#6f8fb3" height="9" rx="2" width="20" x="14" y="6" />
      <path d="M13 23h22v12H13Z" fill="#c7d8ea" />
      <text fill={ink} fontSize="10" fontWeight="700" textAnchor="middle" x="24" y="32.5">
        I
      </text>
    </>
  ),
}

export function GuideIcon({ name }: { name: string }) {
  return (
    <svg aria-hidden="true" className="size-12 shrink-0" fill="none" viewBox="0 0 48 48">
      {icons[name]}
    </svg>
  )
}

const kibble = [[17, 17], [24, 13], [31, 12], [38, 14], [45, 12], [52, 17], [21, 20], [28, 18], [35, 19], [42, 18], [49, 20]]
const cooked = [[18, 17, '#c96f5e'], [25, 13, '#ee8d3d'], [32, 15, '#c96f5e'], [39, 12, '#7da65a'], [46, 15, '#ee8d3d'], [52, 18, '#c96f5e'], [28, 19, '#7da65a'], [42, 19, '#c96f5e']] as const

function Bowl({ food, size, title }: { food: 'cooked' | 'kibble'; size: 'l' | 'm' | 's'; title: string }) {
  const width = { l: 'w-24', m: 'w-[4.75rem]', s: 'w-14' }[size]
  return (
    <div className="flex w-28 flex-col items-center justify-end text-center">
      <svg aria-hidden="true" className={width} fill="none" viewBox="0 0 70 46">
        {food === 'kibble'
          ? kibble.map(([x, y]) => (
              <circle cx={x} cy={y} fill="#b07b48" key={`${x}-${y}`} r="4.6" stroke={ink} strokeWidth="1.2" />
            ))
          : cooked.map(([x, y, fill]) => (
              <rect fill={fill} height="9" key={`${x}-${y}`} rx="2.5" stroke={ink} strokeWidth="1.2" width="10" x={x - 5} y={y - 5} />
            ))}
        <path {...line} d="M5 21h60l-7 22H12Z" fill={food === 'kibble' ? '#e8ddd6' : '#f2c4cf'} />
      </svg>
      <span className="mt-1.5 text-sm leading-5">{title}</span>
    </div>
  )
}

/** Tres momentos del cambio, con las dos comidas en cuencos distintos. */
function TransitionFigure() {
  return (
    <figure className="mt-6">
      <ol className="divide-y divide-vetkathia-border border-y border-vetkathia-border">
        <li className="py-4 sm:flex sm:items-center sm:justify-between">
          <p className="font-bold text-vetkathia-text">Al empezar</p>
          <div className="mt-2 flex justify-center gap-8 sm:mt-0">
            <Bowl food="kibble" size="l" title="Mucho pienso" />
            <Bowl food="cooked" size="s" title="Poca comida natural" />
          </div>
        </li>
        <li className="py-4 sm:flex sm:items-center sm:justify-between">
          <p className="font-bold text-vetkathia-text">Durante el cambio</p>
          <div className="mt-2 flex justify-center gap-8 sm:mt-0">
            <Bowl food="kibble" size="m" title="Cada vez menos" />
            <Bowl food="cooked" size="m" title="Cada vez más" />
          </div>
        </li>
        <li className="py-4 sm:flex sm:items-center sm:justify-between">
          <p className="font-bold text-vetkathia-text">Hacia el día 21</p>
          <div className="mt-2 flex justify-center sm:mt-0 sm:w-64">
            <Bowl food="cooked" size="l" title="Solo comida natural" />
          </div>
        </li>
      </ol>
      <figcaption className="mt-3 text-sm leading-6 text-vetkathia-muted">
        Cada cuenco es una toma distinta: no los mezcles.
      </figcaption>
    </figure>
  )
}

const bodyShapes = [
  {
    action: 'Pide cita. No esperes.',
    name: 'Le falta peso',
    text: 'Las costillas se ven y la cintura está muy marcada.',
    torso: 'M37 62c-5 14-2 26 0 38 1 8 5 12 4 20-1 10-5 18-3 28 3 12 21 12 24 0 2-10-2-18-3-28-1-8 3-12 4-20 2-12 5-24 0-38Z',
    ribs: true,
  },
  {
    action: 'Mantén su ración.',
    name: 'Peso ideal',
    text: 'Las notas al tocarlo, sin que se marquen mucho, y tiene cintura.',
    torso: 'M34 62c-8 14-6 28-4 40 2 9 5 12 4 20-1 9-4 16-2 26 4 13 32 13 36 0 2-10-1-17-2-26-1-8 2-11 4-20 2-12 4-26-4-40Z',
    ribs: false,
  },
  {
    action: 'Pide un plan para adelgazar.',
    name: 'Le sobra peso',
    text: 'Cuesta notarle las costillas y no se le ve la cintura.',
    torso: 'M31 62C16 78 12 100 13 118c1 18 7 32 17 40 10 7 30 7 40 0 10-8 16-22 17-40 1-18-3-40-18-56Z',
    ribs: false,
  },
]

/** Silueta desde arriba para comparar la condición corporal. */
function BodyFigure() {
  return (
    <ul className="mt-6 divide-y divide-vetkathia-border border-y border-vetkathia-border sm:grid sm:grid-cols-3 sm:gap-6 sm:divide-y-0 sm:border-0">
      {bodyShapes.map((shape) => (
        <li className="flex items-center gap-5 py-4 sm:block sm:py-0" key={shape.name}>
          <svg aria-hidden="true" className="h-36 w-20 shrink-0 sm:h-48 sm:w-full" fill="none" viewBox="0 0 100 196">
            <path {...line} d="M50 156c2 14-4 22 4 34" strokeWidth="7" />
            <path {...line} d={shape.torso} fill="#e2b27c" />
            <path {...line} d="M36 24c-10-2-15 8-13 20 6 2 11-3 13-8M64 24c10-2 15 8 13 20-6 2-11-3-13-8" fill="#a9713f" />
            <path {...line} d="M36 34c-2 14 2 34 14 34s16-20 14-34c0-8-3-12-6-14 1-8-1-16-8-16s-9 8-8 16c-3 2-6 6-6 14Z" fill="#e2b27c" />
            <path {...line} d="M46 7c2-2 6-2 8 0l-4 4Z" fill={ink} />
            {shape.ribs && (
              <path {...line} d="M39 80c4 2 7 2 9 0m4 0c2 2 5 2 9 0M39 88c4 2 7 2 9 0m4 0c2 2 5 2 9 0M40 96c3 2 6 2 8 0m4 0c2 2 5 2 8 0" />
            )}
          </svg>
          <div className="sm:mt-3">
            <p className="font-bold text-vetkathia-text">{shape.name}</p>
            <p className="mt-1 leading-6">{shape.text}</p>
            <p className="mt-1 font-semibold leading-6 text-vetkathia-text">{shape.action}</p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function GuideFigure({ name }: { name: string }) {
  if (name === 'transicion') return <TransitionFigure />
  if (name === 'cuerpo') return <BodyFigure />
  return null
}
