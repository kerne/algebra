export { FUNDAMENTOS_EXERCISES } from './fundamentos';
export { ECUACIONES_EXERCISES } from './ecuaciones';
export { POTENCIAS_RAICES_EXERCISES } from './potencias-raices';
export { FUNCIONES_PROGRESIONES_EXERCISES } from './funciones-progresiones';
export { COMBINATORIA_EXERCISES } from './combinatoria';
export { ALGEBRA_AVANZADA_EXERCISES } from './algebra-avanzada';
export { GEOMETRIA_ANALITICA_EXERCISES } from './geometria-analitica';

import { FUNDAMENTOS_EXERCISES } from './fundamentos';
import { ECUACIONES_EXERCISES } from './ecuaciones';
import { POTENCIAS_RAICES_EXERCISES } from './potencias-raices';
import { FUNCIONES_PROGRESIONES_EXERCISES } from './funciones-progresiones';
import { COMBINATORIA_EXERCISES } from './combinatoria';
import { ALGEBRA_AVANZADA_EXERCISES } from './algebra-avanzada';
import { GEOMETRIA_ANALITICA_EXERCISES } from './geometria-analitica';

export const ALL_EXERCISES = [
  ...FUNDAMENTOS_EXERCISES,
  ...ECUACIONES_EXERCISES,
  ...POTENCIAS_RAICES_EXERCISES,
  ...FUNCIONES_PROGRESIONES_EXERCISES,
  ...COMBINATORIA_EXERCISES,
  ...ALGEBRA_AVANZADA_EXERCISES,
  ...GEOMETRIA_ANALITICA_EXERCISES,
];
export const EXERCISE_MAP = new Map(ALL_EXERCISES.map((e) => [e.id, e]));
