// Straight ruled lines turn into a single pen flourish.
export function Flourish() {
  return (
    <svg
      className="flourish"
      viewBox="0 0 640 300"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 36 }, (_, i) => {
        const t = i / 35;
        return (
          <path
            key={i}
            stroke="currentColor"
            strokeWidth=".85"
            d={`M-40 ${186 + t * 90} H${158 + 92 * t} C${343 + 68 * t} ${186 + t * 90} ${532 + 98 * t} ${-83 + 103 * t} ${382 + 95 * t} ${37 + 15 * t} C${243 + 91 * t} ${148 + 42 * t} ${374 + 75 * t} ${422 - 113 * t} 640 ${124 - 108 * t}`}
          />
        );
      })}
    </svg>
  );
}

export function PracticeMark({ index }: { index: number }) {
  return (
    <svg
      className="practice-mark"
      viewBox="0 0 48 48"
      aria-hidden="true"
      stroke="currentColor"
      fill="none"
      strokeWidth="1.2"
    >
      {Array.from({ length: 6 }, (_, n) =>
        index === 0 ? (
          <rect
            key={n}
            x={4 + n * 3}
            y={18 - n * 2.6}
            width="25"
            height="25"
            rx="3"
          />
        ) : index === 1 ? (
          <path
            key={n}
            d={`M4 ${10 + n * 5} C16 ${-2 + n * 5} 32 ${26 + n * 5} 44 ${12 + n * 5}`}
          />
        ) : (
          <ellipse
            key={n}
            cx="24"
            cy="24"
            rx="20"
            ry="9"
            transform={`rotate(${n * 30} 24 24)`}
          />
        ),
      )}
    </svg>
  );
}
