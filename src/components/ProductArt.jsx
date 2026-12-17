// Ilustraciones SVG generadas por código: livianas, nítidas en cualquier pantalla y sin imágenes rotas.
const BG = { mates: '#e9dcc6', yerbas: '#dfe3cf', bombillas: '#e4e0d8', termos: '#e8d6c6', materas: '#eadac2', kits: '#f0d2c2' }

function Bombilla({ x = 236, y = 40, angle = 14, metal = '#c9c3b6', dark = '#8f8a7e', len = 170 }) {
  return (
    <g transform={`rotate(${angle} ${x} ${y + len})`}>
      <rect x={x - 5} y={y} width="10" height={len} rx="5" fill={metal} />
      <rect x={x - 5} y={y} width="4" height={len} rx="2" fill="#fff" opacity=".35" />
      <path d={`M${x - 5} ${y + 6} q -16 -4 -18 -22`} stroke={metal} strokeWidth="10" fill="none" strokeLinecap="round" />
      <circle cx={x} cy={y + 46} r="9" fill={dark} />
    </g>
  )
}

function Mate({ body, metal = '#c9c3b6', wide = false, stitches = true, grain = false }) {
  const w = wide ? 112 : 92
  return (
    <g>
      <ellipse cx="200" cy="330" rx={w + 18} ry="14" fill="#000" opacity=".12" />
      <Bombilla x={wide ? 232 : 228} y={wide ? 70 : 58} angle={16} metal={metal} len={wide ? 150 : 160} />
      <path d={`M${200 - w + 14} 170 C ${200 - w - 26} 220, ${200 - w} 320, 200 322 C ${200 + w} 320, ${200 + w + 26} 220, ${200 + w - 14} 170 Z`} fill={body} />
      {grain && [0, 1, 2, 3, 4].map(i => (
        <path key={i} d={`M${130 + i * 12} 190 C ${120 + i * 14} 240, ${140 + i * 14} 290, ${170 + i * 8} 315`} stroke="#000" opacity=".12" strokeWidth="3" fill="none" />
      ))}
      {stitches && [0, 1, 2, 3, 4, 5, 6].map(i => (
        <path key={i} d={`M${200 - 6} ${196 + i * 17} l12 8 M${200 + 6} ${196 + i * 17} l-12 8`} stroke="#f4ecdf" opacity=".7" strokeWidth="2.5" strokeLinecap="round" />
      ))}
      <path d={`M${200 - w + 30} 205 C ${200 - w + 10} 250, ${200 - w + 30} 295, ${200 - 30} 312`} stroke="#fff" opacity=".18" strokeWidth="10" fill="none" strokeLinecap="round" />
      <rect x={200 - w + 6} y="150" width={(w - 6) * 2} height="28" rx="10" fill={metal} />
      <rect x={200 - w + 6} y="150" width={(w - 6) * 2} height="8" rx="4" fill="#fff" opacity=".35" />
      <ellipse cx="200" cy="152" rx={w - 12} ry="9" fill="#3a5a2c" />
      <ellipse cx="190" cy="150" rx={w - 40} ry="4" fill="#7c9a4a" opacity=".7" />
    </g>
  )
}

function Termico({ color }) {
  return (
    <g>
      <ellipse cx="200" cy="330" rx="100" ry="13" fill="#000" opacity=".12" />
      <Bombilla x={226} y={62} angle={14} metal="#b9bdb8" dark="#7d827d" len={150} />
      <path d="M118 160 L132 318 Q200 334 268 318 L282 160 Z" fill={color} />
      <path d="M140 180 L150 305" stroke="#fff" opacity=".22" strokeWidth="12" strokeLinecap="round" />
      <ellipse cx="200" cy="160" rx="82" ry="14" fill="#cfd3cd" />
      <ellipse cx="200" cy="160" rx="70" ry="9" fill="#3a5a2c" />
      <rect x="168" y="235" width="64" height="22" rx="11" fill="#f4ecdf" opacity=".85" />
      <text x="200" y="251" textAnchor="middle" fontFamily="'Fraunces Variable', Fraunces, serif" fontStyle="italic" fontSize="15" fill={color}>ronda</text>
    </g>
  )
}

function Yerba({ color, light }) {
  return (
    <g>
      <ellipse cx="200" cy="336" rx="96" ry="12" fill="#000" opacity=".12" />
      <path d="M120 96 L280 96 L292 330 L108 330 Z" fill={color} />
      <path d="M120 96 L280 96 L276 120 L124 120 Z" fill="#000" opacity=".18" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <path key={i} d={`M${126 + i * 20} 96 l10 -12 l10 12`} fill={color} />)}
      <rect x="136" y="160" width="128" height="120" rx="64" fill={light} />
      <text x="200" y="210" textAnchor="middle" fontFamily="'Fraunces Variable', Fraunces, serif" fontStyle="italic" fontWeight="700" fontSize="30" fill={color}>ronda</text>
      <text x="200" y="232" textAnchor="middle" fontFamily="DM Sans, sans-serif" fontWeight="700" letterSpacing="3" fontSize="10" fill={color}>YERBA MATE</text>
      <path d="M182 250 q18 -22 36 0 q-18 14 -36 0z" fill={color} />
      <path d="M200 256 v-14" stroke={light} strokeWidth="2" />
      <path d="M128 140 L136 320" stroke="#fff" opacity=".12" strokeWidth="14" strokeLinecap="round" />
    </g>
  )
}

