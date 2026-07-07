// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const ALGEBRA_AVANZADA_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'ecuaciones-segundo-grado',
    summary:
      'Una ecuación de segundo grado (cuadrática) tiene la forma ax² + bx + c = 0, con a ≠ 0. Se resuelve por factorización, completando cuadrados o con la fórmula general. El discriminante indica cuántas soluciones reales tiene.',
    keyPoints: [
      'Forma general: ax² + bx + c = 0, con a ≠ 0',
      'Fórmula general: x = (−b ± √(b²−4ac)) / (2a)',
      'Discriminante Δ = b²−4ac: Δ>0 dos soluciones, Δ=0 una, Δ<0 ninguna real',
      'Por factorización: si el producto es cero, algún factor es cero',
      'Suma de raíces = −b/a; producto de raíces = c/a (relaciones de Vieta)',
    ],
    formula: 'x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}',
    extendedExplanation:
      'La ecuación de segundo grado es un salto cualitativo respecto de la lineal: mientras la lineal tiene una única solución, la cuadrática puede tener dos, una o ninguna solución real. Esto se debe a que su gráfica es una parábola, que puede cortar el eje x en dos puntos, tocarlo en uno o no tocarlo nunca.\n\nHay tres caminos para resolverla. El más rápido, cuando el trinomio factoriza fácil, es la factorización: llevamos la ecuación a la forma (x−r₁)(x−r₂)=0 y aplicamos que un producto es cero solo si algún factor lo es. El segundo, completar cuadrados, transforma la ecuación en un cuadrado perfecto igualado a un número. El tercero, la fórmula general, es el método universal: funciona SIEMPRE, factorice o no. Vale la pena memorizarla porque es la llave maestra.\n\nDentro de la fórmula vive el discriminante Δ = b²−4ac, que es lo que está bajo la raíz. Es un semáforo antes de calcular: si Δ>0, la raíz es un número real y hay DOS soluciones; si Δ=0, la raíz es cero y ambas soluciones coinciden en UNA; si Δ<0, la raíz de un negativo no existe en los reales y NO hay solución real. Mirar el discriminante primero evita cálculos inútiles.',
    commonErrors: [
      'Olvidar el ± en la fórmula: hay dos soluciones, una con + y otra con −.',
      'Confundir el signo de −b: si b es negativo, −b es positivo.',
      'Aplicar la fórmula sin igualar antes a cero: la ecuación debe estar en forma ax²+bx+c=0.',
    ],
    intuition:
      'La idea que hace poderosa a la cuadrática es la propiedad del producto nulo: si A·B = 0, entonces A = 0 O B = 0. Por eso factorizar es tan valioso —convierte una ecuación difícil en dos ecuaciones triviales—. Todo el esfuerzo que invertiste aprendiendo a factorizar se cobra acá: resolver x²−5x+6=0 es solo reconocer (x−2)(x−3)=0 y leer las raíces.\n\nEl golpe maestro es el discriminante como oráculo. Antes de gastar un segundo calculando, el maestro mira b²−4ac y ya sabe el destino de la ecuación: dos caminos, uno solo, o ninguno real. Entender que ese numerito bajo la raíz decide TODO —porque una raíz de negativo no existe en los reales— es entender la estructura profunda de las cuadráticas, no solo aplicar una receta.',
    strategy: [
      'Llevá la ecuación a la forma ax²+bx+c=0 (todo de un lado, cero del otro).',
      'Calculá el discriminante Δ=b²−4ac para saber cuántas soluciones esperar.',
      'Si factoriza fácil, usá factorización + producto nulo; si no, aplicá la fórmula general.',
      'No olvides el ±: obtené AMBAS soluciones y, si conviene, verificá con Vieta (suma −b/a, producto c/a).',
    ],
    connections: [
      'Sus raíces son los cortes con el eje x de la función cuadrática (parábola).',
      'La factorización + producto nulo viene directo del tema de factorización.',
      'Completar cuadrados usa el producto notable (x+h)² de productos notables.',
    ],
    masteryCheck: [
      '¿Qué te dice el discriminante ANTES de resolver, y por qué Δ<0 no da solución real?',
      '¿Por qué la propiedad "A·B=0 ⟹ A=0 o B=0" hace tan útil la factorización?',
      '¿Podés recuperar la suma y el producto de las raíces sin calcularlas (Vieta)?',
    ],
  },
  {
    topicId: 'ecuaciones-irracionales',
    summary:
      'Una ecuación irracional (o con radicales) tiene la incógnita dentro de una raíz. Se resuelve aislando el radical y elevando ambos lados a la potencia del índice. Es OBLIGATORIO verificar, porque elevar puede introducir soluciones falsas.',
    keyPoints: [
      'Aislar el radical en un lado antes de elevar',
      'Elevar ambos lados a la potencia del índice para eliminar la raíz',
      'Elevar puede generar soluciones extrañas (falsas): verificar SIEMPRE',
      'Si hay dos radicales, aislar uno, elevar, y repetir con el otro',
      'Descartar soluciones que no satisfacen la ecuación original',
    ],
    formula: '\\sqrt{f(x)} = g(x) \\implies f(x) = [g(x)]^2 \\;(\\text{verificar})',
    extendedExplanation:
      'Una ecuación irracional esconde la incógnita bajo una raíz, y para liberarla hay que hacer la operación inversa: elevar a la potencia del índice. Si la raíz es cuadrada, elevamos al cuadrado; si es cúbica, al cubo. Pero antes de elevar hay un paso crítico: AISLAR el radical, dejarlo solo de un lado. Si elevás con otros términos sumándose al radical, la raíz no desaparece limpia y todo se complica.\n\nLo que hace especiales a estas ecuaciones —y peligrosas— es que elevar al cuadrado NO es una operación reversible sin costo. Cuando elevás ambos lados, podés crear soluciones que satisfacen la ecuación elevada pero NO la original. Por ejemplo, √x = −3 no tiene solución (una raíz no da negativo), pero al elevar obtenés x = 9, que es FALSA. Estas soluciones fantasma se llaman extrañas.\n\nPor eso la verificación no es opcional acá: es parte del método. Toda solución que encontrás debe volver a probarse en la ecuación ORIGINAL, con su raíz intacta. Las que no la satisfacen se descartan sin piedad. El maestro trata la verificación no como un lujo de prolijidad, sino como el filtro que separa las soluciones reales de las impostoras que el propio método generó.',
    commonErrors: [
      'Elevar al cuadrado sin aislar primero el radical.',
      'Olvidar verificar y aceptar soluciones extrañas (falsas) como válidas.',
      'Creer que (√x + 1)² = x + 1: al elevar un binomio con raíz hay término cruzado.',
    ],
    intuition:
      'La clave conceptual de este tema es entender que elevar al cuadrado es una calle de sentido único que a veces te devuelve de más. Al elevar, "olvidás el signo": tanto 3 como −3 al cuadrado dan 9, así que la ecuación elevada no distingue casos que la original sí distinguía. Esas soluciones extra son inevitables del método, no errores tuyos —pero SÍ es tu error si no las filtrás—.\n\nEl maestro incorpora la verificación como el último eslabón obligatorio del método, no como un chequeo optativo. Sabe que resolver una irracional son DOS trabajos: encontrar candidatos (elevando) y descartar impostores (verificando en la original). Sin el segundo trabajo, la respuesta está a medias y puede estar mal.',
    strategy: [
      'Aislá el radical: dejalo solo de un lado de la igualdad.',
      'Elevá ambos lados a la potencia del índice para eliminar la raíz.',
      'Resolvé la ecuación resultante (puede ser lineal o cuadrática).',
      'VERIFICÁ cada candidato en la ecuación ORIGINAL y descartá las soluciones extrañas.',
    ],
    connections: [
      'Elevar al cuadrado es la inversa de la radicación, tema ya visto.',
      'Al elevar suele aparecer una ecuación de segundo grado que se resuelve con lo aprendido.',
      'La aparición de soluciones extrañas se relaciona con el dominio de una función con raíz.',
    ],
    masteryCheck: [
      '¿Por qué es OBLIGATORIO verificar en las ecuaciones irracionales y no en las lineales?',
      '¿Cómo puede √x = −3 dar la "solución" x=9 que es falsa? ¿Qué pasó al elevar?',
      '¿Por qué hay que aislar el radical antes de elevar?',
    ],
  },
  {
    topicId: 'inecuaciones',
    summary:
      'Una inecuación compara dos expresiones con <, >, ≤ o ≥. Su solución es un CONJUNTO de valores (un intervalo), no un número. La regla clave: al multiplicar o dividir por un negativo, se INVIERTE el sentido de la desigualdad.',
    keyPoints: [
      'La solución es un intervalo o conjunto, no un valor único',
      'Se opera como una ecuación EXCEPTO una regla especial',
      'Regla de oro: multiplicar o dividir por un NEGATIVO invierte el signo (< pasa a >)',
      'Se representa en la recta numérica y con notación de intervalos',
      'Inecuaciones cuadráticas: hallar raíces y estudiar el signo por regiones',
    ],
    formula: 'a < b \\;\\land\\; c < 0 \\implies ac > bc',
    extendedExplanation:
      'Una inecuación no busca un valor exacto sino TODOS los valores que cumplen una condición. La solución de x > 3 no es un número: es el conjunto infinito de todos los reales mayores que 3. Por eso las respuestas se expresan como intervalos y se dibujan en la recta numérica, sombreando la región que satisface la desigualdad.\n\nLa buena noticia es que las inecuaciones se resuelven casi igual que las ecuaciones: transponés términos, simplificás, despejás. La mala noticia —y el error número uno del tema— es que hay UNA regla que cambia todo: cuando multiplicás o dividís ambos lados por un número NEGATIVO, el sentido de la desigualdad se invierte. Si tenés −2x < 6 y dividís por −2, no queda x < −3, sino x > −3. ¿Por qué? Porque multiplicar por un negativo "da vuelta" el orden de la recta numérica: lo que era menor pasa a ser mayor. Un ejemplo lo deja claro: 2 < 5 es verdad, pero al multiplicar por −1 queda −2 y −5, y −2 > −5.\n\nLas inecuaciones cuadráticas exigen una estrategia distinta: no se despeja directamente. Primero se hallan las raíces (donde la expresión vale cero), que dividen la recta en regiones, y luego se estudia el signo de la expresión en cada región. La solución son las regiones donde se cumple la desigualdad. Es pensar la inecuación en términos de dónde la parábola está por encima o por debajo del eje.',
    commonErrors: [
      'NO invertir el signo al multiplicar o dividir por un negativo (el error más común).',
      'Dar la solución como un número en vez de un intervalo o conjunto.',
      'En inecuaciones cuadráticas, resolver como ecuación sin estudiar el signo por regiones.',
    ],
    intuition:
      'La inecuación cambia la pregunta: en vez de "¿qué valor cumple?", pregunta "¿QUÉ VALORES cumplen?". Ese salto de un punto a un conjunto es conceptualmente grande y muchos lo pasan por alto. El maestro piensa siempre en la recta numérica: la solución es una región sombreada, no una marca.\n\nLa regla de invertir el signo al multiplicar por negativos no es un capricho a memorizar: es una consecuencia visual de que multiplicar por −1 refleja la recta numérica como en un espejo, y el reflejo invierte el orden. Quien entiende POR QUÉ (2<5 pero −2>−5) nunca olvida la regla, porque puede reconstruirla en un segundo con un ejemplo mental.',
    strategy: [
      'Operá como en una ecuación: transponé y simplificá para aislar la incógnita.',
      'ALERTA: si multiplicás o dividís por un negativo, invertí el sentido de la desigualdad.',
      'Expresá la solución como intervalo y dibujala en la recta numérica.',
      'Si es cuadrática, hallá las raíces, dividí la recta en regiones y estudiá el signo en cada una.',
    ],
    connections: [
      'Se resuelve con las mismas técnicas de despeje de las ecuaciones de primer grado.',
      'Las inecuaciones cuadráticas usan las raíces de una ecuación de segundo grado.',
      'La representación por regiones se apoya en el signo de la función cuadrática (parábola).',
    ],
    masteryCheck: [
      '¿Por qué al multiplicar por un negativo se invierte la desigualdad? ¿Podés justificarlo con un ejemplo?',
      '¿Por qué la solución de una inecuación es un conjunto y no un número?',
      '¿Cómo resolvés una inecuación cuadrática usando las raíces y el signo por regiones?',
    ],
  },
  {
    topicId: 'logaritmos',
    summary:
      'El logaritmo es la operación inversa de la potenciación: log_b(x) responde "¿a qué exponente hay que elevar la base b para obtener x?". Sus propiedades convierten productos en sumas y potencias en productos.',
    keyPoints: [
      'Definición: log_b(x) = y ⟺ bʸ = x (b>0, b≠1, x>0)',
      'Producto: log(a·b) = log(a) + log(b)',
      'Cociente: log(a/b) = log(a) − log(b)',
      'Potencia: log(aⁿ) = n·log(a)',
      'Casos base: log_b(1) = 0 y log_b(b) = 1',
    ],
    formula: '\\log_b(x) = y \\iff b^y = x',
    extendedExplanation:
      'El logaritmo responde a una pregunta invertida sobre la potenciación. Si la potencia pregunta "¿cuánto da 2⁵?" (respuesta 32), el logaritmo pregunta "¿a qué exponente elevo 2 para obtener 32?" (respuesta 5). Por eso log₂(32) = 5. El logaritmo ES un exponente: el exponente escondido que reconstruye el número. Verlo así elimina todo el misterio del tema.\n\nLa razón histórica de la existencia de los logaritmos es genial: fueron inventados para CONVERTIR MULTIPLICACIONES DIFÍCILES EN SUMAS FÁCILES. Antes de las calculadoras, multiplicar números enormes era una tortura, pero sumar era simple. La propiedad log(a·b) = log(a) + log(b) permite reemplazar un producto por una suma de logaritmos. Esta capacidad de "bajar de nivel" las operaciones —producto a suma, potencia a producto— es lo que hace a los logaritmos tan poderosos.\n\nTodas las propiedades del logaritmo son el espejo de las de la potenciación, porque son operaciones inversas. Como al multiplicar potencias se SUMAN exponentes (bˣ·bʸ=bˣ⁺ʸ), y el logaritmo devuelve exponentes, el log de un producto es la SUMA de los logs. Como al elevar una potencia se MULTIPLICAN exponentes, el log de una potencia es el exponente MULTIPLICANDO al log. No hay reglas nuevas que memorizar: son las de exponentes, leídas al revés.',
    commonErrors: [
      'Creer que log(a+b) = log(a)+log(b): FALSO. Esa propiedad vale para el PRODUCTO, no la suma.',
      'Tomar logaritmo de un número negativo o de cero: no está definido (solo x>0).',
      'Confundir log(aⁿ) con [log(a)]ⁿ: es n·log(a), el exponente baja multiplicando.',
    ],
    intuition:
      'La idea que destraba los logaritmos es una sola: UN LOGARITMO ES UN EXPONENTE. log_b(x) no es un objeto raro; es precisamente el exponente al que hay que elevar b para llegar a x. Cuando internalizás esto, "resolver un logaritmo" se vuelve "buscar el exponente", y las propiedades dejan de ser reglas sueltas para revelarse como las propiedades de exponentes vistas desde el otro lado.\n\nEl golpe de maestría es entender POR QUÉ log(a·b)=log(a)+log(b): porque los logaritmos devuelven exponentes, y los exponentes se suman al multiplicar potencias. Los logaritmos "bajan un escalón" cada operación: transforman productos en sumas y potencias en productos. Esa es su superpotencia, la razón por la que aparecen en escalas de terremotos, decibeles, pH y crecimiento exponencial: comprimen lo que crece descontroladamente en algo manejable.',
    strategy: [
      'Traducí el logaritmo a su forma exponencial: log_b(x)=y significa bʸ=x. Muchas veces eso lo resuelve.',
      'Para simplificar expresiones, usá las propiedades: producto→suma, cociente→resta, potencia→producto.',
      'Recordá los casos base: log_b(1)=0 (b⁰=1) y log_b(b)=1 (b¹=b).',
      'Verificá el dominio: el argumento del logaritmo debe ser estrictamente positivo.',
    ],
    connections: [
      'Es la operación inversa de la potenciación: sus propiedades son las de exponentes al revés.',
      'Deshace el crecimiento de las progresiones geométricas / funciones exponenciales.',
      'Permite resolver ecuaciones donde la incógnita está en el exponente.',
    ],
    masteryCheck: [
      '¿Por qué se dice que "un logaritmo es un exponente"? ¿Podés dar un ejemplo?',
      '¿Por qué log(a·b)=log(a)+log(b) pero log(a+b) NO es log(a)+log(b)?',
      '¿Cuánto valen log_b(1) y log_b(b), y por qué?',
    ],
  },
];

