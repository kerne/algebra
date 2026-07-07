'use client';
import { Mafs, Coordinates, Plot, Point, useMovablePoint } from 'mafs';
import 'mafs/core.css';

export function LinearEquationViz() {
  const slopeControl = useMovablePoint([2, 0], {
    constrain: ([x]) => [Math.max(-4, Math.min(4, x)), 0],
  });
  const interceptControl = useMovablePoint([0, 1], {
    constrain: ([, y]) => [0, Math.max(-4, Math.min(4, y))],
  });

  const m = slopeControl.x / 2; // map [-4,4] → [-2,2]
  const b = interceptControl.y;

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
        <Mafs viewBox={{ x: [-6, 6], y: [-5, 5] }} preserveAspectRatio={false} height={280}>
          <Coordinates.Cartesian />
          <Plot.OfX y={(x) => m * x + b} color="#818cf8" />
          {slopeControl.element}
          {interceptControl.element}
          <Point x={0} y={b} color="#4ade80" />
          {Math.abs(m) > 0.01 && (
            <Point x={-b / m} y={0} color="#f87171" />
          )}
        </Mafs>
      </div>
      <div
        className="rounded-xl px-4 py-3 text-sm font-mono"
        style={{
          background: 'var(--accent-subtle)',
          border: '1px solid rgba(99,102,241,0.2)',
          color: 'var(--accent-light)',
        }}
      >
        y = {m.toFixed(2)}x {b >= 0 ? '+' : ''} {b.toFixed(2)}
      </div>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Arrastrá los puntos para cambiar pendiente e intercepto
      </p>
    </div>
  );
}
