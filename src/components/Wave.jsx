// Onda decorativa entre secciones.
// `bg` es el color de la sección que termina; `fill` el color de la que empieza.
// `variant` selecciona una de las curvas del diseño original.

const PATHS = {
  1: 'M0,32 Q360,64 720,24 Q1080,-8 1440,36 L1440,64 L0,64 Z',
  2: 'M0,20 Q480,64 960,20 Q1200,4 1440,40 L1440,64 L0,64 Z',
  3: 'M0,44 Q400,0 800,44 Q1100,72 1440,20 L1440,64 L0,64 Z',
  4: 'M0,24 Q360,64 720,32 Q1080,8 1440,48 L1440,64 L0,64 Z',
  5: 'M0,36 Q360,64 720,24 Q1080,-8 1440,36 L1440,64 L0,64 Z',
  6: 'M0,48 Q480,8 960,52 Q1200,68 1440,24 L1440,64 L0,64 Z',
  7: 'M0,30 Q400,64 840,16 Q1120,0 1440,40 L1440,64 L0,64 Z',
}

export default function Wave({ variant = 1, bg, fill }) {
  return (
    <svg
      className="wave"
      viewBox="0 0 1440 64"
      xmlns="http://www.w3.org/2000/svg"
      style={{ background: bg }}
      aria-hidden="true"
    >
      <path d={PATHS[variant]} fill={fill} />
    </svg>
  )
}
