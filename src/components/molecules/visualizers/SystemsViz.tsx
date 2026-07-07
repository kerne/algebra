'use client';
import { Mafs, Coordinates, Plot, Point, useMovablePoint } from 'mafs';
import 'mafs/core.css';

export function SystemsViz() {
  const p1 = useMovablePoint([0, 2], {
    constrain: ([, y]) => [0, Math.max(-4, Math.min(4, y))],
  });
  const p2 = useMovablePoint([0, -1], {
    constrain: ([, y]) => [0, Math.max(-4, Math.min(4, y))],
  });

  // line1: y = x + b1, line2: y = -x + b2
  const b1 = p1.y;
  const b2 = p2.y;
  // intersection: x + b1 = -x + b2 → x = (b2 - b1) / 2
  const ix = (b2 - b1) / 2;
  const iy = ix + b1;

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
        <Mafs viewBox={{ x: [-6, 6], y: [-5, 5] }} preserveAspectRatio={false} height={280}>
          <Coordinates.Cartesian />
          <Plot.OfX y={(x) => x + b1} color="#818cf8" />
          <Plot.OfX y={(x) => -x + b2} color="#f59e0b" />
          {p1.element}
          {p2.element}
          <Point x={ix} y={iy} color="#4ade80" />
        </Mafs>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div
          className="rounded-xl px-3 py-2 text-sm font-mono text-center"
          style={{
            background: 'var(--accent-subtle)',
            border: '1px solid rgba(99,102,241,0.2)',
            color: 'var(--accent-light)',
          }}
        >
          y = x {b1 >= 0 ? '+' : ''}{b1.toFixed(1)}
        </div>
        <div
          className="rounded-xl px-3 py-2 text-sm font-mono text-center"
          style={{
            background: 'rgba(245,158,11,0.08)',
            border: '1px solid rgba(245,158,11,0.2)',
            color: '#fbbf24',
          }}
        >
          y = −x {b2 >= 0 ? '+' : ''}{b2.toFixed(1)}
        </div>
      </div>
      <div
        className="rounded-xl px-4 py-2 text-sm text-center"
        style={{
          background: 'var(--success-subtle)',
          border: '1px solid rgba(34,197,94,0.2)',
          color: '#4ade80',
        }}
      >
        Intersección: ({ix.toFixed(2)}, {iy.toFixed(2)})
      </div>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Arrastrá los puntos azul y amarillo para mover cada recta
      </p>
    </div>
  );
}
