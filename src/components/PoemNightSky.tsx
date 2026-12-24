import type { CSSProperties } from "react";

// Fixed positions make the first frame identical on the server and in the browser.
const stars = Array.from({ length: 34 }, (_, i) => ({
  x: (i * 37 + 9) % 99,
  y: (i * 23 + 13) % 96,
  size: i % 8 === 0 ? 2.3 : i % 3 === 0 ? 1.5 : 0.9,
  alpha: 0.22 + (i % 5) * 0.12,
}));
const falling = [
  [7, 21, -9, 0.7], [19, 26, -17, 0.8], [37, 31, -23, 0.55],
  [58, 24, -13, 0.65], [74, 28, -8, 1], [89, 32, -19, 0.85],
  [96, 35, -28, 0.6],
];

const shooting = [
  { x: 7, y: 25, duration: 15, delay: -3 },
  { x: 57, y: 10, duration: 18, delay: -10 },
  { x: 69, y: 46, duration: 23, delay: -19 },
];

export default function PoemNightSky() {
  return (
    <div className="poem-night-sky poem-atmosphere" aria-hidden="true">
      <div className="poem-night-stars">
        {stars.map((star, i) => (
          <i key={i} className="poem-night-star" style={{
            left: `${star.x}%`, top: `${star.y}%`,
            width: star.size, height: star.size, opacity: star.alpha,
          }} />
        ))}
        {falling.map(([x, duration, delay, size], i) => (
          <i key={i} className="poem-falling-star" style={{
            "--star-x": `${x}%`, "--star-duration": `${duration}s`,
            "--star-delay": `${delay}s`, "--star-scale": size,
          } as CSSProperties} />
        ))}
        {shooting.map((star, i) => (
          <i key={i} className="poem-shooting-star" style={{
            left: `${star.x}%`, top: `${star.y}%`,
            "--meteor-duration": `${star.duration}s`,
            "--meteor-delay": `${star.delay}s`,
          } as CSSProperties} />
        ))}
      </div>
      <svg className="poem-falling-moon" viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <radialGradient id="woman-moon-light" cx="76%" cy="36%" r="83%">
            <stop stopColor="#e4e4cc" />
            <stop offset=".68" stopColor="#bfcfc1" />
            <stop offset="1" stopColor="#779898" />
          </radialGradient>
          <clipPath id="woman-moon-half">
            <path d="M100 15A85 85 0 1 1 100 185C132 140 132 60 100 15Z" />
          </clipPath>
          <filter id="woman-moon-grain">
            <feTurbulence type="fractalNoise" baseFrequency=".13" numOctaves="4" seed="11" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
            <feComponentTransfer><feFuncA type="linear" slope=".25" /></feComponentTransfer>
          </filter>
        </defs>
        <circle cx="100" cy="100" r="85" fill="#0b282b" stroke="#829a91" strokeOpacity=".25" />
        <g clipPath="url(#woman-moon-half)">
          <circle cx="100" cy="100" r="85" fill="url(#woman-moon-light)" />
          <g fill="#355c60" opacity=".25">
            <ellipse cx="147" cy="53" rx="14" ry="8" transform="rotate(-32 147 53)" />
            <ellipse cx="174" cy="106" rx="9" ry="15" />
            <ellipse cx="138" cy="145" rx="18" ry="9" transform="rotate(21 138 145)" />
            <circle cx="153" cy="92" r="5" />
            <circle cx="121" cy="171" r="7" />
          </g>
          <rect width="200" height="200" filter="url(#woman-moon-grain)" opacity=".55" />
        </g>
        <path d="M100 15A85 85 0 0 1 100 185" fill="none" stroke="#d5e0d2" strokeOpacity=".65" strokeWidth=".8" />
      </svg>
      <svg className="poem-night-clouds poem-night-clouds--far" viewBox="0 0 1400 650" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="woman-cloud-far" x2=".2" y2="1">
            <stop stopColor="#799a97" stopOpacity=".52" />
            <stop offset=".6" stopColor="#355d61" stopOpacity=".25" />
            <stop offset="1" stopColor="#17393c" stopOpacity="0" />
          </linearGradient>
          <filter id="woman-cloud-soft"><feGaussianBlur stdDeviation="14" /></filter>
        </defs>
        <g fill="url(#woman-cloud-far)" filter="url(#woman-cloud-soft)">
          <path d="M-80 145Q20 136 89 154Q149 101 229 133Q294 66 359 120Q405 82 457 125Q518 119 560 159Q650 139 746 178Q833 139 910 185Q973 165 1055 202L1470 217V300H-80Z" />
          <path d="M-120 396Q0 352 90 386Q172 332 255 380Q300 340 367 381Q444 353 507 399Q600 370 675 408Q748 377 840 422Q957 386 1058 439Q1172 386 1275 435L1460 432V540H-120Z" />
        </g>
      </svg>
      <svg className="poem-night-clouds poem-night-clouds--near" viewBox="0 0 1400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="woman-cloud-near" x2=".3" y2="1">
            <stop stopColor="#527e81" stopOpacity=".8" />
            <stop offset=".35" stopColor="#31595d" stopOpacity=".55" />
            <stop offset="1" stopColor="#112e32" stopOpacity="0" />
          </linearGradient>
          <filter id="woman-cloud-haze"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <g fill="url(#woman-cloud-near)" filter="url(#woman-cloud-haze)">
          <path d="M-150 500Q-13 437 63 475Q121 413 218 458Q280 402 351 470Q436 425 510 486Q599 454 659 510Q783 473 846 523Q932 475 1030 533Q1117 475 1184 523Q1280 479 1450 540V700H-150Z" />
        </g>
      </svg>
      <div className="poem-night-veil" />
    </div>
  );
}
