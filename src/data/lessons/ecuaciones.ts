// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const ECUACIONES_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'ecuaciones-primer-grado',
    summary:
      'Una ecuación de primer grado (lineal) contiene la incógnita elevada solo a la primera potencia. Resolverla consiste en aislar la variable aplicando las mismas operaciones a ambos lados de la igualdad.',
    keyPoints: [
      'Principio de equivalencia: lo que se hace a un lado se hace al otro',
      'Transponer términos: pasar al otro lado cambiando el signo',
      'Forma estándar: ax + b = c → x = (c − b) / a',
      'Verificar: sustituir la solución en la ecuación original',
      'Si a = 0: la ecuación es imposible (0 = c ≠ 0) o indeterminada (0 = 0)',
    ],
    formula: 'ax + b = c \\implies x = \\frac{c - b}{a}',
    extendedExplanation:
      'Una ecuación es una balanza: lo que hay a la izquierda del signo "=" pesa lo mismo que lo que hay a la derecha. El principio de equivalencia dice que si agregás o quitás algo de un lado, debés hacer exactamente lo mismo del otro para mantener el equilibrio.\n\nResolver una ecuación es "despejar" la incógnita: moverla sola de un lado. Para lograrlo, se aplican operaciones inversas en orden inverso al que fueron aplicadas a la variable. Si la ecuación dice "x fue multiplicada por 3 y luego se sumó 5", para despejar hay que restar 5 primero y luego dividir por 3.\n\nLa verificación es un paso que muchos estudiantes omiten pero es fundamental: sustituir la solución encontrada en la ecuación original y comprobar que ambos lados dan el mismo resultado. Si no coinciden, hay un error en algún paso.',
    commonErrors: [
      'Al transponer, no cambiar el signo: 3x + 5 = 11 → 3x = 11 + 5 (correcto es restar 5: 3x = 6).',
      'Dividir solo el primer término y no toda la ecuación: 3x = 12 → x = 4, no x = 12/3 solo para parte.',
      'Olvidar la verificación, lo que impide detectar errores de cálculo.',
    ],
    intuition:
      'Una ecuación es una balanza en equilibrio perfecto. El signo "=" es el fiel de la balanza. La regla sagrada es una sola: cualquier cosa que le hagas a un lado, se la hacés IDÉNTICA al otro, y el equilibrio se conserva. "Transponer con el signo cambiado" no es un truco de magia — es el atajo de sumar el opuesto a ambos lados; el término no "salta y cambia de humor", simplemente lo estás cancelando de un lado sumándolo del otro.\n\nEl maestro despeja pensando en operaciones inversas EN ORDEN INVERSO, igual que se desenvuelve un regalo: lo último que se envolvió es lo primero que se saca. Si a x la multiplicaron por 3 y después le sumaron 5, para liberarla primero restás 5 (deshacés lo último) y después dividís por 3 (deshacés lo primero).',
    strategy: [
      'Si hay denominadores, eliminalos multiplicando toda la ecuación por el MCM de los denominadores.',
      'Reuní todos los términos con la incógnita de un lado y los números del otro (transponiendo con signo cambiado).',
      'Simplificá cada lado hasta llegar a la forma ax = b.',
      'Dividí AMBOS lados por a. Luego verificá sustituyendo en la ecuación ORIGINAL.',
    ],
    connections: [
      'Transponer términos ES aplicar la suma algebraica (sumar el opuesto) a ambos lados.',
      'Es el esqueleto de TODO: problemas de primer grado, sistemas y ecuaciones de segundo grado terminan reduciéndose a este despeje.',
      'El caso a=0 (imposible o indeterminado) anticipa la clasificación de sistemas compatibles/incompatibles.',
    ],
    masteryCheck: [
      '¿Por qué "pasar sumando al otro lado con signo cambiado" es en realidad restar a ambos lados?',
      'Si a x la multiplicaron por 3 y le sumaron 5, ¿en qué orden deshacés las operaciones y por qué?',
      '¿Qué significa geométricamente que una ecuación no tenga solución (0 = número ≠ 0)?',
    ],
  },
  {
    topicId: 'problemas-primer-grado',
    summary:
      'Los problemas de primer grado requieren traducir el enunciado en palabras a una ecuación algebraica, resolverla y verificar que la solución tiene sentido en el contexto del problema.',
    keyPoints: [
      'Leer el problema completo antes de plantear nada',
      'Definir la incógnita: "sea x el número / la edad / la cantidad…"',
      'Traducir las condiciones del enunciado a expresiones algebraicas',
      'Formar la ecuación con la condición principal',
      'Verificar que la solución satisface todas las condiciones del enunciado',
    ],
    formula: 'x + (x + 5) = 23 \\implies x = 9',
    extendedExplanation:
      'Resolver problemas algebraicos es un proceso de traducción: el lenguaje natural del enunciado debe convertirse al lenguaje matemático de las ecuaciones. Ciertas palabras son señales: "suma" indica +, "el doble" indica × 2, "la diferencia" indica −, "es" o "equivale a" indica =.\n\nEl paso más importante y que más confunde es definir claramente la incógnita antes de empezar a escribir cualquier ecuación. Una definición pobre ("sea x algo del problema") lleva inevitablemente a errores. La definición debe ser precisa: "sea x la edad actual de Juan en años".\n\nUna vez resuelta la ecuación, la verificación en los problemas tiene dos niveles: (1) que la solución satisface la ecuación matemática, y (2) que la solución tiene sentido en el contexto real del problema (por ejemplo, una edad no puede ser negativa, una cantidad de personas debe ser un entero positivo).',
    commonErrors: [
      'No definir la incógnita con precisión antes de plantear la ecuación.',
      'Confundir "el doble de x más 3" (2x + 3) con "el doble de x, más 3" como x(2 + 3).',
      'Dar la solución de la ecuación sin verificar que tenga sentido en el contexto del problema.',
    ],
    intuition:
      'Resolver problemas es TRADUCIR de un idioma (el español del enunciado) a otro (el álgebra). Y como en toda traducción, el 80% del trabajo es entender bien la frase original antes de escribir nada. El paso que hace o rompe todo es definir la incógnita con precisión quirúrgica: no "sea x algo", sino "sea x la edad actual de Juan en años". Una incógnita mal definida es una traducción condenada al error.\n\nEl maestro entrena el oído para las palabras-señal: "suma/más" → +, "diferencia/menos" → −, "el doble/triple" → ×2, ×3, "es/equivale/resulta" → =. Y nunca entrega la respuesta sin el doble control: que satisfaga la ecuación Y que tenga sentido en la realidad (una edad no es negativa, las personas se cuentan con enteros).',
    strategy: [
      'Leé el problema COMPLETO al menos dos veces antes de escribir un solo símbolo.',
      'Definí la incógnita con precisión total: qué representa x, en qué unidad.',
      'Traducí cada condición del enunciado a una expresión, usando las palabras-señal.',
      'Armá la ecuación con la condición principal, resolvela, y verificá en el CONTEXTO real, no solo en la ecuación.',
    ],
    connections: [
      'Es la aplicación directa de ecuaciones de primer grado: primero traducís, después despejás con lo ya aprendido.',
      'La habilidad de traducir enunciado → ecuación escala a problemas de sistemas (dos incógnitas, dos condiciones).',
      'La verificación "en contexto" reaparece en toda la matemática aplicada: física, economía, geometría.',
    ],
    masteryCheck: [
      '¿Por qué definir mal la incógnita arruina todo el problema aunque el álgebra esté perfecta?',
      '¿Podés distinguir en palabras "el doble de (x más 3)" de "el doble de x, más 3"?',
      'Si una ecuación te da x = −4 personas, ¿qué significa eso y qué deberías revisar?',
    ],
  },
  {
    topicId: 'sistemas-ecuaciones',
    summary:
      'Un sistema de ecuaciones de primer grado con dos incógnitas se resuelve encontrando el par (x, y) que satisface ambas ecuaciones simultáneamente. Los métodos principales son sustitución y eliminación (Gauss).',
    keyPoints: [
      'Sustitución: despejar una variable en una ecuación y sustituir en la otra',
      'Eliminación: multiplicar ecuaciones para que un coeficiente se cancele al sumar/restar',
      'Sistema compatible determinado: una única solución',
      'Sistema incompatible: sin solución (ecuaciones paralelas)',
      'Sistema indeterminado: infinitas soluciones (ecuaciones proporcionales)',
    ],
    formula: '\\begin{cases} ax + by = c \\\\ dx + ey = f \\end{cases}',
    extendedExplanation:
      'Cuando tenemos dos incógnitas, una sola ecuación no basta para determinar sus valores — hay infinitas combinaciones (x, y) que satisfacen 2x + y = 8. Necesitamos una segunda condición independiente. El sistema de dos ecuaciones con dos incógnitas describe geométricamente la intersección de dos rectas en el plano.\n\nEl método de sustitución es ideal cuando uno de los coeficientes es 1 o −1, ya que permite despejar una variable limpiamente. El método de eliminación (o reducción) es preferible cuando los coeficientes son iguales o tienen relación fácil, porque se evita trabajar con fracciones.\n\nLos tres tipos de sistemas corresponden a tres posiciones relativas de las rectas: intersección en un punto (solución única), rectas paralelas (sin solución), rectas coincidentes (infinitas soluciones). Reconocer el tipo antes de resolver evita búsquedas interminables de una solución que no existe.',
    commonErrors: [
      'En sustitución, sustituir la expresión de x en la misma ecuación de donde se despejó.',
      'En eliminación, sumar cuando se debería restar o viceversa, según los signos de los coeficientes.',
      'No verificar la solución en AMBAS ecuaciones del sistema.',
    ],
    intuition:
      'Cada ecuación lineal con dos incógnitas es una RECTA en el plano. Resolver un sistema es preguntar: ¿dónde se cruzan estas rectas? Esa visión geométrica ilumina todo. Una sola ecuación (una sola recta) tiene infinitos puntos, por eso una incógnita queda libre; necesitás una segunda recta para fijar un punto único de cruce. Los tres tipos de sistema no son casos raros a memorizar: son simplemente las tres formas en que dos rectas pueden convivir — se cruzan (una solución), son paralelas (ninguna), o son la misma recta (infinitas).\n\nEl maestro elige el método según la forma del sistema, no por costumbre: sustitución cuando un coeficiente es 1 o −1 (despeje limpio, sin fracciones); eliminación cuando los coeficientes se prestan a cancelarse sumando o restando.',
    strategy: [
      'Antes de calcular, mirá los coeficientes: ¿hay un 1 o −1? → sustitución. ¿Hay coeficientes opuestos o fáciles de igualar? → eliminación.',
      'Sustitución: despejá una variable en una ecuación y metela en la OTRA (nunca en la misma).',
      'Eliminación: acomodá coeficientes (multiplicando) para que una variable se cancele al sumar o restar.',
      'Hallá una variable, sustituí para la otra, y verificá el par (x, y) en AMBAS ecuaciones.',
    ],
    connections: [
      'Cada ecuación es una recta: esto conecta directamente con funciones lineales y geometría analítica.',
      'Resolver el sistema reduce el problema a ecuaciones de primer grado de una incógnita, ya dominadas.',
      'La clasificación (determinado/incompatible/indeterminado) equivale a rectas secantes/paralelas/coincidentes.',
    ],
    masteryCheck: [
      '¿Por qué una sola ecuación con dos incógnitas tiene infinitas soluciones pero dos ecuaciones fijan una?',
      '¿Podés decidir, mirando los coeficientes, si conviene sustitución o eliminación, y justificarlo?',
      '¿Qué configuración de rectas corresponde a un sistema sin solución, y cómo lo detectás en los cálculos?',
    ],
  },
  {
    topicId: 'problemas-sistemas',
    summary:
      'Los problemas que generan sistemas de ecuaciones tienen dos cantidades desconocidas y dos condiciones independientes. Cada condición se traduce en una ecuación; luego se resuelve el sistema.',
    keyPoints: [
      'Identificar las DOS incógnitas y nombrarlas (x e y)',
      'Extraer DOS condiciones del enunciado (una por ecuación)',
      'Verificar que ambas ecuaciones son independientes',
      'Elegir el método más conveniente (sustitución o eliminación)',
      'Interpretar la solución en el contexto del problema',
    ],
    formula: 'x + y = 100 \\text{ y } 2x + 3y = 250',
    extendedExplanation:
      'Los problemas de sistemas aparecen cuando la situación tiene dos "reglas" que se cumplen simultáneamente. Por ejemplo: la suma de dos números es 50 Y su diferencia es 14. Cada "y" en el enunciado que introduce una condición nueva suele representar una ecuación separada.\n\nLa clave para no perderse es siempre nombrar explícitamente AMBAS incógnitas antes de escribir cualquier ecuación. Si el problema habla de "lápices y gomas", definir claramente: "sea x el precio de un lápiz e y el precio de una goma". Sin esta definición clara, es muy fácil mezclar las incógnitas.\n\nLa interpretación final de la solución es tan importante como el cálculo. Si la solución da x = −3 personas, algo está mal: o en el planteo o en el cálculo, porque la cantidad de personas no puede ser negativa. La solución matemáticamente correcta siempre debe tener sentido en el mundo real del problema.',
    commonErrors: [
      'Plantear dos ecuaciones que son equivalentes (proporcionales) en lugar de independientes.',
      'Confundir qué representa cada variable al interpretar el resultado final.',
      'No verificar el resultado en las condiciones ORIGINALES del enunciado, solo en las ecuaciones.',
    ],
    intuition:
      'Un problema pide un sistema cuando hay DOS cosas desconocidas y DOS reglas que se cumplen a la vez. La señal es casi siempre un "y" que une dos condiciones: "la suma es 50 Y la diferencia es 14". Cada condición independiente es una ecuación. El error mortal es plantear dos ecuaciones que en el fondo dicen lo mismo (proporcionales): entonces tenés una sola regla disfrazada de dos, y el sistema no se puede resolver.\n\nEl maestro bautiza AMBAS incógnitas con precisión antes de escribir nada ("x = precio del lápiz, y = precio de la goma") y al final vuelve al enunciado para interpretar: no entrega "x=3" sino "cada lápiz cuesta $3". La solución matemática sin interpretación es una respuesta a medias.',
    strategy: [
      'Identificá las DOS cantidades desconocidas y nombralas con claridad (x e y, con su significado y unidad).',
      'Extraé DOS condiciones independientes del enunciado — una por ecuación; cuidado con las que se repiten.',
      'Elegí el método (sustitución o eliminación) según la forma de las ecuaciones.',
      'Resolvé, verificá en las condiciones ORIGINALES del texto, e interpretá cada variable en el contexto.',
    ],
    connections: [
      'Combina traducir enunciados (problemas de primer grado) con resolver sistemas de dos incógnitas.',
      'La verificación en el enunciado original, no solo en las ecuaciones, es la misma disciplina de todos los problemas aplicados.',
      'Detectar ecuaciones proporcionales conecta con la idea de sistemas indeterminados (rectas coincidentes).',
    ],
    masteryCheck: [
      '¿Cómo reconocés que un problema necesita DOS ecuaciones y no una sola?',
      '¿Por qué dos condiciones proporcionales no alcanzan para resolver, aunque parezcan dos ecuaciones?',
      'Después de hallar x e y, ¿qué dos verificaciones distintas hacés antes de dar la respuesta?',
    ],
  },
];

