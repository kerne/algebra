// Barrel: merges per-group lesson files into the same public API as the old lessons.ts
import { FUNDAMENTOS_CONCEPTS, FUNDAMENTOS_WORKED_EXAMPLES } from './fundamentos';
import { ECUACIONES_CONCEPTS, ECUACIONES_WORKED_EXAMPLES } from './ecuaciones';
import { POTENCIAS_RAICES_CONCEPTS, POTENCIAS_RAICES_WORKED_EXAMPLES } from './potencias-raices';
import { FUNCIONES_PROGRESIONES_CONCEPTS, FUNCIONES_PROGRESIONES_WORKED_EXAMPLES } from './funciones-progresiones';
import { COMBINATORIA_CONCEPTS, COMBINATORIA_WORKED_EXAMPLES } from './combinatoria';
import { ALGEBRA_AVANZADA_CONCEPTS, ALGEBRA_AVANZADA_WORKED_EXAMPLES } from './algebra-avanzada';
import { GEOMETRIA_ANALITICA_CONCEPTS, GEOMETRIA_ANALITICA_WORKED_EXAMPLES } from './geometria-analitica';
import type { WorkedExample } from '@/types';

export const LESSON_CONCEPTS = [
  ...FUNDAMENTOS_CONCEPTS,
  ...ECUACIONES_CONCEPTS,
  ...POTENCIAS_RAICES_CONCEPTS,
  ...FUNCIONES_PROGRESIONES_CONCEPTS,
  ...COMBINATORIA_CONCEPTS,
  ...ALGEBRA_AVANZADA_CONCEPTS,
  ...GEOMETRIA_ANALITICA_CONCEPTS,
];

export const LESSON_CONCEPT_MAP = new Map(
  LESSON_CONCEPTS.map((c) => [c.topicId, c]),
);

export const WORKED_EXAMPLES: WorkedExample[] = [
  ...FUNDAMENTOS_WORKED_EXAMPLES,
  ...ECUACIONES_WORKED_EXAMPLES,
  ...POTENCIAS_RAICES_WORKED_EXAMPLES,
  ...FUNCIONES_PROGRESIONES_WORKED_EXAMPLES,
  ...COMBINATORIA_WORKED_EXAMPLES,
  ...ALGEBRA_AVANZADA_WORKED_EXAMPLES,
  ...GEOMETRIA_ANALITICA_WORKED_EXAMPLES,
];

/** Returns the two worked examples for a given topicId */
export function getWorkedExamples(topicId: string): [WorkedExample, WorkedExample] | null {
  const examples = WORKED_EXAMPLES.filter((e) => e.topicId === topicId);
  if (examples.length < 2) return null;
  return [examples[0], examples[1]];
}
