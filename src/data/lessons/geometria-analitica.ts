// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const GEOMETRIA_ANALITICA_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'plano-cartesiano',
    summary:
      'El plano cartesiano ubica cada punto mediante un par ordenado (x, y). La distancia entre dos puntos se calcula con el teorema de Pitágoras, y el punto medio es el promedio de las coordenadas.',
    keyPoints: [
      'Cada punto se ubica con un par ordenado (x, y): x horizontal, y vertical',
      'Los ejes dividen el plano en 4 cuadrantes',
      'Distancia entre dos puntos: d = √[(x₂−x₁)² + (y₂−y₁)²]',
      'Punto medio: M = ((x₁+x₂)/2, (y₁+y₂)/2)',
      'La distancia es Pitágoras aplicado al triángulo formado por las diferencias',
    ],
    formula: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}',
    extendedExplanation:
      'El plano cartesiano es una de las ideas más revolucionarias de la matemática: fusiona el álgebra con la geometría. Descartes se dio cuenta de que si asignás dos números (coordenadas) a cada punto, podés describir figuras geométricas con ECUACIONES y, al revés, dibujar ecuaciones como figuras. Cada punto es un par ordenado (x, y): primero cuánto te movés horizontal, después cuánto vertical.\n\nLa fórmula de distancia parece intimidante pero es puro Pitágoras disfrazado. Cuando tenés dos puntos, la diferencia de sus x es un cateto horizontal y la diferencia de sus y es un cateto vertical; la distancia entre ellos es la hipotenusa del triángulo rectángulo que forman. Por eso d = √[(Δx)² + (Δy)²]: es a² + b² = c² con las diferencias de coordenadas. Reconocer esto convierte una fórmula que se memoriza en una idea que se entiende.\n\nEl punto medio es aún más simple: es el promedio de las coordenadas. La x del medio es el promedio de las dos x, y la y del medio es el promedio de las dos y. Tiene todo el sentido: el punto medio está "a mitad de camino" en cada dirección, y la mitad del camino es el promedio.',
    commonErrors: [
      'Restar mal en la distancia: se elevan al cuadrado las diferencias, así el orden de resta no afecta.',
      'Confundir el orden del par (x, y): la primera coordenada es la horizontal.',
      'En el punto medio, restar en vez de promediar las coordenadas.',
    ],
    intuition:
      'La gran idea de Descartes —y de todo este grupo— es que GEOMETRÍA Y ÁLGEBRA SON EL MISMO LENGUAJE. Un punto es un par de números, una recta es una ecuación, una circunferencia es otra ecuación. Cuando internalizás que cada figura tiene su fórmula y cada fórmula su dibujo, dejás de ver dos materias separadas y ves una sola: podés RESOLVER problemas geométricos con álgebra y VISUALIZAR ecuaciones como formas.\n\nEl maestro nunca memoriza la fórmula de distancia como una receta ciega: la reconstruye dibujando el triángulo rectángulo entre los dos puntos y aplicando Pitágoras. Esa capacidad de re-derivar en vez de recordar es la marca de quien entiende de verdad, y hace imposible olvidarse.',
    strategy: [
      'Para ubicar un punto, movete primero en x (horizontal) y luego en y (vertical).',
      'Para la distancia, calculá Δx y Δy, elevalos al cuadrado, sumalos y sacá raíz (Pitágoras).',
      'Para el punto medio, promediá las x y promediá las y por separado.',
      'Ante cualquier duda, dibujá: el plano cartesiano premia el pensamiento visual.',
    ],
    connections: [
      'La fórmula de distancia es el teorema de Pitágoras aplicado a las diferencias de coordenadas.',
      'Usa la radicación para el paso final de la raíz cuadrada.',
      'Es la base para describir la recta, la circunferencia y la parábola con ecuaciones.',
    ],
    masteryCheck: [
      '¿Por qué la fórmula de distancia es en realidad el teorema de Pitágoras?',
      '¿Por qué el punto medio se calcula promediando y no restando las coordenadas?',
      '¿Qué idea revolucionaria conecta el álgebra con la geometría en el plano cartesiano?',
    ],
  },
  {
    topicId: 'la-recta',
    summary:
      'En geometría analítica, una recta se describe con la ecuación y = mx + b (forma explícita) o Ax + By + C = 0 (forma general). La pendiente m determina su inclinación y la relación entre pendientes define paralelismo y perpendicularidad.',
    keyPoints: [
      'Forma explícita: y = mx + b (pendiente m, ordenada al origen b)',
      'Forma general: Ax + By + C = 0',
      'Ecuación punto-pendiente: y − y₁ = m(x − x₁)',
      'Rectas paralelas: misma pendiente (m₁ = m₂)',
      'Rectas perpendiculares: pendientes de producto −1 (m₁·m₂ = −1)',
    ],
    formula: 'y - y_1 = m(x - x_1)',
    extendedExplanation:
      'La recta en geometría analítica retoma la función lineal, pero ahora el foco es geométrico: cómo se ubica y orienta en el plano. La misma recta se puede escribir de varias formas equivalentes, y saber pasar de una a otra es una habilidad central. La forma explícita y = mx + b muestra la pendiente y el corte de un vistazo; la forma general Ax + By + C = 0 es más simétrica y útil para ciertos cálculos.\n\nLa ecuación punto-pendiente es la herramienta más práctica para CONSTRUIR una recta. Si conocés un punto (x₁, y₁) por donde pasa y su pendiente m, la ecuación y − y₁ = m(x − x₁) te da la recta directamente. Es la traducción algebraica de "arranco en este punto y avanzo con esta inclinación". Desde ahí podés despejar a la forma explícita si querés.\n\nLas relaciones entre pendientes codifican geometría pura. Dos rectas son paralelas exactamente cuando tienen la misma pendiente: avanzan con idéntica inclinación, nunca se cruzan. Dos rectas son perpendiculares cuando el producto de sus pendientes es −1: una es la "opuesta recíproca" de la otra. Si una tiene pendiente 2, su perpendicular tiene pendiente −1/2. Estas reglas permiten resolver problemas de perpendicularidad y paralelismo con pura álgebra, sin transportador.',
    commonErrors: [
      'Para la perpendicular, usar la pendiente opuesta (−m) en vez de la opuesta recíproca (−1/m).',
      'Confundir la forma general Ax+By+C=0 con la explícita al identificar la pendiente.',
      'En punto-pendiente, olvidar el signo negativo: y − y₁ = m(x − x₁).',
    ],
    intuition:
      'La pendiente sigue siendo la reina: un solo número que captura toda la orientación de la recta. Lo nuevo y potente acá es que las RELACIONES geométricas entre rectas (paralelas, perpendiculares) se convierten en RELACIONES entre sus pendientes. Paralelismo = misma pendiente; perpendicularidad = producto −1. El maestro traduce "¿son perpendiculares?" a "¿su producto de pendientes es −1?" sin pensarlo.\n\nLa clave de la perpendicular es entender por qué es la opuesta recíproca y no solo la opuesta: girar una recta 90° invierte el rol de subida y avance Y cambia el signo, y eso es exactamente −1/m. Quien entiende esto nunca comete el error clásico de usar −m. La ecuación punto-pendiente, por su parte, es el reflejo de la idea de función: un punto de anclaje más un ritmo de cambio definen toda la recta.',
    strategy: [
      'Si tenés pendiente y ordenada, usá y = mx + b directamente.',
      'Si tenés un punto y la pendiente, usá punto-pendiente: y − y₁ = m(x − x₁).',
      'Si tenés dos puntos, calculá m primero y luego aplicá punto-pendiente con cualquiera de ellos.',
      'Para perpendiculares, invertí y cambiá el signo de la pendiente (−1/m); para paralelas, copiá m.',
    ],
    connections: [
      'Extiende la función lineal del grupo funciones-progresiones al contexto geométrico.',
      'La pendiente entre dos puntos usa la misma idea de Δy/Δx.',
      'Las relaciones de pendientes se apoyan en las coordenadas del plano cartesiano.',
    ],
    masteryCheck: [
      '¿Por qué la pendiente perpendicular es −1/m y no simplemente −m?',
      '¿Cómo hallás la ecuación de una recta si solo conocés dos de sus puntos?',
      '¿Qué relación entre pendientes indica que dos rectas son paralelas?',
    ],
  },
  {
    topicId: 'la-circunferencia',
    summary:
      'Una circunferencia es el conjunto de puntos que están a una distancia fija (el radio r) de un punto central. Su ecuación canónica es (x−h)² + (y−k)² = r², donde (h, k) es el centro.',
    keyPoints: [
      'Definición: todos los puntos a distancia r de un centro (h, k)',
      'Ecuación canónica: (x−h)² + (y−k)² = r²',
      'Centro en el origen: x² + y² = r²',
      'La ecuación es la fórmula de distancia elevada al cuadrado',
      'De la forma general x²+y²+Dx+Ey+F=0 se llega a la canónica completando cuadrados',
    ],
    formula: '(x - h)^2 + (y - k)^2 = r^2',
    extendedExplanation:
      'La circunferencia es el primer ejemplo de cómo una DEFINICIÓN geométrica se traduce en una ECUACIÓN. La definición es simple: todos los puntos que están exactamente a distancia r de un centro fijo. Ahora traduzcamos eso al álgebra: si (x, y) es un punto de la circunferencia y (h, k) el centro, la distancia entre ellos debe ser r. Usando la fórmula de distancia: √[(x−h)² + (y−k)²] = r. Elevando ambos lados al cuadrado para quitar la raíz, obtenemos la ecuación canónica (x−h)² + (y−k)² = r². ¡La ecuación de la circunferencia ES la fórmula de distancia al cuadrado!\n\nEsto revela algo profundo: la ecuación no es arbitraria, nace directamente de la definición. Si el centro está en el origen (0, 0), la ecuación se simplifica a x² + y² = r², la forma más limpia. Leer una ecuación canónica es directo: el centro son los valores que anulan cada paréntesis y el radio es la raíz del número de la derecha.\n\nA veces la circunferencia viene disfrazada en forma general x²+y²+Dx+Ey+F=0, con los cuadrados desarrollados. Para encontrar su centro y radio hay que volver a la forma canónica, y la herramienta es completar cuadrados: agrupar los términos en x, los términos en y, y reconstruir los binomios al cuadrado. Es exactamente el producto notable (x+p)² aplicado al revés.',
    commonErrors: [
      'Olvidar que el centro es (h, k) con signos OPUESTOS a los de la ecuación: (x−3)² tiene centro en +3.',
      'Confundir r con r²: el número de la derecha es r², el radio es su raíz.',
      'No completar cuadrados al pasar de la forma general a la canónica.',
    ],
    intuition:
      'La circunferencia es la prueba más clara de que geometría y álgebra son lo mismo: su ecuación literalmente ES la fórmula de distancia al cuadrado. Cuando ves (x−h)²+(y−k)²=r², no estás viendo una fórmula que memorizar, estás viendo la frase "la distancia de cualquier punto al centro es r" escrita en álgebra. Entender esta traducción es el corazón de toda la geometría analítica.\n\nEl truco de los signos opuestos —que (x−3)² dé centro en +3— confunde a muchos, pero tiene lógica: el paréntesis se anula cuando x=3, y ahí está el centro. El maestro también domina completar cuadrados como la llave para desenmascarar circunferencias escondidas en forma general, reconociendo que es el producto notable (x+p)²=x²+2px+p² leído hacia atrás.',
    strategy: [
      'Si la ecuación ya está en forma canónica, leé el centro (signos opuestos a los paréntesis) y r=√(número derecho).',
      'Para escribir la ecuación, poné el centro (h,k) en los paréntesis y r² a la derecha.',
      'Si está en forma general, agrupá términos en x y en y, y completá cuadrados para llegar a la canónica.',
      'Verificá recordando que la ecuación es la distancia al centro elevada al cuadrado.',
    ],
    connections: [
      'Su ecuación es la fórmula de distancia del plano cartesiano elevada al cuadrado.',
      'Completar cuadrados usa el producto notable (x+p)² de productos notables.',
      'Comparte con la parábola la idea de definir una curva por una condición de distancia.',
    ],
    masteryCheck: [
      '¿Por qué la ecuación de la circunferencia es la fórmula de distancia al cuadrado?',
      '¿Por qué (x−3)²+(y+2)²=25 tiene centro en (3, −2) y radio 5?',
      '¿Qué técnica usás para hallar el centro si la ecuación viene en forma general?',
    ],
  },
  {
    topicId: 'la-parabola',
    summary:
      'En geometría analítica, la parábola es el conjunto de puntos equidistantes de un punto fijo (el foco) y una recta fija (la directriz). Se relaciona con la función cuadrática y tiene vértice, eje de simetría, foco y directriz.',
    keyPoints: [
      'Definición: puntos equidistantes del foco (punto) y la directriz (recta)',
      'Ecuación con vértice en el origen (eje vertical): x² = 4py',
      'El parámetro p es la distancia del vértice al foco (y a la directriz)',
      'Vértice: punto de quiebre; eje de simetría pasa por vértice y foco',
      'Se conecta con y = ax² + bx + c de la función cuadrática',
    ],
    formula: 'x^2 = 4py',
    extendedExplanation:
      'La parábola tiene una definición geométrica elegante y sorprendente: es el conjunto de todos los puntos que están a la MISMA distancia de un punto fijo (el foco) y de una recta fija (la directriz). Cada punto de la parábola equilibra esas dos distancias. Esta definición explica por qué las antenas parabólicas y los faros tienen esa forma: todos los rayos que entran paralelos al eje se concentran en el foco (o salen desde él en haz paralelo). No es casualidad, es geometría.\n\nCon el vértice en el origen y eje vertical, la ecuación es x² = 4py, donde p es la distancia del vértice al foco. Si p es positivo, la parábola abre hacia arriba; si es negativo, hacia abajo. Este parámetro p controla qué tan "abierta" o "cerrada" es: cuanto mayor p, más abierta. El foco queda a distancia p por dentro de la curva y la directriz a distancia p por fuera, del lado opuesto.\n\nLa conexión con la función cuadrática que ya conocés es directa: y = ax² + bx + c es una parábola, y su vértice y eje de simetría son los mismos elementos que estudiamos acá desde el ángulo geométrico. La diferencia es el enfoque: antes mirábamos la parábola como una función (entradas y salidas); ahora la miramos como un lugar geométrico (una curva definida por una condición de distancia). Ambas visiones describen exactamente la misma curva, y dominar las dos es ver la parábola completa.',
    commonErrors: [
      'Confundir el foco (un punto) con la directriz (una recta): son elementos distintos.',
      'Olvidar que p es la distancia del vértice al foco, no el foco mismo.',
      'Creer que la parábola geométrica y la función cuadrática son curvas distintas: son la misma.',
    ],
    intuition:
      'La idea más bella de la parábola es su definición por EQUILIBRIO de distancias: cada punto está tan lejos del foco como de la directriz. Esa condición, puramente geométrica, es la que genera la forma que usamos en antenas y faros para concentrar señales en el foco. Entender la parábola como lugar geométrico —no solo como "la gráfica de x²"— es lo que la vuelve rica y conectada con el mundo real.\n\nEl salto de maestría es unificar las dos caras de la parábola: la FUNCIÓN cuadrática (y=ax²+bx+c, con su vértice y eje) y el LUGAR GEOMÉTRICO (foco y directriz). No son dos temas: son dos miradas de la misma curva. El maestro pasa fluido de una a la otra, según lo que el problema pida, y entiende que el vértice de la función es el vértice geométrico, el mismo punto visto de dos formas.',
    strategy: [
      'Identificá los elementos: vértice, foco (punto), directriz (recta), eje de simetría.',
      'Con vértice en el origen y eje vertical, usá x² = 4py; el signo de p indica hacia dónde abre.',
      'Recordá que p es la distancia vértice-foco (igual a la distancia vértice-directriz).',
      'Para conectar con la función cuadrática, ubicá el vértice con −b/(2a) como ya sabés.',
    ],
    connections: [
      'Es la misma curva que la función cuadrática y = ax²+bx+c, vista como lugar geométrico.',
      'Su definición por distancias usa la fórmula de distancia del plano cartesiano.',
      'Comparte con la circunferencia la idea de definir una curva por una condición de distancia.',
    ],
    masteryCheck: [
      '¿Cuál es la definición geométrica de la parábola en términos de foco y directriz?',
      '¿Por qué la parábola geométrica y la función cuadrática son la misma curva?',
      '¿Qué representa el parámetro p y cómo afecta la forma de la parábola?',
    ],
  },
];

