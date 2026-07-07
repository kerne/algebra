'use client';
import dynamic from 'next/dynamic';
import type { TopicVisualization } from '@/data/visualizations';
import { KaTeXRenderer } from '@/components/atoms/KaTeXRenderer';

function VizSkeleton() {
  return (
    <div
      className="h-[280px] rounded-xl animate-pulse"
      style={{ background: 'var(--surface-raised)', border: '1px solid var(--border)' }}
    />
  );
}

// Dynamic imports with ssr:false — Mafs uses DOM APIs
const LinearEquationViz = dynamic(
  () => import('@/components/molecules/visualizers/LinearEquationViz').then((m) => ({ default: m.LinearEquationViz })),
  { ssr: false, loading: () => <VizSkeleton /> }
);
const SystemsViz = dynamic(
  () => import('@/components/molecules/visualizers/SystemsViz').then((m) => ({ default: m.SystemsViz })),
  { ssr: false, loading: () => <VizSkeleton /> }
);
const ProductosNotablesViz = dynamic(
  () => import('@/components/molecules/visualizers/ProductosNotablesViz').then((m) => ({ default: m.ProductosNotablesViz })),
  { ssr: false, loading: () => <VizSkeleton /> }
);
const FactorizacionViz = dynamic(
  () => import('@/components/molecules/visualizers/FactorizacionViz').then((m) => ({ default: m.FactorizacionViz })),
  { ssr: false, loading: () => <VizSkeleton /> }
);

const VIZ_COMPONENTS: Record<string, React.ComponentType> = {
  'ecuaciones-primer-grado': LinearEquationViz,
  'sistemas-ecuaciones': SystemsViz,
  'productos-notables': ProductosNotablesViz,
  'factorizacion': FactorizacionViz,
};

interface VisualizationSectionProps {
  topicId: string;
  viz: TopicVisualization;
}

export function VisualizationSection({ topicId, viz }: VisualizationSectionProps) {
  const VizComponent = VIZ_COMPONENTS[topicId];
  if (!VizComponent) return null;

  return (
    <section aria-labelledby="viz-heading">
      <h2
        id="viz-heading"
        className="mb-3 text-[11px] font-semibold uppercase tracking-widest"
        style={{ color: 'var(--text-muted)' }}
      >
        Visualización interactiva
      </h2>

      {/* Applied example card */}
      <div
        className="mb-4 rounded-2xl p-4"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
      >
        <p className="mb-1 text-xs font-semibold" style={{ color: '#fbbf24' }}>
          {viz.appliedExample.title}
        </p>
        <p
          className="mb-3 text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)', fontFamily: 'var(--font-lora)' }}
        >
          {viz.appliedExample.story}
        </p>
        <div
          className="rounded-xl px-4 py-2"
          style={{ background: 'var(--surface-raised)', border: '1px solid var(--border-subtle)' }}
        >
          <KaTeXRenderer expression={viz.appliedExample.equation} block />
        </div>
      </div>

      {/* Interactive graph */}
      <VizComponent />
    </section>
  );
}
