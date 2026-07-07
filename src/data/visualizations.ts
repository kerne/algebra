// Maps topicId → applied example content for the visualization section
export interface TopicVisualization {
  topicId: string;
  appliedExample: {
    title: string;
    story: string;
    equation: string; // KaTeX expression
  };
}

export const TOPIC_VISUALIZATIONS: TopicVisualization[] = [
  {
    topicId: 'ecuaciones-primer-grado',
    appliedExample: {
      title: 'Taxi vs Uber',
      story: 'Un taxi cobra $200 de bajada de bandera más $150 por km. ¿Cuándo sale lo mismo que otro servicio que cobra $350 por km sin bajada?',
      equation: '200 + 150x = 350x',
    },
  },
  {
    topicId: 'sistemas-ecuaciones',
    appliedExample: {
      title: 'Punto de equilibrio',
      story: 'Una empresa vende productos a $80 c/u con costos fijos de $2000 y variables de $30. ¿Cuántas unidades necesita vender para cubrir costos?',
      equation: '80x = 30x + 2000',
    },
  },
  {
    topicId: 'productos-notables',
    appliedExample: {
      title: 'Área de un cuadrado ampliado',
      story: 'Un terreno cuadrado de lado x metros se amplía 3 metros en cada lado. ¿Cuál es el área total?',
      equation: '(x + 3)^2 = x^2 + 6x + 9',
    },
  },
  {
    topicId: 'factorizacion',
    appliedExample: {
      title: 'Proyectil',
      story: 'Un objeto se lanza hacia arriba. Su altura en metros es h(t) = -t² + 4t. ¿En qué momentos está en el suelo?',
      equation: 'h(t) = -t^2 + 4t = -t(t - 4)',
    },
  },
];

export const TOPIC_VISUALIZATION_MAP = new Map(
  TOPIC_VISUALIZATIONS.map((v) => [v.topicId, v])
);
