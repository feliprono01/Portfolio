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

/**
 * Default: the classic "green hill under a blue sky" composition, painted
 * from scratch in SVG (not the original photo). Personal detail: a "{ FP }"
 * mown into the grass of the hill.
 */
const CREST = "M-20 470 C180 400 420 372 640 392 C860 412 1060 500 1260 548 C1400 580 1520 590 1620 588";
const HILL = `${CREST} V900 H-20Z`;

function HillsWallpaper() {
  return (
    <svg className="wallpaper wallpaper--hills" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="wh-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a47c7" />
          <stop offset=".3" stopColor="#2f7be6" />
          <stop offset=".58" stopColor="#79b4f0" />
          <stop offset=".7" stopColor="#b9d9f7" />
        </linearGradient>
        <linearGradient id="wh-hill" x1=".2" y1="0" x2=".45" y2="1">
          <stop offset="0" stopColor="#9be05a" />
          <stop offset=".18" stopColor="#5cbf2c" />
          <stop offset=".55" stopColor="#3a9a1c" />
          <stop offset="1" stopColor="#1d6512" />
        </linearGradient>
        <linearGradient id="wh-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6aa86a" />
          <stop offset="1" stopColor="#3f7f3a" />
        </linearGradient>
        <radialGradient id="wh-sun" cx=".3" cy=".1" r=".6">
          <stop offset="0" stopColor="#f4ffb0" stopOpacity=".55" />
          <stop offset=".6" stopColor="#d6ff8a" stopOpacity=".12" />
          <stop offset="1" stopColor="#d6ff8a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="wh-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset=".45" stopColor="#0b3a08" stopOpacity="0" />
          <stop offset="1" stopColor="#0b3a08" stopOpacity=".45" />
        </linearGradient>
        <clipPath id="wh-clip">
          <path d={HILL} />
        </clipPath>
        {/* Vertical grass streaks */}
        <filter id="wh-grass" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9 0.035" numOctaves="2" seed="7" result="n" />
          <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.05  0 0 0 0 0.22  0 0 0 0 0.02  0 0 0 -2.2 1.35" />
        </filter>
        <filter id="wh-cloud" x="-30%" y="-60%" width="160%" height="220%">
          <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves="3" seed="3" result="t" />
          <feDisplacementMap in="SourceGraphic" in2="t" scale="38" />
          <feGaussianBlur stdDeviation="5" />
        </filter>
        <filter id="wh-wisp" x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="10 3" />
        </filter>
      </defs>

      <rect width="1600" height="900" fill="url(#wh-sky)" />

      {/* Wispy high clouds */}
      <g fill="#fff" filter="url(#wh-wisp)" opacity=".55">
        <path d="M80 130 C260 90 420 110 560 80 C520 120 340 140 120 160Z" />
        <path d="M900 60 C1060 40 1200 60 1330 40 C1260 80 1100 90 930 90Z" />
        <path d="M1150 170 C1260 150 1380 160 1500 140 C1440 175 1320 185 1180 190Z" opacity=".7" />
      </g>

      {/* Fluffy cumulus over the dip of the hill */}
      <g fill="#fff" filter="url(#wh-cloud)">
        <g opacity=".96">
          <circle cx="1030" cy="400" r="46" />
          <circle cx="1085" cy="372" r="58" />
          <circle cx="1150" cy="385" r="50" />
          <circle cx="1205" cy="405" r="36" />
          <ellipse cx="1110" cy="425" rx="130" ry="26" />
        </g>
        <g opacity=".8">
          <circle cx="1290" cy="440" r="26" />
          <circle cx="1325" cy="430" r="32" />
          <ellipse cx="1320" cy="455" rx="70" ry="14" />
        </g>
        <g opacity=".7">
          <circle cx="240" cy="330" r="22" />
          <circle cx="275" cy="318" r="30" />
          <ellipse cx="270" cy="342" rx="70" ry="14" />
        </g>
      </g>

      {/* Distant hills */}
      <path d="M760 560 C960 520 1180 540 1400 528 C1500 522 1560 530 1620 528 V640 H760Z" fill="url(#wh-far)" />

      {/* Main hill */}
      <path d={HILL} fill="url(#wh-hill)" />
      <g clipPath="url(#wh-clip)">
        <rect width="1600" height="900" fill="url(#wh-sun)" />
        <rect width="1600" height="900" filter="url(#wh-grass)" opacity=".55" />
        <rect width="1600" height="900" fill="url(#wh-shade)" />

        {/* "{ FP }" mown into the hillside, flattened for perspective */}
        <g transform="translate(430 520) skewX(-10) scale(1 .36)" fill="#2d7f15" opacity=".5">
          <path
            d="M70 0c-40 0-54 20-54 52v36c0 24-12 36-38 40 26 4 38 16 38 40v36c0 32 14 52 54 52h10v-22h-8c-20 0-28-10-28-32v-38c0-24-10-38-30-42 20-4 30-18 30-42V54c0-22 8-32 28-32h8V0z"
          />
          <path d="M120 20h92v28h-60v40h54v28h-54v84h-32z" />
          <path d="M232 20h62c48 0 72 22 72 58s-24 60-72 60h-30v62h-32zM264 48v62h28c26 0 40-10 40-31s-14-31-40-31z" fillRule="evenodd" />
          <path
            d="M396 0c40 0 54 20 54 52v36c0 24 12 36 38 40-26 4-38 16-38 40v36c0 32-14 52-54 52h-10v-22h8c20 0 28-10 28-32v-38c0-24 10-38 30-42-20-4-30-18-30-42V54c0-22-8-32-28-32h-8V0z"
          />
        </g>
        <g transform="translate(430 520) skewX(-10) scale(1 .36)" fill="none" stroke="#b8f27a" strokeWidth="3" opacity=".25">
          <path d="M120 20h92v28h-60v40h54v28h-54v84h-32z" />
        </g>
      </g>
    </svg>
  );
}

export default function Wallpaper() {
  return (
    <>
      <HillsWallpaper />
      <BridgeWallpaper />
    </>
  );
}