function BombillaSolo({ metal, dark }) {
  return (
    <g>
      <ellipse cx="200" cy="330" rx="120" ry="10" fill="#000" opacity=".1" />
      <g transform="rotate(-38 200 200)">
        <rect x="194" y="40" width="14" height="280" rx="7" fill={metal} />
        <rect x="194" y="40" width="5" height="280" rx="2.5" fill="#fff" opacity=".4" />
        <path d="M194 52 q -26 -8 -28 -36" stroke={metal} strokeWidth="14" fill="none" strokeLinecap="round" />
        <ellipse cx="201" cy="300" rx="26" ry="36" fill={metal} />
        {[0, 1, 2, 3].map(i => <line key={i} x1="186" x2="216" y1={288 + i * 8} y2={288 + i * 8} stroke={dark} strokeWidth="2.5" />)}
        <rect x="191" y="110" width="20" height="26" rx="6" fill={dark} />
      </g>
    </g>
  )
}

function Termo({ color }) {
  return (
    <g>
      <ellipse cx="200" cy="344" rx="80" ry="11" fill="#000" opacity=".12" />
      <rect x="146" y="98" width="108" height="246" rx="30" fill={color} />
      <rect x="160" y="118" width="14" height="206" rx="7" fill="#fff" opacity=".2" />
      <rect x="158" y="64" width="84" height="44" rx="12" fill="#2a2a28" />
      <path d="M242 72 l30 -8 l4 12 l-30 14 z" fill="#2a2a28" />
      <path d="M254 130 q44 20 0 120" stroke="#2a2a28" strokeWidth="12" fill="none" strokeLinecap="round" />
      <rect x="146" y="200" width="108" height="10" fill="#000" opacity=".12" />
      <text x="200" y="262" textAnchor="middle" fontFamily="'Fraunces Variable', Fraunces, serif" fontStyle="italic" fontSize="22" fill="#f4ecdf" opacity=".9">ronda</text>
    </g>
  )
}

function Matera({ color }) {
  return (
    <g>
      <ellipse cx="200" cy="338" rx="120" ry="12" fill="#000" opacity=".12" />
      <path d="M110 150 Q200 30 290 150" stroke="#3b2414" strokeWidth="12" fill="none" />
      <rect x="100" y="140" width="200" height="196" rx="26" fill={color} />
      <rect x="100" y="140" width="200" height="56" rx="26" fill="#000" opacity=".15" />
      <rect x="176" y="178" width="48" height="34" rx="8" fill="#c9a86a" />
      <rect x="186" y="186" width="28" height="18" rx="4" fill={color} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => <circle key={i} cx={116 + i * 21} cy="318" r="2.5" fill="#f4ecdf" opacity=".6" />)}
      <rect x="114" y="224" width="12" height="90" rx="6" fill="#fff" opacity=".15" />
    </g>
  )
}

function Kit({ color, light }) {
  return (
    <g>
      <ellipse cx="200" cy="340" rx="130" ry="12" fill="#000" opacity=".12" />
      <g transform="translate(-14 14) scale(.62)"><Mate body="#6b3f22" metal="#c9c3b6" /></g>
      <rect x="90" y="200" width="220" height="136" rx="14" fill="#cfa977" />
      <rect x="90" y="200" width="220" height="30" rx="10" fill="#b88f5c" />
      <rect x="188" y="200" width="24" height="136" fill={color} />
      <path d="M200 206 q-40 -40 -50 -10 q10 20 50 10 q40 -40 50 -10 q-10 20 -50 10" fill={color} />
      <rect x="226" y="262" width="66" height="44" rx="6" fill={light} transform="rotate(-6 259 284)" />
      <text x="259" y="290" textAnchor="middle" fontFamily="'Fraunces Variable', Fraunces, serif" fontStyle="italic" fontSize="16" fill={color} transform="rotate(-6 259 284)">para vos</text>
    </g>
  )
}

export default function ProductArt({ product, color, className = '' }) {
  const [c1, c2] = product.palette || ['#2f4a36', '#f4ecdf']
  const main = color || c1
  const art = {
    imperial: <Mate body={main} metal={c2} />,
    camionero: <Mate body={main} metal="#b9bdb8" wide />,
    madera: <Mate body={main} metal="#9a6a3f" stitches={false} grain />,
    termico: <Termico color={main} />,
    yerba: <Yerba color={main} light={c2} />,
    bombilla: <BombillaSolo metal={c1} dark={c2} />,
    termo: <Termo color={main} />,
    matera: <Matera color={main} />,
    kit: <Kit color={main} light={c2} />
  }[product.art]
  return (
    <svg viewBox="0 0 400 400" role="img" aria-label={product.name} className={className}>
      <rect width="400" height="400" fill={BG[product.category] || '#eee'} />
      <circle cx="200" cy="210" r="150" fill="#fff" opacity=".35" />
      <circle cx="330" cy="70" r="40" fill="#fff" opacity=".25" />
      {art}
    </svg>
  )
}
