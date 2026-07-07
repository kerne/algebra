// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const POTENCIAS_RAICES_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'potenciacion',
    summary:
      'La potenciación es una multiplicación abreviada: aⁿ significa multiplicar la base a por sí misma n veces. Sus propiedades (producto, cociente, potencia de potencia) permiten operar con exponentes sin desarrollar la multiplicación.',
    keyPoints: [
      'Definición: aⁿ = a · a · … · a (n factores); a es la base, n el exponente',
      'Producto de igual base: aⁿ · aᵐ = aⁿ⁺ᵐ (se suman los exponentes)',
      'Cociente de igual base: aⁿ ÷ aᵐ = aⁿ⁻ᵐ (se restan los exponentes)',
      'Potencia de potencia: (aⁿ)ᵐ = aⁿ·ᵐ (se multiplican los exponentes)',
      'Exponente 0 y negativo: a⁰ = 1 (a ≠ 0), a⁻ⁿ = 1/aⁿ',
    ],
    formula: 'a^n \\cdot a^m = a^{n+m}, \\quad (a^n)^m = a^{nm}, \\quad a^{-n} = \\frac{1}{a^n}',
    extendedExplanation:
      'La potenciación nace como atajo de la multiplicación, igual que la multiplicación es un atajo de la suma. En lugar de escribir 2 · 2 · 2 · 2 · 2, escribimos 2⁵. El exponente cuenta CUÁNTAS VECES la base aparece como factor, no cuánto se multiplica: en 2⁵ hay cinco doses, y el resultado es 32, no 10.\n\nTodas las propiedades de los exponentes se deducen de esa definición. ¿Por qué aⁿ · aᵐ = aⁿ⁺ᵐ? Porque juntar n factores de a con m factores de a da n + m factores en total. No es una regla que caiga del cielo: es contar factores. Lo mismo con el cociente (quitar factores → restar) y la potencia de potencia (repetir un bloque m veces → multiplicar).\n\nLos casos que parecen raros —exponente 0 y negativo— se vuelven naturales si exigís que las propiedades sigan valiendo. Si aⁿ ÷ aⁿ = aⁿ⁻ⁿ = a⁰, pero también aⁿ ÷ aⁿ = 1, entonces a⁰ debe ser 1. Y si extendemos hacia abajo (a³ = 8, a² = 4, a¹ = 2, a⁰ = 1), cada paso divide por a, así que a⁻¹ = 1/a. Los exponentes negativos no son "restas escondidas": son recíprocos.',
    commonErrors: [
      'Multiplicar base por exponente: 2³ ≠ 6; es 2·2·2 = 8.',
      'Sumar exponentes al elevar potencia de potencia: (a²)³ = a⁶, NO a⁵ (se multiplican).',
      'Creer que a⁻² es negativo: a⁻² = 1/a² es positivo; el signo − indica recíproco, no negativo.',
    ],
    intuition:
      'El exponente no es un número más en la operación: es un CONTADOR de factores. Esa distinción lo cambia todo. 2⁵ no dice "2 operado con 5"; dice "el 2 aparece 5 veces multiplicándose". Cuando internalizás eso, las propiedades dejan de ser reglas para memorizar y pasan a ser evidencias de contar: multiplicar potencias de igual base junta grupos de factores (por eso se suman los contadores), y elevar una potencia a otra repite el grupo entero (por eso se multiplican).\n\nEl salto de maestría es entender que el exponente negativo y el cero NO son excepciones inventadas, sino la única forma de que el patrón siga siendo coherente al extenderlo. La matemática elige esas definiciones no por capricho, sino porque son las que mantienen vivas todas las propiedades.',
    strategy: [
      'Identificá si las bases son iguales: solo entonces podés sumar/restar exponentes directamente.',
      'Producto → sumá exponentes. Cociente → restá. Potencia de potencia → multiplicá.',
      'Si aparece un exponente negativo, convertilo en recíproco (a⁻ⁿ = 1/aⁿ) antes de operar.',
      'Cuidado con el signo de la base: (−2)⁴ es positivo (par de factores negativos), (−2)³ es negativo.',
    ],
    connections: [
      'Es la generalización de la propiedad aⁿ·aᵐ=aⁿ⁺ᵐ que ya viste en multiplicación de monomios.',
      'La radicación es su operación inversa: elevar al cuadrado y sacar raíz cuadrada se deshacen.',
      'Los exponentes racionales unifican potencias y raíces; los logaritmos invierten la potenciación desde el exponente.',
    ],
    masteryCheck: [
      '¿Podés explicar por qué a⁰ = 1 usando la propiedad del cociente de igual base?',
      '¿Por qué (a²)³ da a⁶ y no a⁵? ¿Podés justificarlo contando factores?',
      '¿Qué significa realmente a⁻³ y por qué NO es un número negativo?',
    ],
  },
  {
    topicId: 'radicacion',
    summary:
      'La radicación es la operación inversa de la potenciación: la raíz enésima de a es el número que elevado a n da a. Sus propiedades permiten simplificar radicales, extraer factores y operar con raíces.',
    keyPoints: [
      'Definición: ⁿ√a = b ⟺ bⁿ = a; n es el índice, a el radicando',
      'Raíz de un producto: ⁿ√(a·b) = ⁿ√a · ⁿ√b',
      'Raíz de un cociente: ⁿ√(a/b) = ⁿ√a / ⁿ√b',
      'Extraer factores: √(a²·b) = a·√b (sale lo que tiene exponente múltiplo del índice)',
      'Índice par exige radicando ≥ 0; índice impar admite radicando negativo',
    ],
    formula: '\\sqrt[n]{a} = b \\iff b^n = a, \\quad \\sqrt[n]{a \\cdot b} = \\sqrt[n]{a}\\,\\sqrt[n]{b}',
    extendedExplanation:
      'Radicar es preguntar al revés lo que la potencia responde. Si 5² = 25, entonces √25 = 5. La raíz busca la base que, elevada al índice, reconstruye el radicando. Por eso radicación y potenciación son dos caras de la misma moneda: una arma, la otra desarma.\n\nSimplificar un radical es "sacar afuera" todo lo que se pueda. La clave es buscar en el radicando factores cuyo exponente sea múltiplo del índice, porque esos salen enteros. En √72, descomponemos 72 = 36 · 2 = 6² · 2; el 6² sale como 6 y queda √2 adentro: √72 = 6√2. No estamos aproximando: 6√2 es el valor EXACTO, solo que en su forma más simple.\n\nEl índice par impone una restricción crucial: no existe raíz cuadrada real de un número negativo, porque ningún real elevado al cuadrado da negativo (positivo por positivo es positivo, negativo por negativo también). En cambio, con índice impar sí: ∛(−8) = −2, porque (−2)³ = −8. Confundir esto lleva a errores graves de dominio.',
    commonErrors: [
      'Creer que √(a + b) = √a + √b: FALSO. La raíz NO se distribuye sobre la suma.',
      'Sacar factores sin exponente múltiplo del índice: en √(a³) solo sale a, queda √a adentro.',
      'Escribir √(−4) como un número real: no existe en los reales (índice par, radicando negativo).',
    ],
    intuition:
      'La raíz es una pregunta invertida: "¿qué número, elevado al índice, me devuelve el radicando?". Verla así elimina el misterio. √25 no es "hacerle algo raro al 25"; es buscar quién, al cuadrado, da 25. Esa lectura conecta de inmediato con la potenciación y hace evidente por qué √(a²)=|a| (necesitás el valor absoluto porque tanto a como −a al cuadrado dan a²).\n\nEl error más destructivo del tema —creer que √(a+b)=√a+√b— se derrumba con un solo ejemplo: √(9+16)=√25=5, pero √9+√16=3+4=7. El maestro nunca distribuye la raíz sobre sumas, solo sobre productos y cocientes, y sabe POR QUÉ: la raíz respeta la multiplicación (que es agrupar factores) pero no la suma (que mezcla cantidades no factorizables).',
    strategy: [
      'Para simplificar, factorizá el radicando en primos o en cuadrados/cubos perfectos según el índice.',
      'Sacá afuera todo factor cuyo exponente sea múltiplo del índice; el resto queda adentro.',
      'La raíz se distribuye sobre PRODUCTO y COCIENTE, jamás sobre suma o resta.',
      'Verificá el dominio: índice par exige radicando ≥ 0; índice impar admite negativos.',
    ],
    connections: [
      'Es la operación inversa de la potenciación: √(a²) y (√a)² se deshacen mutuamente.',
      'Se reescribe con exponentes racionales: ⁿ√(aᵐ) = a^(m/n), el puente al próximo tema.',
      'La racionalización (siguiente tema) surge de la necesidad de quitar raíces del denominador.',
    ],
    masteryCheck: [
      '¿Por qué √(9+16) NO es √9 + √16? ¿Podés dar el contraejemplo numérico?',
      '¿Por qué √25 = 5 pero √(−25) no existe en los reales, y ∛(−8) sí existe?',
      'Al simplificar √72 = 6√2, ¿podés explicar qué factor "salió" y por qué?',
    ],
  },
  {
    topicId: 'exponentes-racionales',
    summary:
      'Un exponente racional unifica potencias y raíces: a^(m/n) significa la raíz enésima de a elevada a m. Toda raíz se puede escribir como potencia de exponente fraccionario, y todas las propiedades de los exponentes siguen valiendo.',
    keyPoints: [
      'Definición: a^(1/n) = ⁿ√a; a^(m/n) = ⁿ√(aᵐ) = (ⁿ√a)ᵐ',
      'El denominador del exponente es el ÍNDICE de la raíz',
      'El numerador del exponente es la POTENCIA del radicando',
      'Todas las propiedades de exponentes se aplican igual con fracciones',
      'Exponente racional negativo: a^(−m/n) = 1 / a^(m/n)',
    ],
    formula: 'a^{m/n} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m',
    extendedExplanation:
      'Los exponentes racionales son el idioma que unifica dos mundos que hasta ahora parecían separados: potencias y raíces. La clave es una sola idea: a^(1/2) = √a. ¿Por qué? Porque si querés que la propiedad (aˣ)ʸ = aˣʸ siga valiendo, entonces (a^(1/2))² = a^(1/2 · 2) = a¹ = a. El único número que elevado al cuadrado da a es √a. Así que a^(1/2) TIENE que ser √a para no romper la matemática.\n\nGeneralizando, el denominador del exponente es el índice de la raíz y el numerador es la potencia: a^(3/4) = ⁴√(a³). Esta notación no es capricho tipográfico; es lo que permite aplicar TODAS las propiedades de exponentes a las raíces sin reglas nuevas. Multiplicar raíces de distinto índice, que en notación radical es una pesadilla, se vuelve una simple suma de fracciones en los exponentes.\n\nEl maestro prefiere convertir todo a exponentes racionales cuando las expresiones se complican, opera con las propiedades ya conocidas, y recién al final vuelve a notación radical si hace falta. Es como traducir a un idioma más manejable, resolver, y traducir de vuelta.',
    commonErrors: [
      'Intercambiar índice y potencia: a^(2/3) = ³√(a²), NO ²√(a³).',
      'Olvidar que el exponente racional negativo es recíproco: a^(−1/2) = 1/√a.',
      'Aplicar mal la propiedad con bases distintas: 2^(1/2) · 3^(1/2) ≠ 6^(1) (es 6^(1/2)).',
    ],
    intuition:
      'La idea que abre este tema es que √a y a^(1/2) son EXACTAMENTE la misma cosa escrita de dos maneras. No hay dos operaciones: hay una sola, y las raíces son simplemente potencias de exponente fraccionario. Cuando esto hace clic, dejás de tener "reglas de raíces" y "reglas de potencias" por separado — tenés UN solo conjunto de propiedades que sirve para todo.\n\nEsa unificación es una de las ideas más elegantes del álgebra elemental. El denominador te dice qué raíz (el índice) y el numerador qué potencia. El maestro usa esto como superpoder: ante raíces de índices distintos que habría que operar, las pasa a exponentes fraccionarios, hace aritmética de fracciones (que ya domina), y resuelve sin sudar.',
    strategy: [
      'Traducí toda raíz a exponente racional: ⁿ√(aᵐ) = a^(m/n). Denominador = índice, numerador = potencia.',
      'Aplicá las propiedades de exponentes normalmente (ahora con fracciones en vez de enteros).',
      'Para sumar/restar exponentes fraccionarios, buscá común denominador como en cualquier fracción.',
      'Si querés, volvé a notación radical al final; pero muchas veces la forma con exponente ya es la respuesta.',
    ],
    connections: [
      'Es la síntesis de potenciación y radicación: las convierte en un único sistema de reglas.',
      'Usa directamente la suma de fracciones aprendida en fracciones algebraicas.',
      'Es la base para entender funciones potencia, logaritmos y el cálculo diferencial más adelante.',
    ],
    masteryCheck: [
      '¿Por qué a^(1/2) TIENE que ser √a, usando la propiedad (aˣ)ʸ = aˣʸ?',
      '¿Cuál es la diferencia entre a^(2/3) y a^(3/2)? ¿Qué es índice y qué es potencia en cada uno?',
      '¿Podés convertir ⁴√(x³) a exponente racional y de vuelta sin dudar?',
    ],
  },
  {
    topicId: 'racionalizacion',
    summary:
      'Racionalizar es eliminar las raíces del denominador de una fracción sin cambiar su valor. Se multiplica numerador y denominador por una expresión conveniente que convierte el radical del denominador en un número racional.',
    keyPoints: [
      'Objetivo: quitar la raíz del DENOMINADOR (dejarlo racional)',
      'Raíz simple: multiplicar arriba y abajo por esa misma raíz',
      'Suma/resta con raíz: multiplicar por el CONJUGADO (cambia el signo del medio)',
      'El conjugado usa la diferencia de cuadrados: (a+√b)(a−√b) = a² − b',
      'La fracción no cambia de valor: multiplicamos por una forma de 1',
    ],
    formula: '\\frac{1}{\\sqrt{a}} = \\frac{\\sqrt{a}}{a}, \\quad \\frac{1}{a+\\sqrt{b}} = \\frac{a-\\sqrt{b}}{a^2-b}',
    extendedExplanation:
      'Racionalizar responde a una necesidad práctica e histórica: antes de las calculadoras, dividir por √2 (un número irracional infinito) era casi imposible a mano, pero multiplicar por √2 y dividir por 2 (un entero) era trivial. Por eso 1/√2 se prefiere escribir como √2/2: mismo valor, forma mucho más manejable.\n\nEl truco central es multiplicar la fracción por una forma disfrazada del número 1. Como √a/√a = 1, multiplicar por eso NO cambia el valor de la fracción, solo su apariencia. Cuando el denominador es una raíz simple, multiplicamos por esa raíz y el denominador se vuelve racional: (1/√a)·(√a/√a) = √a/a.\n\nCuando el denominador es una suma o resta con raíz, como 1/(3+√2), la raíz simple no alcanza. Ahí entra el CONJUGADO: multiplicamos por (3−√2)/(3−√2). El denominador se convierte en una diferencia de cuadrados: (3+√2)(3−√2) = 9 − 2 = 7, ¡sin raíz! El conjugado es la aplicación más elegante del producto notable (a+b)(a−b) = a²−b², donde el término del medio se aniquila y las raíces desaparecen.',
    commonErrors: [
      'Multiplicar solo el denominador y olvidar el numerador: cambia el valor de la fracción.',
      'No usar el conjugado ante una suma: 1/(a+√b) NO se racionaliza multiplicando solo por √b.',
      'Equivocar el signo del conjugado: el conjugado de (a+√b) es (a−√b), no (−a+√b).',
    ],
    intuition:
      'Racionalizar se apoya en un truco conceptual precioso: multiplicar por 1 disfrazado. Como cualquier cosa dividida por sí misma es 1, multiplicar la fracción por √a/√a (o por conjugado/conjugado) no altera su valor —solo reacomoda dónde vive la raíz—. El estudiante que entiende esto nunca se pregunta "¿por qué puedo hacer eso?": sabe que está multiplicando por 1.\n\nEl golpe maestro es el conjugado. Reconocer que (a+√b)(a−√b) es una diferencia de cuadrados que MATA la raíz conecta este tema directo con los productos notables. No es una técnica aislada: es el mismo patrón a²−b² que ya conocés, puesto a trabajar para hacer desaparecer irracionales. El maestro ve el conjugado y ya sabe que la raíz va a evaporarse.',
    strategy: [
      'Mirá el denominador: ¿es una raíz sola o una suma/resta con raíz?',
      'Raíz sola → multiplicá numerador y denominador por esa misma raíz.',
      'Suma/resta con raíz → multiplicá numerador y denominador por el conjugado (mismo binomio con el signo del medio cambiado).',
      'Desarrollá el denominador con diferencia de cuadrados y simplificá; verificá que ya no hay raíces abajo.',
    ],
    connections: [
      'Es una aplicación directa de la diferencia de cuadrados (a+b)(a−b)=a²−b² de productos notables.',
      'Usa la propiedad √a·√a = a de la radicación.',
      'Prepara la manipulación de expresiones que aparecen en límites y derivadas del cálculo.',
    ],
    masteryCheck: [
      '¿Por qué multiplicar por √a/√a NO cambia el valor de la fracción?',
      '¿Cómo elegís el conjugado de (5−√3) y por qué hace desaparecer la raíz?',
      '¿Podés explicar la conexión entre el conjugado y la diferencia de cuadrados?',
    ],
  },
];

