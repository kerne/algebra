// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const FUNCIONES_PROGRESIONES_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'concepto-funcion',
    summary:
      'Una función es una regla que asigna a cada valor de entrada (x) exactamente un valor de salida (y). El conjunto de entradas es el dominio y el de salidas la imagen. Se escribe y = f(x): "y es función de x".',
    keyPoints: [
      'Regla de asignación: a cada x le corresponde UN solo y',
      'Dominio: conjunto de valores de entrada permitidos (x)',
      'Imagen (recorrido): conjunto de valores de salida que se alcanzan (y)',
      'Notación f(x): f(2) es el valor de la función cuando x = 2',
      'Prueba de la recta vertical: una gráfica es función si ninguna vertical la corta dos veces',
    ],
    formula: 'y = f(x)',
    extendedExplanation:
      'Una función es, ante todo, una MÁQUINA: le metés un número por la entrada, le aplica una regla, y te devuelve un único número por la salida. La palabra clave es "único": para que sea función, cada entrada debe producir una sola salida. Si x = 3 pudiera dar y = 5 o y = 7, no sería función, sería un caos impredecible.\n\nEl dominio es la lista de valores que la máquina acepta sin romperse. En f(x) = 1/x, el 0 está prohibido (división por cero), así que el dominio es todos los reales menos 0. En f(x) = √x, los negativos están prohibidos. Identificar el dominio es preguntarse: "¿qué entradas harían explotar la regla?".\n\nLa notación f(x) es puro lenguaje: f(2) no es "f por 2", es "el resultado de la función cuando la entrada es 2". Evaluar una función es simplemente sustituir la x por el número y calcular. La prueba de la recta vertical traduce todo esto a lo visual: si una línea vertical cortara la gráfica en dos puntos, significaría que una misma x tiene dos y — y eso rompe la definición.',
    commonErrors: [
      'Creer que f(x) significa f multiplicado por x: es "f evaluada en x", una notación.',
      'Confundir dominio con imagen: dominio son las x permitidas, imagen las y alcanzadas.',
      'Aceptar como función una relación donde una x da dos valores de y distintos.',
    ],
    intuition:
      'La idea que abre todo el análisis matemático es ver la función como una MÁQUINA determinista: misma entrada, misma salida, siempre. Esa unicidad no es un detalle técnico — es lo que hace que la matemática sea predecible y útil. Un estudiante que piensa "y = f(x)" como una máquina con perilla nunca se pierde: sabe que f(a) es apretar la perilla en a y leer el resultado.\n\nEl salto de maestría es entender que función NO es lo mismo que fórmula. Una función puede darse por una tabla, una gráfica, un enunciado o una fórmula; la fórmula es solo UNA de sus vestimentas. Lo esencial es la correspondencia entrada→salida. Cuando dejás de aferrarte a "la cuenta" y pensás en la relación, las gráficas, el dominio y hasta el cálculo se vuelven naturales.',
    strategy: [
      'Para evaluar f(a), sustituí cada x por a entre paréntesis y respetá el orden de operaciones.',
      'Para hallar el dominio, buscá qué prohíbe la regla: denominadores que se anulan, raíces de índice par de negativos, logaritmos de no positivos.',
      'Para decidir si una gráfica es función, aplicá la prueba de la recta vertical.',
      'Para hallar la imagen, preguntate qué valores de salida son posibles al recorrer todo el dominio.',
    ],
    connections: [
      'Generaliza la idea de ecuación: una función lineal es y = mx + b, la recta que ya viste en sistemas.',
      'Las funciones lineal y cuadrática (próximos temas) son casos concretos de este concepto general.',
      'Una progresión es una función cuyo dominio son los naturales: aₙ = f(n).',
    ],
    masteryCheck: [
      '¿Podés explicar por qué una x no puede tener dos valores de y en una función?',
      '¿Cuál es la diferencia exacta entre dominio e imagen, con un ejemplo?',
      '¿Por qué f(x)=1/x tiene al 0 excluido del dominio, y cómo se ve eso en la gráfica?',
    ],
  },
  {
    topicId: 'funcion-lineal',
    summary:
      'La función lineal tiene la forma y = mx + b y su gráfica es una recta. La pendiente m mide la inclinación (cuánto sube y por cada unidad de x) y la ordenada al origen b es el punto donde la recta corta el eje y.',
    keyPoints: [
      'Forma: y = mx + b (m pendiente, b ordenada al origen)',
      'Pendiente m = Δy/Δx = (y₂−y₁)/(x₂−x₁): variación de y sobre variación de x',
      'Ordenada al origen b: valor de y cuando x = 0 (corte con el eje y)',
      'm > 0 crece, m < 0 decrece, m = 0 es horizontal',
      'Rectas paralelas tienen igual pendiente; perpendiculares, pendientes de producto −1',
    ],
    formula: 'y = mx + b, \\quad m = \\frac{y_2 - y_1}{x_2 - x_1}',
    extendedExplanation:
      'La función lineal es la más importante de toda la matemática aplicada porque modela el cambio a RITMO CONSTANTE. Si algo aumenta la misma cantidad en cada paso —un sueldo que sube $100 por hora, un tanque que se llena 5 litros por minuto— es lineal. La pendiente m es exactamente ese ritmo: cuánto cambia la salida por cada unidad de entrada.\n\nLa pendiente se calcula como "subida sobre avance": tomás dos puntos de la recta y dividís cuánto cambió y entre cuánto cambió x. Una pendiente de 3 significa que por cada paso a la derecha, la recta sube 3. Una pendiente negativa significa que baja. Una pendiente de 0 significa que no cambia: recta horizontal.\n\nLa ordenada al origen b es el "punto de partida": el valor de y cuando x vale 0, donde la recta cruza el eje vertical. En el modelo del taxi (y = 200 + 150x), el 200 es la bajada de bandera (lo que pagás incluso sin avanzar) y el 150 es la pendiente (lo que se suma por km). Leer m y b en un problema real es traducir la situación al lenguaje de las rectas.',
    commonErrors: [
      'Calcular la pendiente como Δx/Δy (invertida): es Δy/Δx, subida sobre avance.',
      'Confundir pendiente con ordenada: m es la inclinación, b es el corte con el eje y.',
      'Olvidar el signo de la pendiente: una recta que baja tiene m negativa.',
    ],
    intuition:
      'La esencia de lo lineal es UNA sola palabra: constancia. La pendiente es un ritmo que nunca cambia; por eso la gráfica es recta y no curva. Si internalizás que m responde "¿cuánto cambia y cada vez que x avanza uno?", nunca más confundís pendiente con otra cosa. Una pendiente de 2 es una promesa: "prometo subir 2 por cada paso, siempre, sin importar dónde estés".\n\nEl maestro lee una recta como una historia: b es dónde empieza (el valor inicial), m es a qué velocidad avanza (el ritmo de cambio). Con solo esos dos números reconstruye toda la función y predice cualquier valor. Y entiende la conexión geométrica: paralelas = mismo ritmo (misma m), perpendiculares = ritmos que se "contrarrestan" (producto de pendientes −1).',
    strategy: [
      'Para graficar, marcá b en el eje y (punto de partida) y desde ahí usá la pendiente como subida/avance.',
      'Para hallar m con dos puntos, restá las y y dividí por la resta de las x en el mismo orden.',
      'Para hallar la ecuación desde datos: obtené m primero, luego despejá b sustituyendo un punto.',
      'En problemas reales, identificá el valor inicial (b) y el ritmo de cambio (m).',
    ],
    connections: [
      'Es un caso particular del concepto de función: la regla f(x) = mx + b.',
      'Cada ecuación de un sistema de dos incógnitas es una recta; resolver el sistema es cruzarlas.',
      'La pendiente constante es la semilla del concepto de derivada en el cálculo.',
    ],
    masteryCheck: [
      '¿Qué representa físicamente la pendiente en el problema del taxi (y = 200 + 150x)?',
      '¿Por qué una recta con m = 0 es horizontal y una con b = 0 pasa por el origen?',
      '¿Podés hallar la ecuación de la recta que pasa por (1,3) y (3,7) sin dudar del orden de la resta?',
    ],
  },
  {
    topicId: 'funcion-cuadratica',
    summary:
      'La función cuadrática tiene la forma y = ax² + bx + c y su gráfica es una parábola. El signo de a define si abre hacia arriba (a>0) o abajo (a<0), y el vértice es su punto máximo o mínimo.',
    keyPoints: [
      'Forma: y = ax² + bx + c, con a ≠ 0',
      'Gráfica: parábola. a > 0 abre hacia arriba (mínimo), a < 0 hacia abajo (máximo)',
      'Vértice en x = −b/(2a); es el punto más alto o más bajo',
      'Raíces (cortes con eje x): donde ax² + bx + c = 0',
      'Eje de simetría: la recta vertical x = −b/(2a) que parte la parábola en dos',
    ],
    formula: 'y = ax^2 + bx + c, \\quad x_{v} = \\frac{-b}{2a}',
    extendedExplanation:
      'La función cuadrática aparece en todo lo que tiene que ver con áreas, trayectorias de proyectiles y optimización. Su gráfica, la parábola, es una curva simétrica con un punto de quiebre: el vértice. A diferencia de la recta (ritmo constante), la parábola cambia su ritmo: acelera o frena, por eso se curva.\n\nEl coeficiente a es el que manda sobre la forma. Si a es positivo, la parábola abre hacia arriba como un tazón y tiene un punto MÍNIMO. Si a es negativo, abre hacia abajo como una cúpula y tiene un punto MÁXIMO. Cuanto más grande es |a|, más cerrada y angosta es la parábola. El vértice, ubicado en x = −b/(2a), es ese punto extremo, y encontrarlo resuelve la mayoría de los problemas de optimización ("¿cuál es la ganancia máxima?", "¿la altura máxima del proyectil?").\n\nLas raíces son los valores de x donde la parábola toca el eje horizontal, es decir donde y = 0. Se hallan resolviendo la ecuación cuadrática ax² + bx + c = 0, por factorización o con la fórmula general. Una parábola puede cortar el eje x en dos puntos, en uno solo (vértice sobre el eje) o en ninguno (flota entera por encima o por debajo). El eje de simetría, que pasa por el vértice, garantiza que las dos raíces están a igual distancia de él.',
    commonErrors: [
      'Creer que a solo estira la parábola: su SIGNO decide si abre hacia arriba o hacia abajo.',
      'Ubicar el vértice en x = b/(2a) sin el signo negativo: es x = −b/(2a).',
      'Confundir raíces (cortes con eje x, y=0) con la ordenada al origen (corte con eje y, x=0, que vale c).',
    ],
    intuition:
      'La parábola es la firma visual del cambio ACELERADO. Mientras la recta avanza a paso firme, la parábola cambia su propio ritmo, y por eso se curva y tiene un punto de retorno: el vértice. Ese vértice es el corazón del tema, porque es donde la función alcanza su valor extremo — el mínimo costo, la máxima ganancia, la altura tope del proyectil. Casi todo problema de optimización de secundaria se reduce a encontrar un vértice.\n\nEl maestro lee la ecuación cuadrática como un retrato: el signo de a le dice si busca un máximo o un mínimo, −b/(2a) le da dónde ocurre, y c le dice dónde arranca en el eje y. La simetría es su aliada: sabe que la parábola es un espejo alrededor del eje que pasa por el vértice, así que con la mitad de la información reconstruye el resto.',
    strategy: [
      'Mirá el signo de a: positivo → abre arriba (mínimo); negativo → abre abajo (máximo).',
      'Calculá la coordenada x del vértice con −b/(2a), luego sustituí para obtener la y del vértice.',
      'Para las raíces, resolvé ax²+bx+c=0 por factorización si es simple, o con la fórmula general.',
      'La ordenada al origen es c (valor en x=0); usala para ubicar rápido el corte con el eje y.',
    ],
    connections: [
      'Sus raíces se hallan resolviendo una ecuación de segundo grado (tema del grupo álgebra avanzada).',
      'Desarrollar (x+h)² usa productos notables; completar cuadrados conecta con el vértice.',
      'Es un caso del concepto de función, un escalón más complejo que la función lineal.',
    ],
    masteryCheck: [
      '¿Cómo sabés, solo mirando la ecuación, si la parábola tiene un máximo o un mínimo?',
      '¿Por qué el vértice está en x = −b/(2a) y qué representa en un problema de optimización?',
      '¿Cuál es la diferencia entre una raíz y la ordenada al origen de una cuadrática?',
    ],
  },
  {
    topicId: 'progresiones-aritmeticas',
    summary:
      'Una progresión aritmética es una sucesión donde cada término se obtiene sumando una cantidad fija (la diferencia d) al anterior. Su término general y la suma de sus términos siguen fórmulas directas.',
    keyPoints: [
      'Diferencia común d: aₙ − aₙ₋₁ es constante (se SUMA lo mismo cada paso)',
      'Término general: aₙ = a₁ + (n − 1)·d',
      'Suma de n términos: Sₙ = n·(a₁ + aₙ)/2',
      'Interpretación: es una función lineal sobre los naturales (crecimiento constante)',
      'd > 0 crece, d < 0 decrece, d = 0 es constante',
    ],
    formula: 'a_n = a_1 + (n-1)d, \\quad S_n = \\frac{n(a_1 + a_n)}{2}',
    extendedExplanation:
      'Una progresión aritmética es lo lineal aplicado a pasos enteros: en vez de una recta continua, tenés una escalera donde cada escalón sube lo mismo. Esa cantidad fija que se suma en cada paso es la diferencia común d. En 3, 7, 11, 15… la diferencia es 4: cada término es el anterior más 4.\n\nEl término general aₙ = a₁ + (n−1)·d es una fórmula-atajo genial: te permite saltar directo al término número 100 sin escribir los 99 anteriores. La lógica es simple: para llegar al término n desde el primero, hay que dar (n−1) pasos, y cada paso suma d. Por eso multiplicamos (n−1) por d y lo agregamos al inicio a₁.\n\nLa fórmula de la suma tiene una historia hermosa: se cuenta que Gauss, de niño, sumó 1+2+…+100 en segundos al notar que el primero más el último (1+100=101) es igual al segundo más el penúltimo (2+99=101), y así. Hay n/2 de esos pares, cada uno vale (a₁+aₙ). Por eso Sₙ = n·(a₁+aₙ)/2: es emparejar los extremos hacia adentro. Entender de dónde sale la fórmula la vuelve imposible de olvidar.',
    commonErrors: [
      'Usar aₙ = a₁ + n·d en vez de a₁ + (n−1)·d: son (n−1) pasos, no n.',
      'Confundir la diferencia d (se suma) con la razón de una progresión geométrica (se multiplica).',
      'Calcular la suma sin dividir por 2, o sin usar el último término correcto.',
    ],
    intuition:
      'Una progresión aritmética ES una función lineal disfrazada: su dominio son los naturales (1, 2, 3…) y su "pendiente" es la diferencia d. Ver esta conexión lo cambia todo — todo lo que sabés de rectas se traslada a las sucesiones. El término general aₙ = a₁ + (n−1)d es literalmente y = mx + b adaptado a pasos enteros.\n\nEl golpe maestro es el truco de Gauss para la suma: emparejar el primero con el último, el segundo con el penúltimo, y notar que todos los pares valen lo mismo. No es una fórmula que caiga del cielo; es una idea visual que podés reconstruir siempre. El maestro nunca memoriza Sₙ ciegamente: la re-deriva emparejando extremos cuando le hace falta.',
    strategy: [
      'Identificá a₁ (primer término) y d (restá dos términos consecutivos).',
      'Para un término lejano, usá aₙ = a₁ + (n−1)d; contá bien los pasos: n−1, no n.',
      'Para la suma, hallá primero el último término aₙ, luego aplicá Sₙ = n(a₁+aₙ)/2.',
      'Si dudás de la fórmula de suma, reconstruila emparejando primero+último (idea de Gauss).',
    ],
    connections: [
      'Es una función lineal restringida a los naturales: d hace de pendiente, a₁ del punto inicial.',
      'La suma Sₙ generaliza el truco de Gauss; su lógica reaparece en series del cálculo.',
      'Contrasta con la progresión geométrica (siguiente tema): sumar d vs. multiplicar por r.',
    ],
    masteryCheck: [
      '¿Por qué el término general usa (n−1)·d y no n·d?',
      '¿Podés explicar el truco de Gauss que justifica la fórmula de la suma?',
      '¿En qué sentido una progresión aritmética es "una recta sobre los naturales"?',
    ],
  },
  {
    topicId: 'progresiones-geometricas',
    summary:
      'Una progresión geométrica es una sucesión donde cada término se obtiene multiplicando el anterior por una cantidad fija (la razón r). Modela el crecimiento (o decrecimiento) exponencial, como el interés compuesto.',
    keyPoints: [
      'Razón común r: aₙ / aₙ₋₁ es constante (se MULTIPLICA por lo mismo cada paso)',
      'Término general: aₙ = a₁ · r^(n−1)',
      'Suma de n términos: Sₙ = a₁·(rⁿ − 1)/(r − 1), con r ≠ 1',
      'Interpretación: crecimiento exponencial (r>1) o decrecimiento (0<r<1)',
      'Si |r| < 1, la suma infinita converge: S∞ = a₁/(1 − r)',
    ],
    formula: 'a_n = a_1 \\cdot r^{n-1}, \\quad S_n = \\frac{a_1(r^n - 1)}{r - 1}',
    extendedExplanation:
      'Si la progresión aritmética es una escalera de escalones iguales, la geométrica es una rampa que se empina cada vez más: en vez de SUMAR lo mismo, MULTIPLICA por lo mismo en cada paso. En 2, 6, 18, 54… la razón es 3: cada término es el anterior por 3. Ese "multiplicar en cada paso" es la firma del crecimiento exponencial, el más veloz de todos.\n\nEl término general aₙ = a₁·r^(n−1) sigue la misma lógica de pasos que la aritmética, pero con potencias: para llegar al término n desde el primero hay (n−1) pasos, y cada paso multiplica por r, así que multiplicamos por r^(n−1). El exponente (n−1) tiene la misma justificación que allá: son los pasos dados.\n\nLa progresión geométrica explica fenómenos poderosos del mundo real: el interés compuesto (tu dinero se multiplica por (1+i) cada período), la propagación de un virus, la desintegración radiactiva (r < 1). El caso más asombroso es la suma infinita cuando |r| < 1: aunque sumes infinitos términos, el total es finito. Sumar 1 + 1/2 + 1/4 + 1/8 + … da exactamente 2. Cada término aporta cada vez menos, y la suma se acerca a un límite sin superarlo jamás. Esa es la puerta de entrada al concepto de límite.',
    commonErrors: [
      'Confundir razón r (se multiplica) con diferencia d (se suma) de la aritmética.',
      'Usar aₙ = a₁·rⁿ en vez de a₁·r^(n−1): son (n−1) multiplicaciones desde el primero.',
      'Aplicar la fórmula de suma finita con r = 1 (división por cero): si r = 1, Sₙ = n·a₁.',
    ],
    intuition:
      'La diferencia entre aritmética y geométrica es la diferencia entre SUMAR y MULTIPLICAR repetidamente — y esa distinción produce dos mundos completamente distintos. Sumar da crecimiento lineal (lento, predecible); multiplicar da crecimiento exponencial (explosivo). El maestro reconoce al instante cuál es cuál preguntando: "¿de un término al siguiente sumo o multiplico?".\n\nLo más profundo del tema es la suma infinita convergente. Que sumar infinitos números positivos dé un total FINITO desafía la intuición, pero es real: si cada aporte es una fracción del anterior (|r|<1), los términos se achican tan rápido que nunca llegan a superar cierto techo. Comprender 1+1/2+1/4+…=2 no es un truco: es asomarse por primera vez al infinito controlado, la idea que funda todo el cálculo.',
    strategy: [
      'Identificá a₁ (primer término) y r (dividí dos términos consecutivos).',
      'Para un término lejano, usá aₙ = a₁·r^(n−1); el exponente son los pasos (n−1).',
      'Para la suma finita, aplicá Sₙ = a₁(rⁿ−1)/(r−1); si r = 1, la suma es simplemente n·a₁.',
      'Si |r| < 1 y te piden la suma infinita, usá S∞ = a₁/(1−r).',
    ],
    connections: [
      'Es a la potenciación lo que la aritmética es a la multiplicación: crecimiento por factor constante.',
      'El término general usa r^(n−1), aplicación directa de la potenciación ya estudiada.',
      'La suma infinita convergente (|r|<1) es la primera aparición del concepto de límite del cálculo.',
    ],
    masteryCheck: [
      '¿Cuál es la diferencia esencial entre una progresión aritmética y una geométrica?',
      '¿Por qué el término general usa r^(n−1) y no rⁿ?',
      '¿Cómo puede una suma de infinitos términos positivos dar un resultado finito?',
    ],
  },
];

