'use client';
import { Mafs, Coordinates, Plot, Point, useMovablePoint } from 'mafs';
import 'mafs/core.css';

export function FactorizacionViz() {
  const rootControl = useMovablePoint([3, 0], {
    constrain: ([x]) => [Math.max(-4, Math.min(4, x)), 0],
  });

  const r2 = rootControl.x;
  // f(x) = -(x)(x - r2) = -x² + r2·x
  const vertex_x = r2 / 2;
  const vertex_y = -vertex_x * (vertex_x - r2);

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
        <Mafs viewBox={{ x: [-5, 5], y: [-5, 5] }} preserveAspectRatio={false} height={280}>
          <Coordinates.Cartesian />
          <Plot.OfX y={(x) => -x * (x - r2)} color="#818cf8" />
          <Point x={0} y={0} color="#f87171" />
          <Point x={r2} y={0} color="#f87171" />
          <Point x={vertex_x} y={vertex_y} color="#4ade80" />
          {rootControl.element}
        </Mafs>
      </div>
      <div className="grid grid-cols-2 gap-2 text-sm font-mono text-center">
        <div
          className="rounded-xl px-3 py-2"
          style={{
            background: 'var(--error-subtle)',
            border: '1px solid rgba(239,68,68,0.2)',
            color: '#f87171',
          }}
        >
          Raíces: x=0, x={r2.toFixed(1)}
        </div>
        <div
          className="rounded-xl px-3 py-2"
          style={{
            background: 'var(--success-subtle)',
            border: '1px solid rgba(34,197,94,0.2)',
            color: '#4ade80',
          }}
        >
          Vértice: ({vertex_x.toFixed(1)}, {vertex_y.toFixed(1)})
        </div>
      </div>
      <div
        className="rounded-xl px-4 py-3 text-sm font-mono"
        style={{
          background: 'var(--accent-subtle)',
          border: '1px solid rgba(99,102,241,0.2)',
          color: 'var(--accent-light)',
        }}
      >
        f(x) = −x(x − {r2.toFixed(1)}) = −x² {r2 >= 0 ? '+' : ''}{r2.toFixed(1)}x
      </div>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Arrastrá el punto rojo para cambiar la segunda raíz
      </p>
    </div>
  );
}
