import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const LEFT = "M12.5 3.5c-3.8 0-5 1.9-5 5v3.4c0 2.3-1.1 3.4-3.5 3.7 2.4.3 3.5 1.4 3.5 3.7v3.4c0 3.1 1.2 5 5 5";
const RIGHT = "M19.5 3.5c3.8 0 5 1.9 5 5v3.4c0 2.3 1.1 3.4 3.5 3.7-2.4.3-3.5 1.4-3.5 3.7v3.4c0 3.1-1.2 5-5 5";

/** Home-screen / Safari icon: the { } mark on a Luna-blue tile. */
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(180deg, #3a7bf0 0%, #1f4fc4 100%)",
        }}
      >
        <svg width="128" height="128" viewBox="0 0 32 32">
          <defs>
            <linearGradient id="l" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ff8a3d" />
              <stop offset=".47" stopColor="#e8401c" />
              <stop offset=".53" stopColor="#3d8bff" />
              <stop offset="1" stopColor="#1749c9" />
            </linearGradient>
            <linearGradient id="r" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8fe04a" />
              <stop offset=".47" stopColor="#38a51c" />
              <stop offset=".53" stopColor="#ffe14a" />
              <stop offset="1" stopColor="#f0a500" />
            </linearGradient>
          </defs>
          <path d={LEFT} fill="none" stroke="url(#l)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d={RIGHT} fill="none" stroke="url(#r)" strokeWidth="4.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
