// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const COMBINATORIA_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'factorial-conteo',
    summary:
      'El factorial n! es el producto de todos los enteros desde 1 hasta n. El principio fundamental del conteo (o de la multiplicación) dice que si una tarea tiene etapas independientes, el total de resultados es el producto de las opciones de cada etapa.',
    keyPoints: [
      'Factorial: n! = n · (n−1) · (n−2) · … · 2 · 1',
      'Por convención: 0! = 1 y 1! = 1',
      'Principio de multiplicación: si hay m formas para A y n para B, hay m·n para "A y luego B"',
      'Principio de suma: si A o B son excluyentes, hay m + n formas ("A o B")',
      'El factorial cuenta ordenaciones de n objetos distintos',
    ],
    formula: 'n! = n \\cdot (n-1) \\cdot (n-2) \\cdots 2 \\cdot 1, \\quad 0! = 1',
    extendedExplanation:
      'El factorial responde a una pregunta muy concreta: ¿de cuántas maneras se pueden ordenar n objetos distintos en fila? Para el primer lugar tenés n opciones; una vez elegido, quedan n−1 para el segundo; luego n−2, y así hasta el último. Multiplicar todas esas opciones da n!. Por eso 5! = 5·4·3·2·1 = 120: hay 120 formas de ordenar 5 libros en un estante.\n\nEl principio fundamental del conteo es la herramienta madre de toda la combinatoria. Dice algo muy intuitivo: si una decisión se toma en etapas independientes, multiplicás las opciones de cada etapa. Si tenés 3 remeras y 2 pantalones, tenés 3·2 = 6 conjuntos posibles, porque cada remera se puede combinar con cada pantalón. La palabra "Y" (esto Y luego aquello) señala multiplicación.\n\nHay un principio hermano, el de la suma, que se aplica cuando las opciones son excluyentes: la palabra "O" (esto O aquello, pero no ambos). Si podés ir de viaje en 3 vuelos O 2 trenes, tenés 3 + 2 = 5 formas de viajar. Distinguir cuándo multiplicar (Y, etapas sucesivas) y cuándo sumar (O, alternativas excluyentes) es el 90% de resolver problemas de conteo correctamente.',
    commonErrors: [
      'Creer que 0! = 0: por convención 0! = 1 (hay una sola forma de ordenar el conjunto vacío).',
      'Sumar cuando hay que multiplicar: etapas sucesivas ("Y") se multiplican, no se suman.',
      'Calcular n! como n·(n−1) y frenar: hay que multiplicar hasta llegar a 1.',
    ],
    intuition:
      'El corazón de la combinatoria es una sola pregunta que hay que aprender a hacerse: "¿estas decisiones son EN CADENA (una tras otra) o son ALTERNATIVAS (una u otra)?". Si son en cadena, multiplicás; si son alternativas excluyentes, sumás. Casi todos los errores de conteo vienen de confundir estas dos situaciones. El maestro, ante cualquier problema, primero clasifica: "¿Y o O?".\n\nEl factorial no es una operación exótica: es simplemente el principio de multiplicación aplicado a ordenar. Entender que 0! = 1 no es un capricho —es que existe exactamente UNA manera de no ordenar nada, la lista vacía— revela que las definiciones "raras" de la matemática siempre eligen el valor que mantiene la coherencia del sistema.',
    strategy: [
      'Preguntá primero: ¿las decisiones son etapas en cadena ("Y") o alternativas excluyentes ("O")?',
      'Cadena → multiplicá las opciones de cada etapa (principio de multiplicación).',
      'Alternativas excluyentes → sumá las opciones (principio de suma).',
      'Si se trata de ordenar n objetos distintos en fila, la respuesta es n!.',
    ],
    connections: [
      'El principio de multiplicación es la base de permutaciones y combinaciones (próximos temas).',
      'El factorial reaparece en las fórmulas de permutaciones, combinaciones y el binomio de Newton.',
      'Multiplicar opciones de etapas es la misma lógica que multiplicar dimensiones para contar casillas.',
    ],
    masteryCheck: [
      '¿Cuándo multiplicás opciones y cuándo las sumás? ¿Podés dar un ejemplo de cada uno?',
      '¿Por qué 0! = 1 y no 0? ¿Qué "ordenación" cuenta?',
      '¿Podés explicar por qué ordenar 5 objetos distintos da exactamente 5! formas?',
    ],
  },
  {
    topicId: 'permutaciones',
    summary:
      'Una permutación es una ordenación de objetos donde el ORDEN IMPORTA. El número de permutaciones de n objetos tomados de r en r es P(n,r) = n! / (n−r)!. Si se ordenan los n objetos completos, hay n! permutaciones.',
    keyPoints: [
      'El ORDEN importa: ABC es distinta de BCA',
      'Permutaciones de n objetos: Pₙ = n!',
      'Permutaciones de n tomados de r: P(n,r) = n! / (n−r)!',
      'Aplicación: podios, contraseñas, ordenar en fila, rankings',
      'Con repetición de elementos idénticos: se divide por el factorial de cada repetición',
    ],
    formula: 'P(n,r) = \\frac{n!}{(n-r)!}',
    extendedExplanation:
      'Una permutación cuenta ordenaciones, y su marca distintiva es que el ORDEN IMPORTA. Si estás formando un podio (oro, plata, bronce), no es lo mismo que Ana salga primera y Beto segundo, que al revés: son resultados distintos. Cada vez que reordenar cambia el resultado, estás ante una permutación.\n\nLa fórmula P(n,r) = n!/(n−r)! sale directo del principio de multiplicación. Si tenés n corredores y querés llenar r puestos del podio: el primero tiene n opciones, el segundo n−1, y así hasta llenar r puestos. Ese producto de r factores decrecientes es exactamente n!/(n−r)!, porque dividir por (n−r)! "corta" el factorial y deja solo los primeros r factores. Para r = 8 corredores y 3 puestos: 8·7·6 = 336, que es 8!/5!.\n\nCuando hay elementos repetidos (como las letras de la palabra CASA, con dos A), reordenar las dos A entre sí NO produce una palabra nueva. Por eso se divide por el factorial de cada grupo de repetidos: las anagramas de CASA son 4!/2! = 12, no 24. Ignorar esta corrección es contar de más.',
    commonErrors: [
      'Usar permutaciones cuando el orden NO importa (ahí van combinaciones).',
      'Olvidar dividir por el factorial de los elementos repetidos.',
      'Confundir P(n,r) con n·r: es un producto de r factores decrecientes, no una multiplicación simple.',
    ],
    intuition:
      'La pregunta que define TODO en este tema es: "¿reordenar cambia el resultado?". Si la respuesta es sí —el podio, la contraseña, la fila— es permutación, y el orden es sagrado. Esa única pregunta separa permutaciones de combinaciones y evita el error más común de toda la combinatoria.\n\nLa fórmula n!/(n−r)! no hay que memorizarla a ciegas: es el principio de multiplicación con freno. Elegís r puestos de n opciones decrecientes, y dividir por (n−r)! es la forma elegante de decir "multiplicá solo los primeros r factores". El maestro visualiza el podio llenándose puesto por puesto y reconstruye la fórmula sin dudar. Y nunca olvida corregir por repeticiones: reordenar cosas idénticas no crea nada nuevo.',
    strategy: [
      'Confirmá que el ORDEN importa (si no, son combinaciones).',
      'Si ordenás los n objetos completos, la respuesta es n!.',
      'Si tomás r de n, usá P(n,r) = n!/(n−r)! (o multiplicá r factores decrecientes desde n).',
      'Si hay elementos repetidos, dividí por el factorial de cada grupo de idénticos.',
    ],
    connections: [
      'Es una aplicación directa del principio de multiplicación del tema anterior.',
      'Se contrasta con las combinaciones (siguiente tema): mismo escenario, pero ahí el orden NO importa.',
      'El factorial de la fórmula viene del concepto de factorial-conteo.',
    ],
    masteryCheck: [
      '¿Cómo decidís si un problema es de permutaciones o de combinaciones?',
      '¿Por qué P(n,r) = n!/(n−r)! y no simplemente n·r?',
      '¿Por qué las anagramas de CASA son 12 y no 24?',
    ],
  },
  {
    topicId: 'combinaciones',
    summary:
      'Una combinación es una selección de objetos donde el ORDEN NO IMPORTA. El número de combinaciones de n objetos tomados de r en r es C(n,r) = n! / [r!·(n−r)!], también escrito como el número combinatorio (n sobre r).',
    keyPoints: [
      'El ORDEN NO importa: {A,B,C} es el mismo grupo que {C,B,A}',
      'Fórmula: C(n,r) = n! / [r!·(n−r)!] = (n sobre r)',
      'Relación con permutaciones: C(n,r) = P(n,r) / r!',
      'Aplicación: comités, equipos, manos de cartas, subconjuntos',
      'Simetría: C(n,r) = C(n, n−r)',
    ],
    formula: 'C(n,r) = \\binom{n}{r} = \\frac{n!}{r!\\,(n-r)!}',
    extendedExplanation:
      'Una combinación cuenta selecciones, y su marca distintiva es que el ORDEN NO IMPORTA. Elegir un comité de 3 personas entre 10: da igual el orden en que las nombres, el comité {Ana, Beto, Carla} es el mismo sin importar cómo lo escribas. Cada vez que reordenar NO cambia el resultado, estás ante una combinación.\n\nLa fórmula sale de una idea preciosa: una combinación es una permutación a la que le "quitamos" el efecto del orden. Si contamos las permutaciones P(n,r) = n!/(n−r)!, estamos contando cada grupo r! veces (una por cada forma de ordenar esos r elementos). Como el orden no debe contar, dividimos por r!. Así C(n,r) = P(n,r)/r! = n!/[r!(n−r)!]. Esa división por r! es la diferencia exacta entre permutación y combinación.\n\nLos números combinatorios tienen una simetría elegante: C(n,r) = C(n,n−r). Elegir 3 personas de 10 para el comité es lo mismo que elegir a las 7 que quedan afuera; cada selección de un grupo determina automáticamente el otro. Esta simetría permite atajos: C(10,8) = C(10,2) = 45, mucho más fácil de calcular.',
    commonErrors: [
      'Usar combinaciones cuando el orden SÍ importa (ahí van permutaciones).',
      'Olvidar dividir por r! (eso deja el resultado de permutaciones, contado de más).',
      'No aprovechar la simetría C(n,r) = C(n,n−r) para simplificar cálculos.',
    ],
    intuition:
      'Permutación y combinación son la MISMA situación mirada con o sin importar el orden. La combinación es la permutación dividida por r!, porque cada grupo de r elementos se puede ordenar de r! maneras y todas esas ordenaciones cuentan como UNA sola selección. Entender esta relación —dividir por r! para "borrar" el orden— es entender la esencia del tema, y hace innecesario memorizar dos fórmulas separadas.\n\nEl maestro decide en un segundo: "¿el orden cambia el resultado?". Podio, contraseña, ranking → sí → permutación. Comité, equipo, mano de cartas, subconjunto → no → combinación. Y usa la simetría C(n,r)=C(n,n−r) como un superpoder de cálculo: elegir quién entra es elegir quién queda afuera.',
    strategy: [
      'Confirmá que el ORDEN NO importa (si importa, son permutaciones).',
      'Aplicá C(n,r) = n!/[r!(n−r)!], o equivalentemente P(n,r)/r!.',
      'Aprovechá la simetría C(n,r) = C(n,n−r) para elegir el cálculo más corto.',
      'Palabras clave de combinación: grupo, comité, equipo, selección, subconjunto.',
    ],
    connections: [
      'Es una permutación dividida por r! para eliminar el orden.',
      'Los números combinatorios C(n,r) son exactamente los coeficientes del binomio de Newton (próximo tema).',
      'La simetría refleja la del triángulo de Pascal.',
    ],
    masteryCheck: [
      '¿Por qué una combinación es una permutación dividida por r!?',
      '¿Podés explicar la simetría C(n,r) = C(n,n−r) con un ejemplo concreto?',
      '¿Cómo distinguís rápido si un problema pide permutaciones o combinaciones?',
    ],
  },
  {
    topicId: 'binomio-newton',
    summary:
      'El binomio de Newton permite desarrollar (a + b)ⁿ para cualquier exponente natural n sin multiplicar término a término. Los coeficientes son los números combinatorios C(n,k), que coinciden con las filas del triángulo de Pascal.',
    keyPoints: [
      'Desarrollo: (a + b)ⁿ = Σ C(n,k)·aⁿ⁻ᵏ·bᵏ, con k de 0 a n',
      'Los coeficientes C(n,k) son los del triángulo de Pascal',
      'El exponente de a baja de n a 0; el de b sube de 0 a n',
      'En cada término, los exponentes de a y b suman n',
      'Hay n + 1 términos en total',
    ],
    formula: '(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}',
    extendedExplanation:
      'El binomio de Newton es la generalización de los productos notables a cualquier potencia. Ya sabés que (a+b)² = a² + 2ab + b². ¿Y (a+b)⁵? Multiplicar cinco binomios a mano es tedioso y propenso a errores. Newton descubrió que hay un patrón perfecto que da todos los términos de una vez, sin multiplicar.\n\nCada término del desarrollo tiene tres piezas: un coeficiente combinatorio C(n,k), una potencia de a que va bajando (aⁿ, aⁿ⁻¹, …, a⁰) y una potencia de b que va subiendo (b⁰, b¹, …, bⁿ). Lo elegante es que en cada término los exponentes de a y b SIEMPRE suman n. Los coeficientes C(n,k) no son misteriosos: cuentan de cuántas maneras se puede elegir k factores "b" de los n binomios que se multiplican. Por eso el binomio y las combinaciones son el mismo objeto matemático.\n\nEl triángulo de Pascal es la forma visual de obtener esos coeficientes sin calcular factoriales: cada número es la suma de los dos que tiene encima. La fila n da directamente los coeficientes de (a+b)ⁿ. Para (a+b)³, la fila es 1, 3, 3, 1, y el desarrollo es a³ + 3a²b + 3ab² + b³. Reconocer que Pascal y los números combinatorios son lo mismo conecta toda la combinatoria en una sola idea.',
    commonErrors: [
      'Olvidar los coeficientes combinatorios: (a+b)³ ≠ a³ + b³.',
      'Equivocar la dirección de los exponentes: a baja de n a 0, b sube de 0 a n.',
      'Contar mal los términos: un desarrollo de grado n tiene n + 1 términos, no n.',
    ],
    intuition:
      'El binomio de Newton revela que los productos notables no eran casos aislados: eran las primeras filas de un patrón infinito. (a+b)² con su famoso 2ab es simplemente la fila 1,2,1 de Pascal. Cuando ves esto, dejás de memorizar productos notables sueltos y entendés que todos viven dentro de una única maquinaria: coeficientes de Pascal por potencias que se cruzan.\n\nLa idea más profunda es POR QUÉ los coeficientes son combinaciones. Al multiplicar (a+b)ⁿ = (a+b)(a+b)…(a+b), cada término del resultado se arma eligiendo a o b de cada paréntesis. El término con bᵏ aparece tantas veces como formas hay de elegir k paréntesis para que aporten b: eso es exactamente C(n,k). El binomio no es una fórmula que memorizar: es combinatoria pura escrita como álgebra.',
    strategy: [
      'Escribí la estructura: n+1 términos, exponente de a bajando de n a 0, de b subiendo de 0 a n.',
      'Obtené los coeficientes de la fila n del triángulo de Pascal (o calculá C(n,k)).',
      'Armá cada término: C(n,k)·aⁿ⁻ᵏ·bᵏ; verificá que los exponentes sumen n.',
      'Para un término específico (el k-ésimo), usá directamente C(n,k)·aⁿ⁻ᵏ·bᵏ sin desarrollar todo.',
    ],
    connections: [
      'Generaliza los productos notables (a+b)² y (a+b)³ a cualquier exponente.',
      'Sus coeficientes SON los números combinatorios C(n,k) del tema anterior.',
      'El triángulo de Pascal materializa la simetría C(n,k)=C(n,n−k) de las combinaciones.',
    ],
    masteryCheck: [
      '¿Por qué los coeficientes del binomio son números combinatorios C(n,k)?',
      '¿Cuántos términos tiene el desarrollo de (a+b)⁷ y por qué?',
      '¿Podés obtener los coeficientes de (a+b)⁴ usando el triángulo de Pascal?',
    ],
  },
];

