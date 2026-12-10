/**
 * Original wallpaper: a stylised Puente Colgante (Santa Fe's suspension
 * bridge) over the Setúbal lagoon, painted in Luna blues instead of the
 * usual green hill. Pure SVG, server-rendered, no image request.
 */
const W = 1600;
const DECK = 640;
const T1 = 540;
const T2 = 1060;
const TOP = 430;
const SAG = 600;

// Main cable: parabola through both tower tops, lowest at mid-span.
function mainCableY(x: number) {
  const mid = (T1 + T2) / 2;
  const half = (T2 - T1) / 2;
  const k = (TOP - SAG) / (half * half);
  return SAG + k * (x - mid) * (x - mid);
}
// Side spans: gentle curve from tower top down to the deck anchors.
function sideCableY(x: number, from: number, to: number) {
  const t = (x - from) / (to - from);
  return TOP + (DECK - 8 - TOP) * Math.pow(t, 1.35);
}

const hangers: { x: number; y: number }[] = [];
for (let x = T1 + 20; x < T2 - 10; x += 26) hangers.push({ x, y: mainCableY(x) });
for (let x = T1 - 26; x > 170; x -= 26) hangers.push({ x, y: sideCableY(x, T1, 150) });
for (let x = T2 + 26; x < 1450; x += 26) hangers.push({ x, y: sideCableY(x, T2, 1470) });

const mainPath = (() => {
  let d = `M${T1} ${TOP}`;
  for (let x = T1; x <= T2; x += 10) d += ` L${x} ${mainCableY(x).toFixed(1)}`;
  return d;
})();
const sidePath = (from: number, to: number) => {
  let d = `M${from} ${TOP}`;
  const step = to > from ? 10 : -10;
  for (let x = from; step > 0 ? x <= to : x >= to; x += step) d += ` L${x} ${sideCableY(x, from, to).toFixed(1)}`;
  return d;
};

function Tower({ x }: { x: number }) {
  return (
    <g>
      <rect x={x - 22} y={TOP - 6} width="9" height={DECK - TOP + 40} />
      <rect x={x + 13} y={TOP - 6} width="9" height={DECK - TOP + 40} />
      <rect x={x - 24} y={TOP - 12} width="48" height="12" rx="2" />
      <rect x={x - 22} y={TOP + 70} width="44" height="7" />
      <rect x={x - 22} y={TOP + 150} width="44" height="7" />
      <path d={`M${x - 13} ${TOP + 77} L${x + 13} ${TOP + 150} M${x + 13} ${TOP + 77} L${x - 13} ${TOP + 150}`} stroke="currentColor" strokeWidth="3" />
    </g>
  );
}

function Bridge() {
  return (
    <g>
      <g fill="none" stroke="currentColor" strokeWidth="4">
        <path d={mainPath} />
        <path d={sidePath(T1, 150)} />
        <path d={sidePath(T2, 1470)} />
      </g>
      <g stroke="currentColor" strokeWidth="1.6">
        {hangers.map((h) => (
          <line key={h.x} x1={h.x} y1={h.y} x2={h.x} y2={DECK} />
        ))}
      </g>
      <rect x="60" y={DECK} width={W - 120} height="14" />
      <rect x="60" y={DECK + 14} width={W - 120} height="4" opacity=".6" />
      {[300, 800, 1300].map((x) => (
        <rect key={x} x={x - 10} y={DECK + 18} width="20" height="40" opacity=".85" />
      ))}
      <Tower x={T1} />
      <Tower x={T2} />
    </g>
  );
}

function BridgeWallpaper() {
  return (
    <svg className="wallpaper wallpaper--bridge" viewBox={`0 0 ${W} 900`} preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1150c9" />
          <stop offset=".45" stopColor="#3f86e6" />
          <stop offset=".66" stopColor="#8fbdf2" />
          <stop offset=".72" stopColor="#f3d7a6" />
        </linearGradient>
        <linearGradient id="wp-water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4d8fdc" />
          <stop offset="1" stopColor="#163f98" />
        </linearGradient>
        <radialGradient id="wp-sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fff6dc" stopOpacity=".95" />
          <stop offset=".3" stopColor="#ffe3a3" stopOpacity=".5" />
          <stop offset="1" stopColor="#ffe3a3" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width={W} height="900" fill="url(#wp-sky)" />
      <circle cx="1240" cy="600" r="260" fill="url(#wp-sun)" />

      {/* soft clouds */}
      <g fill="#fff" opacity=".22">
        <ellipse cx="260" cy="170" rx="210" ry="34" />
        <ellipse cx="380" cy="150" rx="140" ry="30" />
        <ellipse cx="1180" cy="230" rx="240" ry="30" />
        <ellipse cx="1320" cy="210" rx="120" ry="26" />
      </g>

      {/* far shore */}
      <path d="M0 655 C200 640 330 648 520 644 C760 638 900 650 1100 642 C1300 634 1450 646 1600 640 V680 H0Z" fill="#2a5aa6" opacity=".55" />

      {/* water */}
      <rect y="660" width={W} height="240" fill="url(#wp-water)" />
      <g stroke="#cfe2fb" strokeLinecap="round" opacity=".35">
        <line x1="180" y1="720" x2="300" y2="720" strokeWidth="2" />
        <line x1="1150" y1="700" x2="1340" y2="700" strokeWidth="3" />
        <line x1="1200" y1="740" x2="1290" y2="740" strokeWidth="2" />
        <line x1="700" y1="800" x2="820" y2="800" strokeWidth="2" />
        <line x1="1380" y1="820" x2="1460" y2="820" strokeWidth="2" />
      </g>

      {/* reflection */}
      <g color="#0f2f74" fill="#0f2f74" opacity=".22" transform={`translate(0 ${DECK * 2 + 40}) scale(1 -1)`}>
        <Bridge />
      </g>

      {/* bridge silhouette */}
      <g color="#0d2a66" fill="#0d2a66">
        <Bridge />
      </g>
    </svg>
  );
}

/** Default: the classic green hill photo, supplied by Felipe. */
function HillsWallpaper() {
  return <div className="wallpaper wallpaper--hills wallpaper--photo" aria-hidden="true" />;
}

export default function Wallpaper() {
  return (
    <>
      <HillsWallpaper />
      <BridgeWallpaper />
    </>
  );
}
