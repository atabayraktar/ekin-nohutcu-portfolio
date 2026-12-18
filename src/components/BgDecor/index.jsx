import { useEffect, useRef, useState } from "react";

// Continues the page's background shapes below the background image.
// Shapes only sit in the side gutters, outside the 1025px content column,
// so they never cover a component. Hidden below 1240px (see globals.scss).

const STEP = 380; // vertical distance between shapes
const BOTTOM_PAD = 120;
const KINDS = ["square", "dots", "link", "dots", "square", "dots-wide"];

function rand(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

function Shape({ kind, size }) {
  if (kind === "square") {
    return (
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <rect x="0.5" y="0.5" width={size - 1} height={size - 1} className="bg-decor-stroke" />
      </svg>
    );
  }
  if (kind === "link") {
    // Two interlocked squares, like the purple shape in the background images
    return (
      <svg width="84" height="84" viewBox="0 0 84 84">
        <g className="bg-decor-stroke accent">
          <rect x="0.5" y="25.5" width="41" height="58" />
          <rect x="41.5" y="0.5" width="42" height="62" />
          <rect x="20.5" y="25.5" width="42" height="20" />
        </g>
      </svg>
    );
  }
  const cols = kind === "dots-wide" ? 5 : 4;
  const rows = kind === "dots-wide" ? 3 : 4;
  const gap = 13;
  return (
    <svg width={(cols - 1) * gap + 4} height={(rows - 1) * gap + 4}>
      {Array.from({ length: cols * rows }, (_, i) => (
        <circle
          key={i}
          cx={(i % cols) * gap + 2}
          cy={Math.floor(i / cols) * gap + 2}
          r="1.5"
          className="bg-decor-dot"
        />
      ))}
    </svg>
  );
}

export default function BgDecor({ start = 2400 }) {
  const ref = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const parent = ref.current?.parentElement;
    if (!parent) return;
    const update = () => setHeight(parent.offsetHeight);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(parent);
    return () => ro.disconnect();
  }, []);

  const shapes = [];
  for (let y = start + STEP * 0.4, i = 0; y < height - BOTTOM_PAD; y += STEP, i++) {
    const kind = KINDS[i % KINDS.length];
    const side = i % 2 === 0 ? "right" : "left";
    shapes.push({
      key: i,
      kind,
      side,
      top: Math.round(y + (rand(i) - 0.5) * 140),
      offset: Math.round(16 + rand(i + 50) * 40),
      size: Math.round(56 + rand(i + 99) * 34),
    });
  }

  return (
    <div className="bg-decor" ref={ref} aria-hidden="true">
      {shapes.map((s) => (
        <div
          key={s.key}
          className="bg-decor-item"
          style={{ top: s.top, [s.side]: s.offset }}
        >
          <Shape kind={s.kind} size={s.size} />
        </div>
      ))}
    </div>
  );
}