export const GEOMETRIA_ANALITICA_WORKED_EXAMPLES: WorkedExample[] = [
  // ── plano-cartesiano ─────────────────────────────────────────────────────────
  {
    id: 'plano-cartesiano-ex1',
    topicId: 'plano-cartesiano',
    problem: 'Calculá la distancia entre A(1, 2) y B(4, 6)',
    katexExpression: 'A(1,2), \\quad B(4,6)',
    steps: [
      {
        explanation: 'Aplicamos la fórmula de distancia (Pitágoras con las diferencias)',
        expression: 'd = \\sqrt{(4-1)^2 + (6-2)^2}',
        conceptRef: 'Distancia entre dos puntos',
      },
      {
        explanation: 'Calculamos las diferencias y sus cuadrados',
        expression: 'd = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16}',
      },
      {
        explanation: 'Sumamos y sacamos la raíz',
        expression: 'd = \\sqrt{25} = 5',
      },
    ],
    conclusion: 'La distancia entre A y B es 5',
  },
  {
    id: 'plano-cartesiano-ex2',
    topicId: 'plano-cartesiano',
    problem: 'Hallá el punto medio del segmento entre P(−2, 3) y Q(6, 7)',
    katexExpression: 'P(-2,3), \\quad Q(6,7)',
    steps: [
      {
        explanation: 'El punto medio es el promedio de las coordenadas',
        expression: 'M = \\left(\\frac{-2+6}{2}, \\frac{3+7}{2}\\right)',
        conceptRef: 'Punto medio',
      },
      {
        explanation: 'Calculamos cada promedio',
        expression: 'M = \\left(\\frac{4}{2}, \\frac{10}{2}\\right) = (2, 5)',
      },
    ],
    conclusion: 'El punto medio es M(2, 5)',
  },

  // ── la-recta ─────────────────────────────────────────────────────────────────
  {
    id: 'la-recta-ex1',
    topicId: 'la-recta',
    problem: 'Hallá la ecuación de la recta que pasa por (2, 3) con pendiente 4',
    katexExpression: 'P(2,3), \\quad m = 4',
    steps: [
      {
        explanation: 'Usamos la ecuación punto-pendiente y − y₁ = m(x − x₁)',
        expression: 'y - 3 = 4(x - 2)',
        conceptRef: 'Ecuación punto-pendiente',
      },
      {
        explanation: 'Distribuimos y despejamos y',
        expression: 'y - 3 = 4x - 8 \\implies y = 4x - 5',
      },
    ],
    conclusion: 'La ecuación es y = 4x − 5',
  },
  {
    id: 'la-recta-ex2',
    topicId: 'la-recta',
    problem: 'Hallá la pendiente de una recta perpendicular a y = 2x + 1',
    katexExpression: 'y = 2x + 1',
    steps: [
      {
        explanation: 'La recta dada tiene pendiente m = 2',
        expression: 'm_1 = 2',
        conceptRef: 'Rectas perpendiculares',
      },
      {
        explanation: 'La perpendicular tiene pendiente opuesta recíproca: −1/m',
        expression: 'm_2 = -\\frac{1}{2}',
        conceptRef: 'pendientes de producto −1',
      },
      {
        explanation: 'Verificamos: el producto de las pendientes es −1',
        expression: '2 \\cdot \\left(-\\tfrac{1}{2}\\right) = -1 \\checkmark',
      },
    ],
    conclusion: 'La pendiente perpendicular es −1/2',
  },

  // ── la-circunferencia ────────────────────────────────────────────────────────
  {
    id: 'la-circunferencia-ex1',
    topicId: 'la-circunferencia',
    problem: 'Escribí la ecuación de la circunferencia con centro (3, −2) y radio 5',
    katexExpression: 'C(3,-2), \\quad r = 5',
    steps: [
      {
        explanation: 'Usamos la ecuación canónica (x−h)² + (y−k)² = r² con h=3, k=−2',
        expression: '(x - 3)^2 + (y - (-2))^2 = 5^2',
        conceptRef: 'Ecuación canónica',
      },
      {
        explanation: 'Simplificamos los signos y elevamos el radio',
        expression: '(x - 3)^2 + (y + 2)^2 = 25',
      },
    ],
    conclusion: '(x − 3)² + (y + 2)² = 25',
  },
  {
    id: 'la-circunferencia-ex2',
    topicId: 'la-circunferencia',
    problem: 'Hallá el centro y radio de (x + 1)² + (y − 4)² = 9',
    katexExpression: '(x + 1)^2 + (y - 4)^2 = 9',
    steps: [
      {
        explanation: 'El centro tiene signos OPUESTOS a los de los paréntesis',
        expression: 'h = -1, \\quad k = 4 \\implies C(-1, 4)',
        conceptRef: 'Ecuación canónica',
      },
      {
        explanation: 'El radio es la raíz del número de la derecha (que es r²)',
        expression: 'r = \\sqrt{9} = 3',
        conceptRef: 'La ecuación es la fórmula de distancia',
      },
    ],
    conclusion: 'Centro (−1, 4) y radio 3',
  },

  // ── la-parabola ──────────────────────────────────────────────────────────────
  {
    id: 'la-parabola-ex1',
    topicId: 'la-parabola',
    problem: 'Para la parábola x² = 8y, hallá el parámetro p y el foco',
    katexExpression: 'x^2 = 8y',
    steps: [
      {
        explanation: 'Comparamos con la forma x² = 4py',
        expression: '4p = 8 \\implies p = 2',
        conceptRef: 'El parámetro p',
      },
      {
        explanation: 'El foco está a distancia p del vértice (origen) sobre el eje. Como abre hacia arriba, el foco es (0, p)',
        expression: 'F = (0, 2)',
        conceptRef: 'Definición',
      },
    ],
    conclusion: 'p = 2 y el foco es (0, 2)',
  },
  {
    id: 'la-parabola-ex2',
    topicId: 'la-parabola',
    problem: 'Hallá el vértice de la parábola y = x² − 6x + 5 (enfoque de función cuadrática)',
    katexExpression: 'y = x^2 - 6x + 5',
    steps: [
      {
        explanation: 'El vértice de la parábola está en x = −b/(2a), con a=1, b=−6',
        expression: 'x_v = \\frac{-(-6)}{2(1)} = 3',
        conceptRef: 'Se conecta con y = ax² + bx + c',
      },
      {
        explanation: 'Sustituimos x = 3 para hallar la y del vértice',
        expression: 'y_v = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4',
      },
    ],
    conclusion: 'El vértice de la parábola es (3, −4)',
  },
];