export const FUNCIONES_PROGRESIONES_WORKED_EXAMPLES: WorkedExample[] = [
  // ── concepto-funcion ─────────────────────────────────────────────────────────
  {
    id: 'concepto-funcion-ex1',
    topicId: 'concepto-funcion',
    problem: 'Dada f(x) = 2x² − 3, calculá f(2) y f(−1)',
    katexExpression: 'f(x) = 2x^2 - 3',
    steps: [
      {
        explanation: 'Para f(2), sustituimos cada x por 2 entre paréntesis',
        expression: 'f(2) = 2(2)^2 - 3 = 2 \\cdot 4 - 3 = 5',
        conceptRef: 'Notación f(x)',
      },
      {
        explanation: 'Para f(−1), sustituimos cada x por −1',
        expression: 'f(-1) = 2(-1)^2 - 3 = 2 \\cdot 1 - 3 = -1',
        conceptRef: 'Notación f(x)',
      },
    ],
    conclusion: 'f(2) = 5 y f(−1) = −1',
  },
  {
    id: 'concepto-funcion-ex2',
    topicId: 'concepto-funcion',
    problem: 'Hallá el dominio de f(x) = 1/(x − 4)',
    katexExpression: 'f(x) = \\frac{1}{x - 4}',
    steps: [
      {
        explanation: 'Buscamos qué valores prohíben la regla: el denominador no puede ser cero',
        expression: 'x - 4 \\neq 0',
        conceptRef: 'Dominio',
      },
      {
        explanation: 'Despejamos el valor prohibido',
        expression: 'x \\neq 4',
      },
    ],
    conclusion: 'Dominio: todos los reales excepto x = 4',
  },

  // ── funcion-lineal ───────────────────────────────────────────────────────────
  {
    id: 'funcion-lineal-ex1',
    topicId: 'funcion-lineal',
    problem: 'Hallá la pendiente de la recta que pasa por (1, 3) y (4, 12)',
    katexExpression: 'A(1,3), \\quad B(4,12)',
    steps: [
      {
        explanation: 'La pendiente es la variación de y sobre la variación de x',
        expression: 'm = \\frac{y_2 - y_1}{x_2 - x_1} = \\frac{12 - 3}{4 - 1}',
        conceptRef: 'Pendiente',
      },
      {
        explanation: 'Calculamos',
        expression: 'm = \\frac{9}{3} = 3',
      },
    ],
    conclusion: 'La pendiente es m = 3',
  },
  {
    id: 'funcion-lineal-ex2',
    topicId: 'funcion-lineal',
    problem: 'Hallá la ecuación de la recta con pendiente 2 que pasa por (3, 5)',
    katexExpression: 'm = 2, \\quad P(3,5)',
    steps: [
      {
        explanation: 'Partimos de y = mx + b con m = 2',
        expression: 'y = 2x + b',
        conceptRef: 'Forma',
      },
      {
        explanation: 'Sustituimos el punto (3, 5) para hallar b',
        expression: '5 = 2(3) + b \\implies 5 = 6 + b \\implies b = -1',
        conceptRef: 'Ordenada al origen',
      },
    ],
    conclusion: 'La ecuación es y = 2x − 1',
  },

  // ── funcion-cuadratica ───────────────────────────────────────────────────────
  {
    id: 'funcion-cuadratica-ex1',
    topicId: 'funcion-cuadratica',
    problem: 'Hallá el vértice de la parábola y = x² − 6x + 5',
    katexExpression: 'y = x^2 - 6x + 5',
    steps: [
      {
        explanation: 'Identificamos a = 1, b = −6. La x del vértice es −b/(2a)',
        expression: 'x_v = \\frac{-(-6)}{2(1)} = \\frac{6}{2} = 3',
        conceptRef: 'Vértice en x = −b/(2a)',
      },
      {
        explanation: 'Sustituimos x = 3 para hallar la y del vértice',
        expression: 'y_v = 3^2 - 6(3) + 5 = 9 - 18 + 5 = -4',
      },
    ],
    conclusion: 'El vértice es (3, −4), un mínimo porque a > 0',
  },
  {
    id: 'funcion-cuadratica-ex2',
    topicId: 'funcion-cuadratica',
    problem: 'Hallá las raíces de y = x² − 5x + 6',
    katexExpression: 'y = x^2 - 5x + 6',
    steps: [
      {
        explanation: 'Las raíces están donde y = 0. Factorizamos el trinomio',
        expression: 'x^2 - 5x + 6 = (x - 2)(x - 3) = 0',
        conceptRef: 'Raíces',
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
    conclusion: 'Las raíces son x = 2 y x = 3',
  },

  // ── progresiones-aritmeticas ─────────────────────────────────────────────────
  {
    id: 'progresiones-aritmeticas-ex1',
    topicId: 'progresiones-aritmeticas',
    problem: 'En la progresión 3, 7, 11, 15, … hallá el término número 20',
    katexExpression: '3, 7, 11, 15, \\ldots',
    steps: [
      {
        explanation: 'Identificamos a₁ = 3 y la diferencia d = 7 − 3 = 4',
        expression: 'a_1 = 3, \\quad d = 4',
        conceptRef: 'Diferencia común d',
      },
      {
        explanation: 'Aplicamos el término general con n = 20',
        expression: 'a_{20} = 3 + (20 - 1) \\cdot 4',
        conceptRef: 'Término general',
      },
      {
        explanation: 'Calculamos',
        expression: 'a_{20} = 3 + 19 \\cdot 4 = 3 + 76 = 79',
      },
    ],
    conclusion: 'El término número 20 es 79',
  },
  {
    id: 'progresiones-aritmeticas-ex2',
    topicId: 'progresiones-aritmeticas',
    problem: 'Calculá la suma de los primeros 10 términos de 2, 5, 8, 11, …',
    katexExpression: '2, 5, 8, 11, \\ldots',
    steps: [
      {
        explanation: 'a₁ = 2, d = 3. Primero hallamos el término 10',
        expression: 'a_{10} = 2 + (10 - 1) \\cdot 3 = 2 + 27 = 29',
        conceptRef: 'Término general',
      },
      {
        explanation: 'Aplicamos la fórmula de la suma con emparejamiento de extremos',
        expression: 'S_{10} = \\frac{10(a_1 + a_{10})}{2} = \\frac{10(2 + 29)}{2}',
        conceptRef: 'Suma de n términos',
      },
      {
        explanation: 'Calculamos',
        expression: 'S_{10} = \\frac{10 \\cdot 31}{2} = 155',
      },
    ],
    conclusion: 'La suma de los primeros 10 términos es 155',
  },

  // ── progresiones-geometricas ─────────────────────────────────────────────────
  {
    id: 'progresiones-geometricas-ex1',
    topicId: 'progresiones-geometricas',
    problem: 'En la progresión 2, 6, 18, 54, … hallá el término número 6',
    katexExpression: '2, 6, 18, 54, \\ldots',
    steps: [
      {
        explanation: 'Identificamos a₁ = 2 y la razón r = 6 ÷ 2 = 3',
        expression: 'a_1 = 2, \\quad r = 3',
        conceptRef: 'Razón común r',
      },
      {
        explanation: 'Aplicamos el término general con n = 6',
        expression: 'a_6 = 2 \\cdot 3^{6-1} = 2 \\cdot 3^5',
        conceptRef: 'Término general',
      },
      {
        explanation: 'Calculamos: 3⁵ = 243',
        expression: 'a_6 = 2 \\cdot 243 = 486',
      },
    ],
    conclusion: 'El término número 6 es 486',
  },
  {
    id: 'progresiones-geometricas-ex2',
    topicId: 'progresiones-geometricas',
    problem: 'Calculá la suma infinita de 1 + 1/2 + 1/4 + 1/8 + …',
    katexExpression: '1 + \\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\ldots',
    steps: [
      {
        explanation: 'a₁ = 1 y la razón r = 1/2. Como |r| < 1, la suma infinita converge',
        expression: 'a_1 = 1, \\quad r = \\tfrac{1}{2}, \\quad |r| < 1',
        conceptRef: 'Si |r| < 1, la suma infinita converge',
      },
      {
        explanation: 'Aplicamos la fórmula de la suma infinita S∞ = a₁/(1 − r)',
        expression: 'S_\\infty = \\frac{1}{1 - \\tfrac{1}{2}} = \\frac{1}{\\tfrac{1}{2}}',
        conceptRef: 'Suma de n términos',
      },
      {
        explanation: 'Calculamos',
        expression: 'S_\\infty = 2',
      },
    ],
    conclusion: 'La suma infinita es exactamente 2',
  },
];