export const ALGEBRA_AVANZADA_WORKED_EXAMPLES: WorkedExample[] = [
  // ── ecuaciones-segundo-grado ─────────────────────────────────────────────────
  {
    id: 'ecuaciones-segundo-grado-ex1',
    topicId: 'ecuaciones-segundo-grado',
    problem: 'Resolvé por factorización: x² − 5x + 6 = 0',
    katexExpression: 'x^2 - 5x + 6 = 0',
    steps: [
      {
        explanation: 'Buscamos dos números que multiplicados den 6 y sumados den 5: son 2 y 3',
        expression: '(x - 2)(x - 3) = 0',
        conceptRef: 'Por factorización',
      },
      {
        explanation: 'Un producto es cero si algún factor es cero',
        expression: 'x - 2 = 0 \\;\\lor\\; x - 3 = 0',
      },
      {
        explanation: 'Despejamos cada raíz',
        expression: 'x = 2 \\quad \\text{o} \\quad x = 3',
      },
    ],
    conclusion: 'Las soluciones son x = 2 y x = 3',
  },
  {
    id: 'ecuaciones-segundo-grado-ex2',
    topicId: 'ecuaciones-segundo-grado',
    problem: 'Resolvé con la fórmula general: x² − 4x + 1 = 0',
    katexExpression: 'x^2 - 4x + 1 = 0',
    steps: [
      {
        explanation: 'Identificamos a=1, b=−4, c=1. Calculamos el discriminante Δ = b²−4ac',
        expression: '\\Delta = (-4)^2 - 4(1)(1) = 16 - 4 = 12',
        conceptRef: 'Discriminante',
      },
      {
        explanation: 'Como Δ > 0 hay dos soluciones. Aplicamos la fórmula general',
        expression: 'x = \\frac{-(-4) \\pm \\sqrt{12}}{2(1)} = \\frac{4 \\pm 2\\sqrt{3}}{2}',
        conceptRef: 'Fórmula general',
      },
      {
        explanation: 'Simplificamos dividiendo por 2',
        expression: 'x = 2 \\pm \\sqrt{3}',
      },
    ],
    conclusion: 'Las soluciones son x = 2 + √3 y x = 2 − √3',
  },

  // ── ecuaciones-irracionales ──────────────────────────────────────────────────
  {
    id: 'ecuaciones-irracionales-ex1',
    topicId: 'ecuaciones-irracionales',
    problem: 'Resolvé: √(x + 3) = 5',
    katexExpression: '\\sqrt{x + 3} = 5',
    steps: [
      {
        explanation: 'El radical ya está aislado. Elevamos ambos lados al cuadrado',
        expression: '(\\sqrt{x+3})^2 = 5^2 \\implies x + 3 = 25',
        conceptRef: 'Elevar ambos lados',
      },
      {
        explanation: 'Despejamos x',
        expression: 'x = 22',
      },
      {
        explanation: 'Verificamos en la ecuación original: √(22+3) = √25 = 5 ✓',
        expression: '\\sqrt{22+3} = \\sqrt{25} = 5 \\checkmark',
        conceptRef: 'verificar SIEMPRE',
      },
    ],
    conclusion: 'x = 22 (verificada)',
  },
  {
    id: 'ecuaciones-irracionales-ex2',
    topicId: 'ecuaciones-irracionales',
    problem: 'Resolvé y verificá: √(x) = x − 6',
    katexExpression: '\\sqrt{x} = x - 6',
    steps: [
      {
        explanation: 'Elevamos al cuadrado ambos lados',
        expression: 'x = (x - 6)^2 = x^2 - 12x + 36',
        conceptRef: 'Elevar ambos lados',
      },
      {
        explanation: 'Ordenamos como cuadrática y factorizamos',
        expression: 'x^2 - 13x + 36 = 0 \\implies (x - 4)(x - 9) = 0',
      },
      {
        explanation: 'Candidatos: x=4 y x=9. Verificamos: √4=2 pero 4−6=−2, ✗ (extraña). √9=3 y 9−6=3 ✓',
        expression: 'x=4 \\text{ falsa}, \\quad x=9 \\text{ válida}',
        conceptRef: 'Descartar soluciones extrañas',
      },
    ],
    conclusion: 'La única solución válida es x = 9 (x = 4 es extraña)',
  },

  // ── inecuaciones ─────────────────────────────────────────────────────────────
  {
    id: 'inecuaciones-ex1',
    topicId: 'inecuaciones',
    problem: 'Resolvé: 3x + 2 < 11',
    katexExpression: '3x + 2 < 11',
    steps: [
      {
        explanation: 'Transponemos el 2 (restamos a ambos lados), igual que en una ecuación',
        expression: '3x < 9',
        conceptRef: 'Se opera como una ecuación',
      },
      {
        explanation: 'Dividimos por 3 (positivo): el sentido NO cambia',
        expression: 'x < 3',
      },
    ],
    conclusion: 'Solución: x < 3, es decir el intervalo (−∞, 3)',
  },
  {
    id: 'inecuaciones-ex2',
    topicId: 'inecuaciones',
    problem: 'Resolvé: −2x + 1 ≥ 7',
    katexExpression: '-2x + 1 \\geq 7',
    steps: [
      {
        explanation: 'Transponemos el 1',
        expression: '-2x \\geq 6',
      },
      {
        explanation: 'Dividimos por −2 (NEGATIVO): se invierte el sentido de la desigualdad',
        expression: 'x \\leq -3',
        conceptRef: 'Regla de oro: dividir por negativo invierte',
      },
    ],
    conclusion: 'Solución: x ≤ −3, es decir el intervalo (−∞, −3]',
  },

  // ── logaritmos ───────────────────────────────────────────────────────────────
  {
    id: 'logaritmos-ex1',
    topicId: 'logaritmos',
    problem: 'Calculá log₂(32)',
    katexExpression: '\\log_2(32)',
    steps: [
      {
        explanation: 'El logaritmo pregunta: ¿a qué exponente elevo 2 para obtener 32?',
        expression: '\\log_2(32) = y \\iff 2^y = 32',
        conceptRef: 'Definición',
      },
      {
        explanation: 'Como 2⁵ = 32, el exponente buscado es 5',
        expression: '2^5 = 32 \\implies y = 5',
      },
    ],
    conclusion: 'log₂(32) = 5',
  },
  {
    id: 'logaritmos-ex2',
    topicId: 'logaritmos',
    problem: 'Desarrollá usando propiedades: log(x²·y)',
    katexExpression: '\\log(x^2 y)',
    steps: [
      {
        explanation: 'El logaritmo de un producto es la suma de los logaritmos',
        expression: '\\log(x^2 y) = \\log(x^2) + \\log(y)',
        conceptRef: 'Producto',
      },
      {
        explanation: 'El logaritmo de una potencia baja el exponente multiplicando',
        expression: '2\\log(x) + \\log(y)',
        conceptRef: 'Potencia',
      },
    ],
    conclusion: 'log(x²·y) = 2·log(x) + log(y)',
  },
];
