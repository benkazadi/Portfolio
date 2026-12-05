// Tiny wireframe previews drawn with theme tokens, so they follow light/dark and the accent.
const bars = [34, 52, 40, 66, 48, 80, 58, 92, 70, 110]
const KINDS = {
  table: <>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect className={i === 2 ? 'a' : 'm'} x="14" y={34 + i * 20} width={i === 2 ? 96 : 56 + ((i * 37) % 60)} height="6" rx="1" /><rect className="m" x="196" y={34 + i * 20} width="44" height="6" rx="1" /><rect className="s" x="14" y={48 + i * 20} width="252" height="1" /></g>)}</>,
  chart: <>{bars.map((h, i) => <rect key={i} className={i === 9 ? 'a' : 'm'} x={20 + i * 25} y={150 - h} width="16" height={h} rx="1" />)}<rect className="s" x="14" y="151" width="252" height="1" /></>,
  cli: <>{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect className="a" x="14" y={34 + i * 22} width="8" height="8" /><rect className="m" x="30" y={36 + i * 22} width={70 + ((i * 53) % 120)} height="5" rx="1" /></g>)}</>,
  kit: <>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} className={i === 4 ? 'a' : 'b'} x={14 + (i % 3) * 86} y={34 + Math.floor(i / 3) * 62} width="78" height="54" rx="4" />)}</>,
  api: <><rect className="b" x="14" y="62" width="64" height="52" rx="4" /><rect className="a" x="108" y="62" width="64" height="52" rx="4" /><rect className="b" x="202" y="62" width="64" height="52" rx="4" /><path className="s" d="M78 88h30M172 88h30" /></>,
}
export default function Wire({ kind = 'table' }) {
  return (
    <svg className="wire" viewBox="0 0 280 176" role="img" aria-label={`${kind} preview wireframe`}>
      <rect className="f" x=".5" y=".5" width="279" height="175" rx="6" />
      <circle className="m" cx="14" cy="13" r="3" /><circle className="m" cx="26" cy="13" r="3" /><circle className="m" cx="38" cy="13" r="3" />
      <rect className="s" x="0" y="24" width="280" height="1" />
      {KINDS[kind]}
    </svg>
  )
}