export const POTENCIAS_RAICES_WORKED_EXAMPLES: WorkedExample[] = [
  // ── potenciacion ─────────────────────────────────────────────────────────────
  {
    id: 'potenciacion-ex1',
    topicId: 'potenciacion',
    problem: 'Simplificá aplicando propiedades: \\frac{x^5 \\cdot x^3}{x^4}',
    katexExpression: '\\frac{x^5 \\cdot x^3}{x^4}',
    steps: [
      {
        explanation: 'En el numerador, multiplicamos potencias de igual base sumando exponentes',
        expression: 'x^5 \\cdot x^3 = x^{5+3} = x^8',
        conceptRef: 'Producto de igual base',
      },
      {
        explanation: 'Ahora dividimos potencias de igual base restando exponentes',
        expression: '\\frac{x^8}{x^4} = x^{8-4}',
        conceptRef: 'Cociente de igual base',
      },
      {
        explanation: 'Simplificamos',
        expression: 'x^4',
      },
    ],
    conclusion: '\\frac{x^5 \\cdot x^3}{x^4} = x^4',
  },
  {
    id: 'potenciacion-ex2',
    topicId: 'potenciacion',
    problem: 'Calculá usando exponente negativo: 2^{-3}',
    katexExpression: '2^{-3}',
    steps: [
      {
        explanation: 'Un exponente negativo indica el recíproco de la potencia',
        expression: '2^{-3} = \\frac{1}{2^3}',
        conceptRef: 'Exponente 0 y negativo',
      },
      {
        explanation: 'Calculamos la potencia del denominador: 2³ = 8',
        expression: '\\frac{1}{2^3} = \\frac{1}{8}',
      },
    ],
    conclusion: '2^{-3} = \\frac{1}{8}',
  },

  // ── radicacion ───────────────────────────────────────────────────────────────
  {
    id: 'radicacion-ex1',
    topicId: 'radicacion',
    problem: 'Simplificá el radical: \\sqrt{72}',
    katexExpression: '\\sqrt{72}',
    steps: [
      {
        explanation: 'Descomponemos 72 buscando el mayor cuadrado perfecto que lo divide: 72 = 36 · 2',
        expression: '\\sqrt{72} = \\sqrt{36 \\cdot 2}',
        conceptRef: 'Extraer factores',
      },
      {
        explanation: 'La raíz de un producto es el producto de las raíces',
        expression: '\\sqrt{36} \\cdot \\sqrt{2}',
        conceptRef: 'Raíz de un producto',
      },
      {
        explanation: 'Extraemos la raíz exacta de 36',
        expression: '6\\sqrt{2}',
      },
    ],
    conclusion: '\\sqrt{72} = 6\\sqrt{2}',
  },
  {
    id: 'radicacion-ex2',
    topicId: 'radicacion',
    problem: 'Simplificá extrayendo factores: \\sqrt{50x^3}',
    katexExpression: '\\sqrt{50x^3}',
    steps: [
      {
        explanation: 'Descomponemos: 50 = 25 · 2 y x³ = x² · x',
        expression: '\\sqrt{25 \\cdot 2 \\cdot x^2 \\cdot x}',
        conceptRef: 'Extraer factores',
      },
      {
        explanation: 'Sacamos los factores con exponente múltiplo de 2 (índice): 25 = 5² sale como 5, x² sale como x',
        expression: '5x\\sqrt{2x}',
        conceptRef: 'Raíz de un producto',
      },
    ],
    conclusion: '\\sqrt{50x^3} = 5x\\sqrt{2x}',
  },

  // ── exponentes-racionales ────────────────────────────────────────────────────
  {
    id: 'exponentes-racionales-ex1',
    topicId: 'exponentes-racionales',
    problem: 'Escribí como potencia y simplificá: \\sqrt[3]{x^6}',
    katexExpression: '\\sqrt[3]{x^6}',
    steps: [
      {
        explanation: 'Convertimos la raíz a exponente racional: el índice 3 es el denominador, la potencia 6 el numerador',
        expression: '\\sqrt[3]{x^6} = x^{6/3}',
        conceptRef: 'El denominador del exponente es el ÍNDICE de la raíz',
      },
      {
        explanation: 'Simplificamos la fracción del exponente',
        expression: 'x^{6/3} = x^2',
      },
    ],
    conclusion: '\\sqrt[3]{x^6} = x^2',
  },
  {
    id: 'exponentes-racionales-ex2',
    topicId: 'exponentes-racionales',
    problem: 'Operá con exponentes racionales: x^{1/2} \\cdot x^{1/3}',
    katexExpression: 'x^{1/2} \\cdot x^{1/3}',
    steps: [
      {
        explanation: 'Producto de igual base: sumamos los exponentes fraccionarios',
        expression: 'x^{1/2 + 1/3}',
        conceptRef: 'Todas las propiedades de exponentes se aplican igual',
      },
      {
        explanation: 'Buscamos común denominador (6) para sumar las fracciones: 1/2 = 3/6, 1/3 = 2/6',
        expression: 'x^{3/6 + 2/6} = x^{5/6}',
      },
      {
        explanation: 'Podemos volver a notación radical: denominador 6 es el índice, numerador 5 la potencia',
        expression: 'x^{5/6} = \\sqrt[6]{x^5}',
      },
    ],
    conclusion: 'x^{1/2} \\cdot x^{1/3} = x^{5/6} = \\sqrt[6]{x^5}',
  },

  // ── racionalizacion ──────────────────────────────────────────────────────────
  {
    id: 'racionalizacion-ex1',
    topicId: 'racionalizacion',
    problem: 'Racionalizá el denominador: \\frac{3}{\\sqrt{5}}',
    katexExpression: '\\frac{3}{\\sqrt{5}}',
    steps: [
      {
        explanation: 'Multiplicamos numerador y denominador por √5 (que es multiplicar por 1)',
        expression: '\\frac{3}{\\sqrt{5}} \\cdot \\frac{\\sqrt{5}}{\\sqrt{5}}',
        conceptRef: 'Raíz simple',
      },
      {
        explanation: 'En el denominador, √5 · √5 = 5 (la raíz desaparece)',
        expression: '\\frac{3\\sqrt{5}}{5}',
        conceptRef: 'La fracción no cambia de valor',
      },
    ],
    conclusion: '\\frac{3}{\\sqrt{5}} = \\frac{3\\sqrt{5}}{5}',
  },
  {
    id: 'racionalizacion-ex2',
    topicId: 'racionalizacion',
    problem: 'Racionalizá usando el conjugado: \\frac{4}{3 + \\sqrt{2}}',
    katexExpression: '\\frac{4}{3 + \\sqrt{2}}',
    steps: [
      {
        explanation: 'El denominador es una suma con raíz: multiplicamos por el conjugado (3 − √2)',
        expression: '\\frac{4}{3+\\sqrt{2}} \\cdot \\frac{3-\\sqrt{2}}{3-\\sqrt{2}}',
        conceptRef: 'Suma/resta con raíz',
      },
      {
        explanation: 'El denominador es una diferencia de cuadrados: (3)² − (√2)² = 9 − 2 = 7',
        expression: '\\frac{4(3-\\sqrt{2})}{9 - 2} = \\frac{4(3-\\sqrt{2})}{7}',
        conceptRef: 'El conjugado usa la diferencia de cuadrados',
      },
      {
        explanation: 'Distribuimos el numerador',
        expression: '\\frac{12 - 4\\sqrt{2}}{7}',
      },
    ],
    conclusion: '\\frac{4}{3 + \\sqrt{2}} = \\frac{12 - 4\\sqrt{2}}{7}',
  },
];