export const COMBINATORIA_WORKED_EXAMPLES: WorkedExample[] = [
  // ── factorial-conteo ─────────────────────────────────────────────────────────
  {
    id: 'factorial-conteo-ex1',
    topicId: 'factorial-conteo',
    problem: 'Calculá 5! y explicá qué cuenta',
    katexExpression: '5!',
    steps: [
      {
        explanation: 'El factorial es el producto de todos los enteros de 1 hasta 5',
        expression: '5! = 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1',
        conceptRef: 'Factorial',
      },
      {
        explanation: 'Multiplicamos',
        expression: '5! = 120',
      },
    ],
    conclusion: '5! = 120: hay 120 formas de ordenar 5 objetos distintos en fila',
  },
  {
    id: 'factorial-conteo-ex2',
    topicId: 'factorial-conteo',
    problem: 'Con 3 remeras y 4 pantalones, ¿cuántos conjuntos distintos se pueden armar?',
    steps: [
      {
        explanation: 'Elegir un conjunto tiene dos etapas en cadena: primero la remera Y luego el pantalón',
        expression: '\\text{remera Y pantalón}',
        conceptRef: 'Principio de multiplicación',
      },
      {
        explanation: 'La palabra "Y" indica multiplicar las opciones de cada etapa',
        expression: '3 \\cdot 4 = 12',
      },
    ],
    conclusion: 'Se pueden armar 12 conjuntos distintos',
  },

  // ── permutaciones ────────────────────────────────────────────────────────────
  {
    id: 'permutaciones-ex1',
    topicId: 'permutaciones',
    problem: '¿De cuántas formas pueden salir oro, plata y bronce entre 8 corredores?',
    katexExpression: 'P(8,3)',
    steps: [
      {
        explanation: 'El orden importa (el podio distingue posiciones): es una permutación de 8 tomados de 3',
        expression: 'P(8,3) = \\frac{8!}{(8-3)!} = \\frac{8!}{5!}',
        conceptRef: 'Permutaciones de n tomados de r',
      },
      {
        explanation: 'Simplificamos: 8!/5! deja los primeros 3 factores decrecientes',
        expression: '8 \\cdot 7 \\cdot 6',
      },
      {
        explanation: 'Multiplicamos',
        expression: '336',
      },
    ],
    conclusion: 'Hay 336 formas de asignar el podio',
  },
  {
    id: 'permutaciones-ex2',
    topicId: 'permutaciones',
    problem: '¿Cuántos anagramas tiene la palabra CASA?',
    katexExpression: '\\frac{4!}{2!}',
    steps: [
      {
        explanation: 'CASA tiene 4 letras, pero la A se repite 2 veces. Ordenamos 4 con una repetición doble',
        expression: '\\frac{4!}{2!}',
        conceptRef: 'Con repetición de elementos idénticos',
      },
      {
        explanation: 'Calculamos: 4! = 24, 2! = 2',
        expression: '\\frac{24}{2} = 12',
      },
    ],
    conclusion: 'La palabra CASA tiene 12 anagramas distintos',
  },

  // ── combinaciones ────────────────────────────────────────────────────────────
  {
    id: 'combinaciones-ex1',
    topicId: 'combinaciones',
    problem: '¿De cuántas formas se puede elegir un comité de 3 personas entre 10?',
    katexExpression: 'C(10,3)',
    steps: [
      {
        explanation: 'El orden NO importa (un comité es el mismo sin importar cómo se nombre): es una combinación',
        expression: 'C(10,3) = \\frac{10!}{3!\\,7!}',
        conceptRef: 'Fórmula',
      },
      {
        explanation: 'Simplificamos: 10·9·8 en el numerador (el resto se cancela con 7!) sobre 3!',
        expression: '\\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = \\frac{720}{6}',
      },
      {
        explanation: 'Dividimos',
        expression: '120',
      },
    ],
    conclusion: 'Hay 120 comités posibles',
  },
  {
    id: 'combinaciones-ex2',
    topicId: 'combinaciones',
    problem: 'Calculá C(10,8) usando la simetría',
    katexExpression: 'C(10,8)',
    steps: [
      {
        explanation: 'Usamos la simetría C(n,r) = C(n, n−r): elegir 8 es lo mismo que descartar 2',
        expression: 'C(10,8) = C(10,2)',
        conceptRef: 'Simetría',
      },
      {
        explanation: 'Calculamos C(10,2), mucho más simple',
        expression: '\\frac{10 \\cdot 9}{2 \\cdot 1} = \\frac{90}{2}',
      },
      {
        explanation: 'Dividimos',
        expression: '45',
      },
    ],
    conclusion: 'C(10,8) = C(10,2) = 45',
  },

  // ── binomio-newton ───────────────────────────────────────────────────────────
  {
    id: 'binomio-newton-ex1',
    topicId: 'binomio-newton',
    problem: 'Desarrollá (a + b)³ usando el triángulo de Pascal',
    katexExpression: '(a+b)^3',
    steps: [
      {
        explanation: 'La fila 3 del triángulo de Pascal da los coeficientes: 1, 3, 3, 1',
        expression: '1,\\; 3,\\; 3,\\; 1',
        conceptRef: 'Los coeficientes C(n,k) son los del triángulo de Pascal',
      },
      {
        explanation: 'El exponente de a baja de 3 a 0 y el de b sube de 0 a 3',
        expression: 'a^3 + 3a^2b + 3ab^2 + b^3',
        conceptRef: 'El exponente de a baja; el de b sube',
      },
    ],
    conclusion: '(a + b)³ = a³ + 3a²b + 3ab² + b³',
  },
  {
    id: 'binomio-newton-ex2',
    topicId: 'binomio-newton',
    problem: 'Hallá el coeficiente del término con b² en el desarrollo de (a + b)⁵',
    katexExpression: '(a+b)^5',
    steps: [
      {
        explanation: 'El término con b² es C(5,2)·a³·b². Necesitamos el coeficiente C(5,2)',
        expression: '\\binom{5}{2} = \\frac{5!}{2!\\,3!}',
        conceptRef: 'Desarrollo',
      },
      {
        explanation: 'Calculamos',
        expression: '\\frac{5 \\cdot 4}{2 \\cdot 1} = 10',
      },
      {
        explanation: 'El término completo es 10·a³·b²; verificamos que los exponentes suman 5 (3+2)',
        expression: '10a^3b^2',
        conceptRef: 'los exponentes de a y b suman n',
      },
    ],
    conclusion: 'El coeficiente del término con b² es 10 (el término es 10a³b²)',
  },
];
