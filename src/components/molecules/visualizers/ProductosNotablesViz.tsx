'use client';
import { Mafs, Polygon, Text, useMovablePoint } from 'mafs';
import 'mafs/core.css';

export function ProductosNotablesViz() {
  const aControl = useMovablePoint([2, 0], {
    constrain: ([x]) => [Math.max(0.5, Math.min(4, x)), 0],
  });
  const bControl = useMovablePoint([1, 0], {
    constrain: ([x]) => [Math.max(0.2, Math.min(2, x)), 0],
  });

  const a = aControl.x;
  const b = bControl.x;
  const total = a + b;

  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
        <Mafs viewBox={{ x: [-0.5, 7.5], y: [-0.5, 7.5] }} preserveAspectRatio={false} height={280}>
          {/* a² quadrant */}
          <Polygon
            points={[[0, 0], [a, 0], [a, a], [0, a]]}
            color="#6366f1"
          />
          {/* ab top-right */}
          <Polygon
            points={[[a, 0], [total, 0], [total, a], [a, a]]}
            color="#818cf8"
          />
          {/* ab bottom-left */}
          <Polygon
            points={[[0, a], [a, a], [a, total], [0, total]]}
            color="#818cf8"
          />
          {/* b² corner */}
          <Polygon
            points={[[a, a], [total, a], [total, total], [a, total]]}
            color="#4ade80"
          />
          <Text x={a / 2} y={a / 2} size={18} color="white">
            a²
          </Text>
          <Text x={a + b / 2} y={a / 2} size={16} color="white">
            ab
          </Text>
          <Text x={a / 2} y={a + b / 2} size={16} color="white">
            ab
          </Text>
          <Text x={a + b / 2} y={a + b / 2} size={16} color="white">
            b²
          </Text>
          {aControl.element}
          {bControl.element}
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
        ({a.toFixed(1)} + {b.toFixed(1)})² = {(a * a).toFixed(2)} + 2×{(a * b).toFixed(2)} + {(b * b).toFixed(2)} = {(total * total).toFixed(2)}
      </div>
      <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
        Arrastrá para cambiar a y b — observá cómo cambia cada área
      </p>
    </div>
  );
}