export const ECUACIONES_WORKED_EXAMPLES: WorkedExample[] = [
  // ── ecuaciones-primer-grado ──────────────────────────────────────────────────
  {
    id: 'ecuaciones-primer-grado-ex1',
    topicId: 'ecuaciones-primer-grado',
    problem: 'Resolvé: 3x − 7 = 2x + 5',
    katexExpression: '3x - 7 = 2x + 5',
    steps: [
      {
        explanation: 'Pasamos todos los términos con x al lado izquierdo',
        expression: '3x - 2x = 5 + 7',
        conceptRef: 'Transponer términos',
      },
      {
        explanation: 'Simplificamos ambos lados',
        expression: 'x = 12',
        conceptRef: 'Forma estándar',
      },
      {
        explanation: 'Verificamos: 3(12) − 7 = 36 − 7 = 29; 2(12) + 5 = 24 + 5 = 29 ✓',
        expression: '3(12)-7 = 2(12)+5 = 29 \\checkmark',
        conceptRef: 'Verificar',
      },
    ],
    conclusion: 'x = 12',
  },
  {
    id: 'ecuaciones-primer-grado-ex2',
    topicId: 'ecuaciones-primer-grado',
    problem: 'Resolvé: \\frac{x}{2} + 3 = \\frac{2x}{3} - 1',
    katexExpression: '\\frac{x}{2} + 3 = \\frac{2x}{3} - 1',
    steps: [
      {
        explanation: 'Multiplicamos todo por el MCM de 2 y 3 (que es 6) para eliminar denominadores',
        expression: '6 \\cdot \\frac{x}{2} + 6 \\cdot 3 = 6 \\cdot \\frac{2x}{3} - 6 \\cdot 1',
        conceptRef: 'Principio de equivalencia',
      },
      {
        explanation: 'Simplificamos',
        expression: '3x + 18 = 4x - 6',
      },
      {
        explanation: 'Despejamos x',
        expression: '18 + 6 = 4x - 3x \\implies x = 24',
        conceptRef: 'Transponer términos',
      },
    ],
    conclusion: 'x = 24',
  },

  // ── problemas-primer-grado ───────────────────────────────────────────────────
  {
    id: 'problemas-primer-grado-ex1',
    topicId: 'problemas-primer-grado',
    problem: 'La suma de dos números consecutivos es 37. ¿Cuáles son esos números?',
    steps: [
      {
        explanation: 'Definimos la incógnita: sea x el primer número; el siguiente consecutivo es x + 1',
        expression: 'x \\text{ y } x+1',
        conceptRef: 'Definir la incógnita',
      },
      {
        explanation: 'Planteamos la ecuación según la condición del enunciado',
        expression: 'x + (x + 1) = 37',
        conceptRef: 'Traducir las condiciones',
      },
      {
        explanation: 'Resolvemos: 2x + 1 = 37 → 2x = 36 → x = 18',
        expression: '2x = 36 \\implies x = 18',
      },
      {
        explanation: 'Los números son 18 y 19. Verificamos: 18 + 19 = 37 ✓',
        expression: '18 + 19 = 37 \\checkmark',
        conceptRef: 'Verificar que la solución satisface',
      },
    ],
    conclusion: 'Los números consecutivos son 18 y 19',
  },
  {
    id: 'problemas-primer-grado-ex2',
    topicId: 'problemas-primer-grado',
    problem: 'Un artículo cuesta $120 con un descuento del 25%. ¿Cuál era el precio original?',
    steps: [
      {
        explanation: 'Definimos: sea x el precio original. El precio con descuento es x menos el 25% de x',
        expression: 'x - 0.25x = 120',
        conceptRef: 'Definir la incógnita',
      },
      {
        explanation: 'Simplificamos el lado izquierdo',
        expression: '0.75x = 120',
      },
      {
        explanation: 'Despejamos x',
        expression: 'x = \\frac{120}{0.75} = 160',
        conceptRef: 'Forma estándar',
      },
    ],
    conclusion: 'El precio original era $160',
  },

  // ── sistemas-ecuaciones ──────────────────────────────────────────────────────
  {
    id: 'sistemas-ecuaciones-ex1',
    topicId: 'sistemas-ecuaciones',
    problem: 'Resolvé por sustitución: 2x + y = 8 y x − y = 1',
    katexExpression: '\\begin{cases} 2x + y = 8 \\\\ x - y = 1 \\end{cases}',
    steps: [
      {
        explanation: 'De la segunda ecuación despejamos x: x = y + 1',
        expression: 'x = y + 1',
        conceptRef: 'Sustitución',
      },
      {
        explanation: 'Sustituimos en la primera ecuación',
        expression: '2(y+1) + y = 8 \\implies 2y + 2 + y = 8 \\implies 3y = 6',
      },
      {
        explanation: 'Obtenemos y',
        expression: 'y = 2',
      },
      {
        explanation: 'Sustituimos y = 2 para hallar x',
        expression: 'x = 2 + 1 = 3',
        conceptRef: 'Sistema compatible determinado',
      },
    ],
    conclusion: 'Solución: x = 3, y = 2',
  },
  {
    id: 'sistemas-ecuaciones-ex2',
    topicId: 'sistemas-ecuaciones',
    problem: 'Resolvé por eliminación: 3x + 2y = 12 y 5x − 2y = 4',
    katexExpression: '\\begin{cases} 3x + 2y = 12 \\\\ 5x - 2y = 4 \\end{cases}',
    steps: [
      {
        explanation: 'Notamos que los coeficientes de y son opuestos (+2y y −2y), sumamos las ecuaciones',
        expression: '(3x + 2y) + (5x - 2y) = 12 + 4',
        conceptRef: 'Eliminación',
      },
      {
        explanation: 'Simplificamos: los términos con y se cancelan',
        expression: '8x = 16 \\implies x = 2',
      },
      {
        explanation: 'Sustituimos x = 2 en la primera ecuación',
        expression: '3(2) + 2y = 12 \\implies 6 + 2y = 12 \\implies y = 3',
        conceptRef: 'Sistema compatible determinado',
      },
    ],
    conclusion: 'Solución: x = 2, y = 3',
  },

  // ── problemas-sistemas ───────────────────────────────────────────────────────
  {
    id: 'problemas-sistemas-ex1',
    topicId: 'problemas-sistemas',
    problem: 'La suma de dos números es 50 y su diferencia es 14. ¿Cuáles son?',
    steps: [
      {
        explanation: 'Nombramos las incógnitas: x = número mayor, y = número menor',
        expression: 'x > y',
        conceptRef: 'Identificar las DOS incógnitas',
      },
      {
        explanation: 'Planteamos las dos ecuaciones según las condiciones',
        expression: '\\begin{cases} x + y = 50 \\\\ x - y = 14 \\end{cases}',
        conceptRef: 'Extraer DOS condiciones',
      },
      {
        explanation: 'Sumamos las ecuaciones para eliminar y',
        expression: '2x = 64 \\implies x = 32',
        conceptRef: 'Eliminación',
      },
      {
        explanation: 'Sustituimos x = 32 en la primera ecuación',
        expression: '32 + y = 50 \\implies y = 18',
      },
    ],
    conclusion: 'Los dos números son 32 y 18',
  },
  {
    id: 'problemas-sistemas-ex2',
    topicId: 'problemas-sistemas',
    problem: 'Se compraron 3 lápices y 2 gomas por $18, y 5 lápices y 1 goma por $16. ¿Cuánto cuesta cada uno?',
    steps: [
      {
        explanation: 'Definimos: x = precio de un lápiz, y = precio de una goma',
        expression: 'x = \\text{lápiz}, \\quad y = \\text{goma}',
        conceptRef: 'Identificar las DOS incógnitas',
      },
      {
        explanation: 'Primera condición: 3 lápices + 2 gomas = $18. Segunda condición: 5 lápices + 1 goma = $16',
        expression: '\\begin{cases} 3x + 2y = 18 \\\\ 5x + y = 16 \\end{cases}',
        conceptRef: 'Extraer DOS condiciones',
      },
      {
        explanation: 'Multiplicamos la segunda ecuación por 2 para igualar el coeficiente de y',
        expression: '\\begin{cases} 3x + 2y = 18 \\\\ 10x + 2y = 32 \\end{cases}',
        conceptRef: 'Eliminación',
      },
      {
        explanation: 'Restamos la primera de la segunda: 7x = 14 → x = 2; luego 5(2) + y = 16 → y = 6',
        expression: '7x = 14 \\implies x = 2, \\quad y = 6',
        conceptRef: 'Interpretar la solución',
      },
    ],
    conclusion: 'Cada lápiz cuesta $2 y cada goma $6',
  },
];
