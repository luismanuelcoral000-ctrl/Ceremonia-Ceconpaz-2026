/**
 * Elementos decorativos en SVG (hojas de laurel, separadores, estrellas, birrete).
 * Todos son puramente decorativos: aria-hidden.
 */

const LEAF = 'M0 0 C 5 -5.5, 15 -6, 24 0 C 15 6, 5 5.5, 0 0 Z';

/** Genera hojas a lo largo de un arco de circunferencia. */
function arcLeaves({ cx, cy, r, from, to, count, size = 1, side = 1 }) {
  const leaves = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / (count - 1);
    const deg = from + (to - from) * t;
    const rad = (deg * Math.PI) / 180;
    const x = cx + r * Math.cos(rad);
    const y = cy + r * Math.sin(rad);
    // Dirección tangente según el sentido de crecimiento de la rama
    const tangent = deg + 90 * Math.sign(to - from);
    const scale = size * (1 - t * 0.45);
    const outer = i % 2 === 0;
    const angle = tangent + (outer ? -38 : 38) * side;
    leaves.push({ x, y, angle, scale, key: i });
  }
  return leaves;
}

function arcPath(cx, cy, r, from, to) {
  const p = (d) => [cx + r * Math.cos((d * Math.PI) / 180), cy + r * Math.sin((d * Math.PI) / 180)];
  const [x1, y1] = p(from);
  const [x2, y2] = p(to);
  const large = Math.abs(to - from) > 180 ? 1 : 0;
  const sweep = to > from ? 1 : 0;
  return `M${x1.toFixed(2)} ${y1.toFixed(2)} A${r} ${r} 0 ${large} ${sweep} ${x2.toFixed(2)} ${y2.toFixed(2)}`;
}

/** Corona de laurel abierta, pensada para rodear el logo. */
export function Wreath({ className = '' }) {
  const cx = 120;
  const cy = 120;
  const r = 108;
  const left = arcLeaves({ cx, cy, r, from: 100, to: 228, count: 11, size: 1.05, side: 1 });
  const right = arcLeaves({ cx, cy, r, from: 80, to: -48, count: 11, size: 1.05, side: -1 });
  return (
    <svg className={className} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity="0.9">
        <path d={arcPath(cx, cy, r, 100, 228)} />
        <path d={arcPath(cx, cy, r, 80, -48)} />
      </g>
      <g fill="currentColor">
        {[...left, ...right].map((l, i) => (
          <path
            key={i}
            d={LEAF}
            transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.angle.toFixed(1)}) scale(${l.scale.toFixed(3)})`}
            opacity={i % 3 === 0 ? 0.75 : 0.95}
          />
        ))}
      </g>
      {/* Pequeño lazo en la base */}
      <g fill="var(--rose-deep)">
        <circle cx={cx} cy={cy + r + 1} r="3.2" />
      </g>
    </svg>
  );
}

/** Rama suelta, para esquinas y bordes de secciones. */
export function Sprig({ className = '', flip = false }) {
  const leaves = arcLeaves({ cx: 150, cy: 150, r: 130, from: 180, to: 250, count: 8, size: 1.2, side: 1 });
  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      aria-hidden="true"
      focusable="false"
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
    >
      <path d={arcPath(150, 150, 130, 180, 250)} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <g fill="currentColor">
        {leaves.map((l) => (
          <path
            key={l.key}
            d={LEAF}
            transform={`translate(${l.x.toFixed(2)} ${l.y.toFixed(2)}) rotate(${l.angle.toFixed(1)}) scale(${l.scale.toFixed(3)})`}
          />
        ))}
      </g>
    </svg>
  );
}

/** Separador ornamental: línea — hoja — rombo — hoja — línea. */
export function Divider({ className = '' }) {
  return (
    <svg className={`divider ${className}`} viewBox="0 0 220 24" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
        <path d="M6 12 H82" />
        <path d="M138 12 H214" />
      </g>
      <g fill="currentColor">
        <path d={LEAF} transform="translate(104 12) rotate(180) scale(0.82)" />
        <path d={LEAF} transform="translate(116 12) scale(0.82)" />
      </g>
      <path d="M110 6.5 L114 12 L110 17.5 L106 12 Z" fill="var(--rose-deep)" />
    </svg>
  );
}

/** Estrella de cuatro puntas, discreta. */
export function Sparkle({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M10 0 C10.8 6.2 13.8 9.2 20 10 C13.8 10.8 10.8 13.8 10 20 C9.2 13.8 6.2 10.8 0 10 C6.2 9.2 9.2 6.2 10 0 Z" fill="currentColor" />
    </svg>
  );
}

/** Birrete minimalista de línea. */
export function Mortarboard({ className = '', style }) {
  return (
    <svg className={className} style={style} viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 6 L60 18 L32 30 L4 18 Z" />
        <path d="M15 23 V33 C15 37 23 40 32 40 C41 40 49 37 49 33 V23" />
        <path d="M56 20 V32" />
      </g>
      <circle cx="56" cy="35" r="2.6" fill="var(--rose-deep)" />
    </svg>
  );
}
