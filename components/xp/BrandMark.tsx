/**
 * Original "Prono XP" mark: a pair of curly braces painted in the four Luna
 * colours (orange/blue left, green/yellow right). Evokes the era without
 * reproducing anyone's logo. `id` keeps gradient ids unique per instance.
 */
export default function BrandMark({ size = 120, id }: { size?: number; id: string }) {
  const left = "M13 4.5c-3.6 0-4.8 1.8-4.8 4.8v3.2c0 2.2-1.1 3.2-3.4 3.5 2.3.3 3.4 1.3 3.4 3.5v3.2c0 3 1.2 4.8 4.8 4.8";
  const right = "M19 4.5c3.6 0 4.8 1.8 4.8 4.8v3.2c0 2.2 1.1 3.2 3.4 3.5-2.3.3-3.4 1.3-3.4 3.5v3.2c0 3-1.2 4.8-4.8 4.8";
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-l`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset=".47" stopColor="#e8401c" />
          <stop offset=".53" stopColor="#3d8bff" />
          <stop offset="1" stopColor="#1749c9" />
        </linearGradient>
        <linearGradient id={`${id}-r`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8fe04a" />
          <stop offset=".47" stopColor="#38a51c" />
          <stop offset=".53" stopColor="#ffe14a" />
          <stop offset="1" stopColor="#f0a500" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d={left} stroke="rgba(0,0,0,.35)" strokeWidth="4.4" transform="translate(.5 .7)" />
        <path d={right} stroke="rgba(0,0,0,.35)" strokeWidth="4.4" transform="translate(.5 .7)" />
        <path d={left} stroke={`url(#${id}-l)`} strokeWidth="4" />
        <path d={right} stroke={`url(#${id}-r)`} strokeWidth="4" />
        <path d={left} stroke="#fff" strokeOpacity=".35" strokeWidth="1.1" transform="translate(-.6 -.4)" />
        <path d={right} stroke="#fff" strokeOpacity=".35" strokeWidth="1.1" transform="translate(-.6 -.4)" />
      </g>
    </svg>
  );
}
