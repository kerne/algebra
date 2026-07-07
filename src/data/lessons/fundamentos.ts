// conceptRef labeling convention: short stable Spanish terms ≤ 30 chars
// Use canonical key-point names as conceptRef values in worked example steps.
import type { LessonConcept, WorkedExample } from '@/types';

export const FUNDAMENTOS_CONCEPTS: LessonConcept[] = [
  {
    topicId: 'aritmetica-algebra',
    summary:
      'El álgebra extiende la aritmética usando letras (variables) para representar números desconocidos o que pueden cambiar. Una expresión algebraica combina variables, constantes y operaciones sin signo de igualdad.',
    keyPoints: [
      'Variable: letra que representa un valor desconocido (x, y, a…)',
      'Constante: valor fijo que no cambia (3, −7, π…)',
      'Coeficiente: factor numérico delante de una variable (en 5x el coeficiente es 5)',
      'Término: parte separada por + o − (3x², −5x y 7 son los tres términos de 3x² − 5x + 7)',
      'Grado: la suma de los exponentes de las variables en un término',
    ],
    formula: 'a^n \\cdot a^m = a^{n+m}',
    extendedExplanation:
      'La aritmética trabaja con números concretos: 3 + 5, 12 × 7. El álgebra da el siguiente paso y permite trabajar con cantidades que todavía no conocemos. En lugar de escribir "un número más cinco igual a ocho", escribimos x + 5 = 8. Esa x es un marcador de lugar — una caja vacía que puede ser cualquier número.\n\nEsta generalización es poderosa porque una sola ecuación algebraica describe infinitas situaciones numéricas. La fórmula del área de un rectángulo A = l × a funciona para cualquier largo y ancho. Sin variables, habría que memorizar miles de casos particulares.\n\nEl grado de un monomio indica cuántas veces se multiplica la variable por sí misma. En 4x³, la x aparece tres veces como factor. Esto determina el comportamiento de la expresión: los términos de mayor grado dominan para valores grandes de x.',
    commonErrors: [
      'Confundir coeficiente con exponente: en 5x³, el coeficiente es 5 y el exponente es 3.',
      'Creer que x siempre vale 0 porque "parece vacío". x es un valor desconocido, no necesariamente cero.',
      'Sumar términos con diferente parte literal: 3x + 2y no puede simplificarse a 5xy.',
    ],
    intuition:
      'La idea que separa a quien "hace cuentas" de quien "entiende álgebra" es esta: una variable no es un número que todavía no conocés — es un número que representa TODOS los valores posibles a la vez. Cuando escribís 2x, no estás esperando que aparezca un número; estás describiendo una relación (el doble de algo) que vale igual sea ese algo 3, 100 o −7.\n\nPor eso el álgebra es tan poderosa: una sola línea captura infinitos casos aritméticos. El maestro del álgebra lee 3x² − 5x + 7 no como un acertijo con respuesta escondida, sino como una máquina: le metés un valor de x y te devuelve un número. Esa lectura "funcional" es la que después hace naturales las funciones, las gráficas y el cálculo.',
    strategy: [
      'Ante una expresión, primero clasificá cada parte: ¿es variable, constante, coeficiente o término? Esto ordena todo lo demás.',
      'Para hallar el grado de un término, sumá los exponentes de TODAS sus variables (una variable sin exponente visible tiene exponente 1).',
      'Para evaluar, sustituí el valor entre paréntesis y respetá el orden de operaciones (potencias antes que productos, productos antes que sumas).',
      'Si te piden simplificar y hay letras distintas, recordá: solo se combinan términos con idéntica parte literal.',
    ],
    connections: [
      'Es la base de TODO: sin dominar variable, término y grado, la suma algebraica y la factorización se vuelven memorización ciega.',
      'El grado de un término anticipa el comportamiento de las funciones polinómicas: el término de mayor grado domina cuando x crece.',
      'La propiedad de exponentes aⁿ·aᵐ = aⁿ⁺ᵐ que aparece acá reaparece idéntica en potencias, radicales y notación científica.',
    ],
    masteryCheck: [
      '¿Podés explicar con tus palabras por qué 3x + 2y NO es 5xy, usando una analogía que no sean manzanas?',
      '¿Sabrías decir el grado de 4x³y²z sin dudar, y por qué z cuenta como exponente 1?',
      'Si te dan una expresión y un valor de x, ¿podés predecir si el resultado será grande o chico solo mirando el término de mayor grado?',
    ],
  },
  {
    topicId: 'suma-algebraica',
    summary:
      'La suma algebraica consiste en combinar términos semejantes (misma parte literal con los mismos exponentes). Solo se suman o restan los coeficientes; la parte literal no cambia.',
    keyPoints: [
      'Términos semejantes: tienen exactamente la misma parte literal (3x y −7x son semejantes)',
      'Solo se opera el coeficiente: 3x + 5x = 8x',
      'Términos distintos no se pueden combinar: 2x + 3y ≠ 5xy',
      'El signo delante de un paréntesis afecta a todos los términos internos',
      'Sumar polinomios: agrupar semejantes y operar coeficientes',
    ],
    formula: '3x^2 - 5x + 7x^2 + 2x = 10x^2 - 3x',
    extendedExplanation:
      'Imaginate que x representa una manzana. Entonces 3x son tres manzanas y 5x son cinco manzanas. Sumarlas da ocho manzanas: 3x + 5x = 8x. Pero si tenés 3 manzanas (3x) y 2 naranjas (2y), no podés decir que tenés 5 "manzanas-naranjas": son objetos distintos y no se combinan.\n\nEsta analogía explica por qué solo se pueden sumar términos semejantes. La parte literal (x, x², xy…) determina de qué "tipo" es el término. Sumar tipos diferentes sería como mezclar unidades incompatibles.\n\nCuando un signo negativo precede a un paréntesis, actúa como un "multiplicador −1" sobre cada término adentro. Esto es equivalente a la propiedad distributiva: −(3x − 2) = −3x + 2. Olvidarlo es uno de los errores más frecuentes en álgebra.',
    commonErrors: [
      'Olvidar distribuir el signo negativo al abrir paréntesis: −(3x − 2) ≠ −3x − 2.',
      'Combinar términos no semejantes: 2x² + 3x no puede simplificarse a 5x³.',
      'Cambiar la parte literal al sumar coeficientes: 4x + 3x ≠ 7x² (la x no cambia).',
    ],
    intuition:
      'Sumar en álgebra es contar objetos del mismo tipo. La parte literal (x, x², xy…) es la "unidad" del término, como decir "metros" o "kilos". Nunca sumarías 3 metros + 2 kilos y dirías 5 de algo — son magnitudes incompatibles. Con x y x² pasa lo mismo: son unidades distintas porque representan cosas distintas (x es una longitud, x² es un área, hablando geométricamente).\n\nEl salto de maestría es dejar de ver la suma algebraica como una regla ("solo términos semejantes") y verla como lo que realmente es: agrupar lo comparable y respetar lo incomparable. Una vez que lo sentís así, nunca más vas a "simplificar" 2x + 3y.',
    strategy: [
      'Primero destruí los paréntesis: si hay un − adelante, cambiá el signo de CADA término interno antes de seguir.',
      'Después etiquetá mentalmente cada término por su parte literal (los x² juntos, los x juntos, los números juntos).',
      'Sumá solo los coeficientes dentro de cada grupo; la parte literal se copia sin tocar.',
      'Ordená el resultado de mayor a menor grado: es la forma estándar que espera todo lo que viene después.',
    ],
    connections: [
      'El signo distribuido sobre paréntesis es un caso particular de la propiedad distributiva que vas a formalizar en Multiplicación.',
      'Agrupar términos semejantes es exactamente el último paso de toda multiplicación de polinomios y de todo producto notable.',
      'Es el motor de la resolución de ecuaciones: "transponer términos" es sumar el opuesto a ambos lados.',
    ],
    masteryCheck: [
      '¿Por qué −(3x − 2) da −3x + 2 y no −3x − 2? ¿Podés justificarlo con la propiedad distributiva?',
      '¿Podés explicar, sin usar la palabra "regla", por qué x y x² no se suman?',
      'Si te dan tres polinomios para sumar, ¿tenés un orden fijo de ataque que nunca falla?',
    ],
  },
  {
    topicId: 'multiplicacion',
    summary:
      'La multiplicación algebraica usa la propiedad distributiva para multiplicar un monomio por un polinomio, o un polinomio por otro. Cada término del primero multiplica a cada término del segundo.',
    keyPoints: [
      'Propiedad distributiva: a(b + c) = ab + ac',
      'Multiplicar monomios: se multiplican coeficientes y se suman exponentes',
      'Multiplicar polinomios: cada término × cada término (método FOIL para binomios)',
      'Los signos siguen la regla: (−)(−) = (+), (+)(−) = (−)',
      'El grado del resultado es la suma de los grados de los factores',
    ],
    formula: '(a+b)(c+d) = ac + ad + bc + bd',
    extendedExplanation:
      'La propiedad distributiva es el corazón de toda la multiplicación algebraica. Cuando multiplicamos a(b + c), estamos diciendo: "a veces cada parte de (b + c)". Es la misma lógica que 3 × 52 = 3 × 50 + 3 × 2. El álgebra generaliza eso a cualquier expresión.\n\nEl método FOIL (Primeros, Externos, Internos, Últimos) es simplemente una forma de recordar que en (a+b)(c+d) hay exactamente cuatro productos que se deben realizar: cada término del primer binomio multiplica a cada término del segundo. FOIL garantiza que ningún producto se salte.\n\nEl grado del producto es siempre la suma de los grados de los factores. Si multiplicamos un polinomio de grado 2 por uno de grado 3, el resultado tiene grado 5. Esto permite anticipar el grado del resultado antes de hacer la cuenta.',
    commonErrors: [
      'Aplicar FOIL solo a los primeros términos y olvidar los demás: (x+3)(x+4) ≠ x² + 12.',
      'Sumar exponentes al multiplicar coeficientes: 3x² · 2x³ = 6x⁵ (los exponentes se suman, no los coeficientes).',
      'Error de signos: (−2x)(−3x) = +6x² (negativo × negativo = positivo).',
    ],
    intuition:
      'La propiedad distributiva no es una regla arbitraria: es el ÁREA de un rectángulo. Si dibujás un rectángulo de lados (a+b) y (c+d) y lo cortás en cuatro rectángulos más chicos, esos cuatro pedazos son ac, ad, bc y bd. Su suma es el área total. Eso es exactamente FOIL. Cuando lo "ves" como un área, jamás vas a olvidar un término, porque olvidarlo sería dejar un pedazo del rectángulo sin contar.\n\nEl maestro multiplica polinomios sin miedo porque entiende que solo está repartiendo: cada término del primero le da la mano a cada término del segundo. No hay magia ni truco; hay un reparto exhaustivo y prolijo.',
    strategy: [
      'Monomio × polinomio: distribuí el monomio a cada término (coeficientes se multiplican, exponentes de la misma base se suman).',
      'Binomio × binomio: usá FOIL (4 productos) o pensalo como el área de un rectángulo 2×2.',
      'Polinomio grande × polinomio grande: hacé una tabla — filas = términos del primero, columnas = términos del segundo — y llená cada celda.',
      'Al final SIEMPRE agrupá términos semejantes; ese es el paso donde se limpia el resultado.',
    ],
    connections: [
      'Es la operación INVERSA de la factorización: multiplicar arma, factorizar desarma. Verificar una factorización = volver a multiplicar.',
      'Los productos notables son atajos de esta multiplicación para patrones que se repiten mucho.',
      'La regla "exponentes se suman al multiplicar" viene directo de Aritmética y Álgebra y reaparece en Potencias.',
    ],
    masteryCheck: [
      '¿Podés dibujar por qué (a+b)(c+d) = ac+ad+bc+bd usando un rectángulo?',
      '¿Sabés multiplicar un trinomio por un binomio sin perder ningún término? ¿Cuántos productos deberían salir?',
      '¿Por qué al multiplicar 3x²·2x³ los coeficientes se multiplican pero los exponentes se suman?',
    ],
  },
  {
    topicId: 'division',
    summary:
      'La división algebraica invierte la multiplicación. Al dividir monomios se dividen coeficientes y se restan exponentes. La división de polinomios usa un proceso similar a la división larga numérica.',
    keyPoints: [
      'División de monomios: dividir coeficientes, restar exponentes de cada variable',
      'Condición: el exponente del numerador ≥ exponente del denominador',
      'División larga de polinomios: dividir, multiplicar, restar, bajar (repetir)',
      'El cociente tiene grado = grado dividendo − grado divisor',
      'Si el resto es cero, el divisor es factor del dividendo',
    ],
    formula: '\\frac{a^m}{a^n} = a^{m-n}',
    extendedExplanation:
      'Dividir monomios es la operación inversa de multiplicarlos. Si al multiplicar sumamos exponentes (x² · x³ = x⁵), al dividir los restamos (x⁵ ÷ x² = x³). Esta simetría hace que no haya que memorizar una regla nueva: es solo deshacer lo que la multiplicación hace.\n\nLa división larga de polinomios sigue exactamente el mismo algoritmo que la división larga numérica: dividir el término de mayor grado, multiplicar, restar y "bajar" el siguiente término. La clave es mantener los polinomios ordenados de mayor a menor grado y no saltarse ningún término (si falta algún grado, se escribe con coeficiente 0).\n\nCuando el resto es cero, el divisor es factor del dividendo. Esto conecta la división con la factorización: (x² + 5x + 6) ÷ (x + 2) = x + 3 significa que x² + 5x + 6 = (x + 2)(x + 3).',
    commonErrors: [
      'Restar exponentes en el denominador en lugar de restarlos: a⁵ ÷ a² = a³ (no a⁷).',
      'Olvidar colocar términos con coeficiente 0 cuando falta un grado en el dividendo.',
      'Dividir solo el primer término y no completar el algoritmo.',
    ],
    intuition:
      'Dividir es preguntar "¿cuántas veces entra?". a⁵ ÷ a² pregunta cuántos a² caben en a⁵: como a⁵ = a²·a³, la respuesta es a³. No hay regla nueva que memorizar — es la multiplicación mirada al revés. Por eso sumar al multiplicar y restar al dividir son la MISMA idea vista desde dos lados.\n\nCon polinomios, la división larga da miedo hasta que ves que es idéntica a la división que hacés con números desde la primaria: dividir, multiplicar, restar, bajar. El maestro no memoriza el algoritmo; reconoce que es el mismo baile de siempre, solo que con letras. Y cuando el resto da cero, siente algo importante: acaba de encontrar un FACTOR.',
    strategy: [
      'Monomios: dividí coeficientes y restá exponentes de cada base por separado.',
      'Antes de la división larga, ordená el dividendo de mayor a menor grado y completá con coeficiente 0 los grados que falten.',
      'Repetí el ciclo: dividí el término líder, multiplicá por el divisor, restá, bajá el siguiente término.',
      'Si el resto llega a 0, el divisor es factor del dividendo — anotá ese hallazgo, te sirve para factorizar.',
    ],
    connections: [
      'Resto cero conecta división con factorización: (x²+5x+6)÷(x+2)=x+3 significa x²+5x+6=(x+2)(x+3).',
      'Es la operación inversa de la multiplicación de polinomios, igual que restar es inversa de sumar.',
      'La resta de exponentes prepara el terreno para exponentes negativos y fracciones algebraicas.',
    ],
    masteryCheck: [
      '¿Por qué hay que "completar con ceros" los grados que faltan antes de dividir polinomios?',
      'Si al dividir dos polinomios el resto es cero, ¿qué acabás de descubrir sobre el divisor?',
      '¿Podés explicar por qué a⁵÷a²=a³ sin decir "es la regla", usando el significado de dividir?',
    ],
  },
  {
    topicId: 'productos-notables',
    summary:
      'Los productos notables son multiplicaciones de binomios que siguen patrones fijos y permiten obtener el resultado de forma directa sin multiplicar término a término.',
    keyPoints: [
      '(a + b)² = a² + 2ab + b² — cuadrado de suma',
      '(a − b)² = a² − 2ab + b² — cuadrado de diferencia',
      '(a + b)(a − b) = a² − b² — diferencia de cuadrados (producto de suma por diferencia)',
      'El término medio es siempre el doble producto cruzado 2ab',
      'Reconocer el patrón evita errores como (a + b)² ≠ a² + b²',
    ],
    formula: '(a \\pm b)^2 = a^2 \\pm 2ab + b^2',
    extendedExplanation:
      'Los productos notables son atajos. En lugar de multiplicar cada término por cada término cada vez, podemos reconocer el patrón y escribir el resultado directamente. Son "notables" precisamente porque aparecen tan frecuentemente que vale la pena memorizar sus formas.\n\nEl error más clásico del álgebra es (a + b)² = a² + b². ¿Por qué es incorrecto? Porque al elevar al cuadrado un binomio, estás multiplicando (a + b)(a + b), y el método FOIL genera cuatro términos: a², ab, ab, b². Los dos términos del medio se combinan en el famoso término cruzado 2ab que nunca debe olvidarse.\n\nLa diferencia de cuadrados (a + b)(a − b) = a² − b² es especialmente útil porque permite factorizar expresiones que parecen irreducibles. Cada vez que veas la diferencia de dos cuadrados perfectos, podés factorizar inmediatamente.',
    commonErrors: [
      '(a + b)² = a² + b²: el término cruzado 2ab siempre debe incluirse.',
      'Confundir el signo en (a − b)²: el término b² siempre es positivo aunque b tenga signo negativo.',
      'No reconocer a² − b² como diferencia de cuadrados cuando a o b son expresiones compuestas.',
    ],
    intuition:
      '(a+b)² es LITERALMENTE el área de un cuadrado de lado (a+b). Dibujalo: obtenés un cuadrado grande a², un cuadrado chico b², y DOS rectángulos iguales de área ab cada uno. Ahí está el 2ab que todos olvidan — son los dos rectángulos que quedan en las esquinas. Una vez que viste ese dibujo, el error (a+b)²=a²+b² se vuelve imposible, porque estarías tirando a la basura dos pedazos del cuadrado.\n\nLa diferencia de cuadrados a²−b²=(a+b)(a−b) es aún más elegante: al desarrollar (a+b)(a−b), el término +ab y el −ab se aniquilan mutuamente, y solo sobreviven a² y −b². El maestro no memoriza estas fórmulas: las reconoce como patrones inevitables de la geometría y la cancelación.',
    strategy: [
      'Antes de multiplicar término a término, preguntate: ¿esto encaja en un patrón notable? Ahorrás la mitad del trabajo.',
      'Si ves (algo)², es cuadrado de binomio: primer término², más/menos doble producto, más segundo término².',
      'Si ves (suma)(diferencia) de los MISMOS dos términos, es diferencia de cuadrados: primer² − segundo².',
      'Ante la duda, desarrollá con FOIL y confirmá — el patrón debe coincidir con lo que da FOIL.',
    ],
    connections: [
      'Son la multiplicación de polinomios optimizada: todo producto notable se puede verificar con FOIL.',
      'Leídos al revés SON factorización: reconocer a²−b² permite factorizar de un vistazo.',
      'El cuadrado de binomio es la base para completar cuadrados, técnica clave en ecuaciones de segundo grado.',
    ],
    masteryCheck: [
      '¿Podés dibujar el cuadrado que explica de dónde sale el 2ab en (a+b)²?',
      '¿Por qué en (a+b)(a−b) desaparecen los términos del medio pero en (a+b)² no?',
      'Si te muestran 9x²−16, ¿reconocés al instante que es diferencia de cuadrados y quiénes son a y b?',
    ],
  },
  {
    topicId: 'factorizacion',
    summary:
      'Factorizar es descomponer una expresión algebraica en un producto de partes más simples — como deshacer una multiplicación. Es la operación inversa a multiplicar: si multiplicar es "armar", factorizar es "desarmar".',
    keyPoints: [
      'Paso 1 siempre: buscar el factor común a todos los términos y sacarlo',
      'Diferencia de cuadrados: a² − b² = (a + b)(a − b)',
      'Trinomio cuadrado perfecto: a² ± 2ab + b² = (a ± b)²',
      'Trinomio general x² + bx + c: buscar dos números que sumen b y multipliquen c',
      'Verificar siempre: multiplicá los factores y tiene que darte la expresión original',
    ],
    formula: 'a^2 - b^2 = (a+b)(a-b)',
    extendedExplanation:
      'Pensá en factorizar como descomponer un número en multiplicaciones más simples. El número 12 se puede escribir como 3 × 4, o como 2 × 6, o como 2 × 2 × 3. En algebra hacemos lo mismo: en vez de números, descomponemos expresiones.\n\nPor ejemplo, 6x² + 9x parece complejo, pero si notás que 3x divide a los dos términos, podés escribirlo como 3x(2x + 3). Igual que cuando decís "en 12 y 9 los dos son divisibles por 3, entonces saco el 3 afuera".\n\nPara la diferencia de cuadrados (x² − 25), la clave es reconocer que los dos términos son cuadrados perfectos: x² es (x)² y 25 es (5)². Cuando tenés (algo)² − (algo)², siempre podés separarlo como (suma × diferencia): (x + 5)(x − 5). Podés verificarlo multiplicando: (x + 5)(x − 5) = x² − 5x + 5x − 25 = x² − 25. ✓\n\nPara un trinomio como x² + 5x + 6, buscás dos números que al sumarlos den 5 y al multiplicarlos den 6. Esos números son 2 y 3 (2 + 3 = 5, 2 × 3 = 6). Entonces x² + 5x + 6 = (x + 2)(x + 3). Si no encontrás los números rápido, probá con los divisores del término independiente (6: son 1, 2, 3, 6).',
    commonErrors: [
      'Saltearse el factor común: siempre es el primer paso, antes de buscar cualquier patrón.',
      'Creer que a² + b² también factoriza — la SUMA de cuadrados NO se puede factorizar sobre los reales.',
      'Confundir los dos números del trinomio: tienen que sumar b Y multiplicar c, no al revés.',
    ],
    intuition:
      'Factorizar es la habilidad que más separa a un principiante de un maestro, porque no es mecánica: es RECONOCIMIENTO DE PATRONES. Multiplicar siempre se puede hacer paso a paso, pero factorizar exige mirar una expresión y "ver" de qué producto vino. Es como escuchar un acorde e identificar las notas que lo forman.\n\n¿Por qué importa tanto? Porque factorizar convierte sumas (difíciles de manejar) en productos (fáciles). Y un producto tiene una propiedad mágica: si A·B=0, entonces A=0 o B=0. Esa es la llave que abre las ecuaciones de segundo grado. Todo el esfuerzo de factorizar se paga después con ecuaciones que se resuelven casi solas.',
    strategy: [
      'PASO 0 obligatorio: sacá el factor común a todos los términos. Nunca lo saltees, simplifica todo lo demás.',
      'Contá los términos: 2 términos → probá diferencia de cuadrados (o de cubos). 3 términos → trinomio. 4 términos → agrupación.',
      'Trinomio x²+bx+c: buscá dos números que multipliquen c y sumen b (empezá por los divisores de c).',
      'Verificá SIEMPRE multiplicando los factores: si no te da la expresión original, hay un error.',
    ],
    connections: [
      'Es la operación inversa de la multiplicación: para verificar, volvés a multiplicar.',
      'Depende directamente de productos notables leídos al revés y del factor común de la suma algebraica.',
      'Es el prerrequisito de simplificar fracciones algebraicas, calcular MCD/MCM y resolver ecuaciones de 2º grado por factorización.',
    ],
    masteryCheck: [
      '¿Por qué a²+b² NO se puede factorizar sobre los reales, pero a²−b² sí?',
      'Dado un trinomio, ¿tenés un método fijo para encontrar los dos números, o vas por tanteo a ciegas?',
      '¿Podés explicar por qué factorizar es tan útil para resolver ecuaciones (pista: A·B=0)?',
    ],
  },
  {
    topicId: 'mcd',
    summary:
      'El Máximo Común Divisor (MCD) de dos o más expresiones algebraicas es la expresión de mayor grado que divide exactamente a todas ellas. Se obtiene tomando los factores comunes con el menor exponente.',
    keyPoints: [
      'Factorizar cada expresión completamente',
      'Tomar solo los factores que aparecen en TODAS las expresiones',
      'Usar el exponente MENOR de cada factor común',
      'El MCD de monomios: MCD de coeficientes × variables comunes con expo mínimo',
      'Aplicación: simplificar fracciones algebraicas',
    ],
    formula: '\\text{MCD}(a^3b^2,\\; a^2b^4) = a^2b^2',
    extendedExplanation:
      'El MCD algebraico es análogo al MCD numérico que se aprende en aritmética. Para números, MCD(12, 8) = 4 porque 4 es el mayor número que divide a ambos. Para expresiones algebraicas, el proceso es el mismo pero con factores literales.\n\nLa regla del exponente mínimo tiene sentido intuitivo: si queremos un factor que divida a TODAS las expresiones, no podemos tomar más potencia de la que aparece en la expresión con menor exponente. Es el "cuello de botella": la división es posible solo hasta el exponente mínimo disponible.\n\nEl MCD tiene aplicación directa en la simplificación de fracciones algebraicas. Para simplificar (6x³y²) / (9x²y⁴), calculamos el MCD del numerador y denominador (3x²y²) y dividimos ambos por él, obteniendo (2x) / (3y²).',
    commonErrors: [
      'Tomar el exponente MAYOR en lugar del menor para las variables del MCD.',
      'Incluir factores que no aparecen en todas las expresiones (esos son del MCM).',
      'Olvidar calcular el MCD de los coeficientes numéricos además del MCD de las variables.',
    ],
    intuition:
      'El MCD es "lo más grande que comparten TODOS". La palabra clave es "todos": un factor solo entra al MCD si está presente en cada una de las expresiones. Y entra con el exponente MÍNIMO, porque ese es el cuello de botella — no podés sacar más potencia de la que ofrece el más pobre. Si una expresión tiene a² y otra tiene a⁵, lo máximo que ambas comparten es a².\n\nEl maestro no confunde MCD con MCM porque tiene clara la pregunta que responde cada uno: MCD pregunta "¿qué es lo máximo que puedo sacar de adentro de todos?" (por eso mínimo exponente, por eso solo comunes). Esa claridad conceptual hace innecesario memorizar reglas opuestas.',
    strategy: [
      'Factorizá completamente cada expresión (números en primos, polinomios en sus factores).',
      'Quedate SOLO con los factores que aparecen en TODAS las expresiones; descartá los que faltan en alguna.',
      'A cada factor común asignale el MENOR exponente con que aparece.',
      'Multiplicá esos factores: ese producto es el MCD.',
    ],
    connections: [
      'Depende por completo de saber factorizar: sin factorización no hay MCD algebraico.',
      'Es el espejo del MCM (mínimo exponente / solo comunes vs. máximo exponente / todos).',
      'Se usa para simplificar fracciones algebraicas: dividir numerador y denominador por su MCD.',
    ],
    masteryCheck: [
      '¿Por qué el MCD usa el exponente MENOR y no el mayor? ¿Qué pasaría si usaras el mayor?',
      '¿Por qué un factor que aparece en solo una de las expresiones NO puede estar en el MCD?',
      '¿Podés explicar en una frase la diferencia de pregunta que responden MCD y MCM?',
    ],
  },
  {
    topicId: 'mcm',
    summary:
      'El Mínimo Común Múltiplo (MCM) de expresiones algebraicas es la expresión de menor grado que es múltiplo de todas ellas. Se obtiene tomando todos los factores (comunes y no comunes) con el mayor exponente.',
    keyPoints: [
      'Factorizar cada expresión completamente',
      'Tomar TODOS los factores que aparecen en al menos una expresión',
      'Usar el exponente MAYOR de cada factor',
      'El MCM de monomios: MCM de coeficientes × todas las variables con expo máximo',
      'Aplicación: encontrar el denominador común en fracciones algebraicas',
    ],
    formula: '\\text{MCM}(a^3b^2,\\; a^2b^4) = a^3b^4',
    extendedExplanation:
      'El MCM es el "mínimo contenedor" que es múltiplo de todas las expresiones dadas. Numéricamente, MCM(4, 6) = 12 porque 12 es el menor número que es múltiplo de 4 y de 6 a la vez. En álgebra, el MCM de monomios incluye todas las variables con su mayor exponente.\n\nA diferencia del MCD que toma el exponente mínimo, el MCM toma el exponente máximo. Esto se debe a que necesitamos que el resultado sea divisible por CADA una de las expresiones: debe contener, como mínimo, todas las potencias que aparezcan en cualquiera de ellas.\n\nLa aplicación más importante del MCM en álgebra es encontrar el denominador común para sumar o restar fracciones algebraicas. Para sumar 1/(x+1) + 1/(x−1), el MCM de los denominadores es (x+1)(x−1) = x²−1, y ese es el denominador común que permite operar las fracciones.',
    commonErrors: [
      'Tomar el exponente MENOR en lugar del mayor para las variables del MCM.',
      'Omitir factores que aparecen en solo una de las expresiones (el MCM los incluye todos).',
      'Confundir MCM con MCD: el MCM siempre es mayor o igual que cualquiera de las expresiones.',
    ],
    intuition:
      'El MCM es "lo más chico que a todos los contiene". Tiene que ser múltiplo de cada expresión, así que debe incluir absolutamente TODOS los factores que aparezcan en cualquiera de ellas — y de cada uno, la MAYOR potencia, porque necesita ser divisible por el más exigente. Si una tiene a² y otra a⁵, el MCM necesita a⁵ para que a⁵ lo divida.\n\nEs la imagen especular exacta del MCD: donde el MCD toma lo mínimo y solo lo común, el MCM toma lo máximo y todo. El maestro los piensa como una pinza: el MCD es el piso compartido, el MCM es el techo que abarca. Y sabe para qué sirve el MCM en la práctica: es el denominador común que permite sumar fracciones algebraicas.',
    strategy: [
      'Factorizá completamente cada expresión.',
      'Juntá TODOS los factores distintos que aparezcan en al menos una expresión (ninguno se descarta).',
      'A cada factor asignale el MAYOR exponente con que aparece en cualquiera.',
      'Multiplicá todo: ese producto es el MCM.',
    ],
    connections: [
      'Necesita factorización previa, igual que el MCD.',
      'Es el espejo del MCD (máximo/todos vs. mínimo/comunes).',
      'Es imprescindible para sumar y restar fracciones algebraicas: es el denominador común.',
    ],
    masteryCheck: [
      '¿Por qué el MCM usa el exponente MAYOR y además incluye factores no compartidos?',
      '¿Por qué el MCM siempre es ≥ que cualquiera de las expresiones, mientras el MCD siempre es ≤?',
      'Si vas a sumar 1/(x+1) + 1/(x−1), ¿cuál es el MCM de los denominadores y por qué lo necesitás?',
    ],
  },
  {
    topicId: 'fracciones-algebraicas',
    summary:
      'Las fracciones algebraicas son cocientes de polinomios. Se simplifican factorizando numerador y denominador y cancelando factores comunes. Las operaciones siguen las mismas reglas que las fracciones numéricas.',
    keyPoints: [
      'Simplificar: factorizar ambos y cancelar factores comunes',
      'Multiplicar fracciones: numerador × numerador / denominador × denominador',
      'Dividir fracciones: multiplicar por el recíproco de la segunda',
      'Sumar/restar: obtener denominador común (MCM), luego operar numeradores',
      'Condición de dominio: el denominador nunca puede ser cero',
    ],
    formula: '\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{ac}{bd}',
    extendedExplanation:
      'Las fracciones algebraicas se comportan exactamente igual que las fracciones numéricas — las mismas reglas de simplificación, multiplicación, división y suma. La única diferencia es que los numeradores y denominadores son polinomios en lugar de números enteros.\n\nSimplificar una fracción algebraica requiere factorizar primero. No se pueden cancelar términos aislados de un polinomio; solo se cancelan FACTORES completos. Un error muy común es "cancelar" a en (a + b) / a y obtener b — esto es incorrecto porque a es un sumando, no un factor del numerador.\n\nLa condición de dominio (denominador ≠ 0) establece para qué valores de la variable la fracción está definida. Siempre se debe indicar qué valores excluyen al dominio, especialmente después de simplificar, porque la fracción simplificada puede estar definida donde la original no lo estaba.',
    commonErrors: [
      'Cancelar sumandos en lugar de factores: (x + 3) / x ≠ 3 (no se puede cancelar la x sumanda).',
      'Olvidar indicar los valores excluidos del dominio (los que hacen cero al denominador).',
      'Al dividir fracciones, invertir la fracción equivocada (se invierte la segunda, no la primera).',
    ],
    intuition:
      'La ley de oro de las fracciones algebraicas es una sola: SOLO SE CANCELAN FACTORES, NUNCA SUMANDOS. Cancelar es dividir arriba y abajo por lo mismo, y solo podés dividir por algo que multiplique a TODO el numerador y TODO el denominador. En (x+3)/x, la x de abajo no multiplica a todo el (x+3) de arriba — solo se suma con el 3 — por eso no se puede cancelar. Este único principio elimina el error más frecuente y destructivo del álgebra.\n\nPor eso factorizar es el paso previo obligatorio: convierte sumas en productos, y solo entonces aparecen factores cancelables. El maestro también nunca olvida el dominio: la fracción simplificada puede "verse sana" en un valor donde la original explotaba, así que arrastra siempre las restricciones (x≠…) desde el principio.',
    strategy: [
      'Factorizá numerador y denominador ANTES de tocar nada; es lo que revela los factores comunes.',
      'Anotá las restricciones de dominio (valores que anulan el denominador original) desde el arranque.',
      'Cancelá solo factores completos y comunes; jamás sumandos sueltos.',
      'Para operar: multiplicar = numerador×numerador; dividir = multiplicar por el recíproco; sumar/restar = denominador común (MCM) y luego operar numeradores.',
    ],
    connections: [
      'Es la síntesis de todo el bloque: usa factorización, productos notables, MCD (para simplificar) y MCM (para sumar).',
      'Se comporta idéntico a las fracciones numéricas de aritmética; solo cambian números por polinomios.',
      'El concepto de dominio (denominador ≠ 0) es la puerta de entrada al estudio formal de funciones.',
    ],
    masteryCheck: [
      '¿Podés explicar por qué (x+3)/x no se simplifica a 3, distinguiendo factor de sumando?',
      '¿Por qué hay que anotar las restricciones de dominio ANTES de simplificar y no después?',
      'Para sumar dos fracciones algebraicas, ¿sabés exactamente qué rol juega el MCM de los denominadores?',
    ],
  },
];

export const FUNDAMENTOS_WORKED_EXAMPLES: WorkedExample[] = [
  // ── aritmetica-algebra ──────────────────────────────────────────────────────
  {
    id: 'aritmetica-algebra-ex1',
    topicId: 'aritmetica-algebra',
    problem: 'Evaluá la expresión 3a² − 2b para a = 2, b = 3',
    katexExpression: '3a^2 - 2b \\quad (a=2,\\; b=3)',
    steps: [
      {
        explanation: 'Sustituimos a = 2 y b = 3 en la expresión',
        expression: '3(2)^2 - 2(3)',
        conceptRef: 'Variable',
      },
      {
        explanation: 'Calculamos la potencia: 2² = 4',
        expression: '3 \\cdot 4 - 2 \\cdot 3',
        conceptRef: 'Grado',
      },
      {
        explanation: 'Realizamos las multiplicaciones',
        expression: '12 - 6',
      },
      {
        explanation: 'Restamos',
        expression: '6',
      },
    ],
    conclusion: '3a² − 2b = 6 cuando a = 2 y b = 3',
  },
  {
    id: 'aritmetica-algebra-ex2',
    topicId: 'aritmetica-algebra',
    problem: 'Identificá el grado del monomio −5x³y²z',
    katexExpression: '-5x^3y^2z',
    steps: [
      {
        explanation: 'El grado de un monomio es la suma de todos los exponentes de sus variables',
        expression: '\\text{grado} = \\text{expo}(x) + \\text{expo}(y) + \\text{expo}(z)',
        conceptRef: 'Grado',
      },
      {
        explanation: 'Identificamos los exponentes: x tiene 3, y tiene 2, z tiene 1 (implícito)',
        expression: '3 + 2 + 1',
      },
      {
        explanation: 'Sumamos',
        expression: '6',
      },
    ],
    conclusion: 'El grado del monomio −5x³y²z es 6',
  },

  // ── suma-algebraica ──────────────────────────────────────────────────────────
  {
    id: 'suma-algebraica-ex1',
    topicId: 'suma-algebraica',
    problem: 'Simplificá: (4x² − 3x + 1) + (2x² + 5x − 4)',
    katexExpression: '(4x^2 - 3x + 1) + (2x^2 + 5x - 4)',
    steps: [
      {
        explanation: 'Eliminamos los paréntesis (el signo + no cambia nada)',
        expression: '4x^2 - 3x + 1 + 2x^2 + 5x - 4',
      },
      {
        explanation: 'Agrupamos los términos semejantes (misma parte literal)',
        expression: '(4x^2 + 2x^2) + (-3x + 5x) + (1 - 4)',
        conceptRef: 'Términos semejantes',
      },
      {
        explanation: 'Sumamos los coeficientes de cada grupo',
        expression: '6x^2 + 2x - 3',
        conceptRef: 'Solo se opera el coeficiente',
      },
    ],
    conclusion: '(4x² − 3x + 1) + (2x² + 5x − 4) = 6x² + 2x − 3',
  },
  {
    id: 'suma-algebraica-ex2',
    topicId: 'suma-algebraica',
    problem: 'Restá: (5x² − 2x + 3) − (3x² + x − 1)',
    katexExpression: '(5x^2 - 2x + 3) - (3x^2 + x - 1)',
    steps: [
      {
        explanation: 'Distribuimos el signo − al segundo paréntesis: cambia todos los signos',
        expression: '5x^2 - 2x + 3 - 3x^2 - x + 1',
        conceptRef: 'El signo delante de un paréntesis afecta a todos los términos internos',
      },
      {
        explanation: 'Agrupamos términos semejantes',
        expression: '(5x^2 - 3x^2) + (-2x - x) + (3 + 1)',
        conceptRef: 'Términos semejantes',
      },
      {
        explanation: 'Operamos cada grupo',
        expression: '2x^2 - 3x + 4',
      },
    ],
    conclusion: '(5x² − 2x + 3) − (3x² + x − 1) = 2x² − 3x + 4',
  },

  // ── multiplicacion ───────────────────────────────────────────────────────────
  {
    id: 'multiplicacion-ex1',
    topicId: 'multiplicacion',
    problem: 'Desarrollá: 3x(2x² − 4x + 1)',
    katexExpression: '3x(2x^2 - 4x + 1)',
    steps: [
      {
        explanation: 'Aplicamos la propiedad distributiva: 3x multiplica a cada término',
        expression: '3x \\cdot 2x^2 + 3x \\cdot (-4x) + 3x \\cdot 1',
        conceptRef: 'Propiedad distributiva',
      },
      {
        explanation: 'Multiplicamos coeficientes y sumamos exponentes de x',
        expression: '6x^3 - 12x^2 + 3x',
        conceptRef: 'Multiplicar monomios',
      },
    ],
    conclusion: '3x(2x² − 4x + 1) = 6x³ − 12x² + 3x',
  },
  {
    id: 'multiplicacion-ex2',
    topicId: 'multiplicacion',
    problem: 'Multiplicá: (x + 3)(2x − 5)',
    katexExpression: '(x + 3)(2x - 5)',
    steps: [
      {
        explanation: 'Usamos el método FOIL: Primeros, Externos, Internos, Últimos',
        expression: 'x \\cdot 2x + x \\cdot (-5) + 3 \\cdot 2x + 3 \\cdot (-5)',
        conceptRef: 'Multiplicar polinomios',
      },
      {
        explanation: 'Calculamos cada producto',
        expression: '2x^2 - 5x + 6x - 15',
      },
      {
        explanation: 'Combinamos los términos semejantes (−5x + 6x)',
        expression: '2x^2 + x - 15',
        conceptRef: 'Términos semejantes',
      },
    ],
    conclusion: '(x + 3)(2x − 5) = 2x² + x − 15',
  },

  // ── division ─────────────────────────────────────────────────────────────────
  {
    id: 'division-ex1',
    topicId: 'division',
    problem: 'Dividí el monomio: \\frac{12x^5y^3}{4x^2y}',
    katexExpression: '\\frac{12x^5y^3}{4x^2y}',
    steps: [
      {
        explanation: 'Dividimos los coeficientes: 12 ÷ 4',
        expression: '\\frac{12}{4} = 3',
        conceptRef: 'División de monomios',
      },
      {
        explanation: 'Para x: restamos exponentes 5 − 2',
        expression: 'x^{5-2} = x^3',
        conceptRef: 'División de monomios',
      },
      {
        explanation: 'Para y: restamos exponentes 3 − 1',
        expression: 'y^{3-1} = y^2',
      },
      {
        explanation: 'Combinamos el resultado',
        expression: '3x^3y^2',
      },
    ],
    conclusion: '12x⁵y³ ÷ 4x²y = 3x³y²',
  },
  {
    id: 'division-ex2',
    topicId: 'division',
    problem: 'Dividí: (x² + 5x + 6) ÷ (x + 2)',
    katexExpression: '\\frac{x^2 + 5x + 6}{x + 2}',
    steps: [
      {
        explanation: 'Dividimos el primer término del dividendo por el primero del divisor: x² ÷ x',
        expression: 'x^2 \\div x = x',
        conceptRef: 'División larga de polinomios',
      },
      {
        explanation: 'Multiplicamos el cociente parcial x por el divisor (x + 2) y restamos',
        expression: '(x^2 + 5x + 6) - x(x+2) = (x^2+5x+6) - (x^2+2x) = 3x + 6',
        conceptRef: 'División larga de polinomios',
      },
      {
        explanation: 'Repetimos: 3x ÷ x = 3; multiplicamos 3(x+2) = 3x+6 y restamos',
        expression: '(3x+6) - (3x+6) = 0',
      },
    ],
    conclusion: '(x² + 5x + 6) ÷ (x + 2) = x + 3',
  },

  // ── productos-notables ───────────────────────────────────────────────────────
  {
    id: 'productos-notables-ex1',
    topicId: 'productos-notables',
    problem: 'Desarrollá (x + 4)²',
    katexExpression: '(x + 4)^2',
    steps: [
      {
        explanation: 'Identificamos la fórmula: (a + b)² = a² + 2ab + b²',
        expression: '(a+b)^2 = a^2 + 2ab + b^2',
        conceptRef: '(a + b)² = a² + 2ab + b²',
      },
      {
        explanation: 'En nuestro caso, a = x y b = 4',
        expression: 'a = x, \\quad b = 4',
      },
      {
        explanation: 'Aplicamos: x² + 2(x)(4) + 4²',
        expression: 'x^2 + 2(x)(4) + 4^2',
        conceptRef: 'El término medio es siempre el doble producto cruzado 2ab',
      },
      {
        explanation: 'Simplificamos',
        expression: 'x^2 + 8x + 16',
      },
    ],
    conclusion: '(x + 4)² = x² + 8x + 16',
  },
  {
    id: 'productos-notables-ex2',
    topicId: 'productos-notables',
    problem: 'Desarrollá (3x − 2)(3x + 2)',
    katexExpression: '(3x - 2)(3x + 2)',
    steps: [
      {
        explanation: 'Reconocemos el patrón: (a − b)(a + b) = a² − b²',
        expression: '(a-b)(a+b) = a^2 - b^2',
        conceptRef: '(a + b)(a − b) = a² − b²',
      },
      {
        explanation: 'Identificamos a = 3x, b = 2',
        expression: 'a = 3x, \\quad b = 2',
      },
      {
        explanation: 'Aplicamos la fórmula',
        expression: '(3x)^2 - 2^2',
      },
      {
        explanation: 'Calculamos cada cuadrado',
        expression: '9x^2 - 4',
      },
    ],
    conclusion: '(3x − 2)(3x + 2) = 9x² − 4',
  },

  // ── factorizacion ────────────────────────────────────────────────────────────
  {
    id: 'factorizacion-ex1',
    topicId: 'factorizacion',
    problem: 'Factorizá: 6x³ − 9x² + 3x',
    katexExpression: '6x^3 - 9x^2 + 3x',
    steps: [
      {
        explanation: 'Buscamos el factor común: el MCD de 6, 9 y 3 es 3; la menor potencia de x es x¹',
        expression: '\\text{MCD} = 3x',
        conceptRef: 'Factor común',
      },
      {
        explanation: 'Dividimos cada término por 3x',
        expression: '6x^3 \\div 3x = 2x^2, \\quad -9x^2 \\div 3x = -3x, \\quad 3x \\div 3x = 1',
      },
      {
        explanation: 'Escribimos el factor común por el polinomio restante',
        expression: '3x(2x^2 - 3x + 1)',
      },
    ],
    conclusion: '6x³ − 9x² + 3x = 3x(2x² − 3x + 1)',
  },
  {
    id: 'factorizacion-ex2',
    topicId: 'factorizacion',
    problem: 'Factorizá: x² − 25',
    katexExpression: 'x^2 - 25',
    steps: [
      {
        explanation: 'Reconocemos la diferencia de cuadrados: a² − b² = (a + b)(a − b)',
        expression: 'a^2 - b^2 = (a+b)(a-b)',
        conceptRef: 'Diferencia de cuadrados',
      },
      {
        explanation: 'Identificamos a = x (porque x² = (x)²) y b = 5 (porque 25 = 5²)',
        expression: 'a = x, \\quad b = 5',
      },
      {
        explanation: 'Aplicamos la fórmula',
        expression: '(x + 5)(x - 5)',
      },
    ],
    conclusion: 'x² − 25 = (x + 5)(x − 5)',
  },

  // ── mcd ──────────────────────────────────────────────────────────────────────
  {
    id: 'mcd-ex1',
    topicId: 'mcd',
    problem: 'Calculá el MCD de 12a³b² y 8a²b⁴',
    katexExpression: '\\text{MCD}(12a^3b^2,\\; 8a^2b^4)',
    steps: [
      {
        explanation: 'MCD de los coeficientes: MCD(12, 8) = 4',
        expression: '\\text{MCD}(12,8) = 4',
        conceptRef: 'El MCD de monomios',
      },
      {
        explanation: 'Para a: tomamos el menor exponente — min(3, 2) = 2',
        expression: 'a^{\\min(3,2)} = a^2',
        conceptRef: 'Usar el exponente MENOR',
      },
      {
        explanation: 'Para b: tomamos el menor exponente — min(2, 4) = 2',
        expression: 'b^{\\min(2,4)} = b^2',
      },
      {
        explanation: 'Combinamos',
        expression: '4a^2b^2',
      },
    ],
    conclusion: 'MCD(12a³b², 8a²b⁴) = 4a²b²',
  },
  {
    id: 'mcd-ex2',
    topicId: 'mcd',
    problem: 'Hallá el MCD de x² − 4 y x² − x − 2',
    katexExpression: '\\text{MCD}(x^2-4,\\; x^2-x-2)',
    steps: [
      {
        explanation: 'Factorizamos x² − 4 (diferencia de cuadrados)',
        expression: 'x^2 - 4 = (x+2)(x-2)',
        conceptRef: 'Factorizar cada expresión',
      },
      {
        explanation: 'Factorizamos x² − x − 2 (buscamos dos números que sumen −1 y multipliquen −2: −2 y 1)',
        expression: 'x^2 - x - 2 = (x-2)(x+1)',
      },
      {
        explanation: 'Tomamos los factores comunes con menor exponente',
        expression: '\\text{Factor común: } (x-2)',
        conceptRef: 'Tomar solo los factores comunes',
      },
    ],
    conclusion: 'MCD(x² − 4, x² − x − 2) = (x − 2)',
  },

  // ── mcm ──────────────────────────────────────────────────────────────────────
  {
    id: 'mcm-ex1',
    topicId: 'mcm',
    problem: 'Calculá el MCM de 4x²y y 6xy³',
    katexExpression: '\\text{MCM}(4x^2y,\\; 6xy^3)',
    steps: [
      {
        explanation: 'MCM de los coeficientes: MCM(4, 6) = 12',
        expression: '\\text{MCM}(4,6) = 12',
        conceptRef: 'El MCM de monomios',
      },
      {
        explanation: 'Para x: tomamos el mayor exponente — max(2, 1) = 2',
        expression: 'x^{\\max(2,1)} = x^2',
        conceptRef: 'Usar el exponente MAYOR',
      },
      {
        explanation: 'Para y: tomamos el mayor exponente — max(1, 3) = 3',
        expression: 'y^{\\max(1,3)} = y^3',
      },
      {
        explanation: 'Combinamos',
        expression: '12x^2y^3',
      },
    ],
    conclusion: 'MCM(4x²y, 6xy³) = 12x²y³',
  },
  {
    id: 'mcm-ex2',
    topicId: 'mcm',
    problem: 'Hallá el MCM de (x + 1) y (x² − 1)',
    katexExpression: '\\text{MCM}(x+1,\\; x^2-1)',
    steps: [
      {
        explanation: '(x + 1) ya está factorizado',
        expression: '(x+1)',
      },
      {
        explanation: 'Factorizamos x² − 1 = (x + 1)(x − 1)',
        expression: 'x^2 - 1 = (x+1)(x-1)',
        conceptRef: 'Factorizar cada expresión',
      },
      {
        explanation: 'Tomamos todos los factores con mayor exponente: (x+1) aparece en ambas pero con expo 1; tomamos (x−1) también',
        expression: '(x+1)(x-1)',
        conceptRef: 'Tomar TODOS los factores',
      },
    ],
    conclusion: 'MCM(x + 1, x² − 1) = (x + 1)(x − 1) = x² − 1',
  },

  // ── fracciones-algebraicas ───────────────────────────────────────────────────
  {
    id: 'fracciones-algebraicas-ex1',
    topicId: 'fracciones-algebraicas',
    problem: 'Simplificá: \\frac{x^2 - 9}{x^2 - x - 6}',
    katexExpression: '\\frac{x^2 - 9}{x^2 - x - 6}',
    steps: [
      {
        explanation: 'Factorizamos el numerador: x² − 9 = (x + 3)(x − 3)',
        expression: 'x^2 - 9 = (x+3)(x-3)',
        conceptRef: 'Simplificar',
      },
      {
        explanation: 'Factorizamos el denominador: x² − x − 6 = (x − 3)(x + 2)',
        expression: 'x^2 - x - 6 = (x-3)(x+2)',
      },
      {
        explanation: 'Cancelamos el factor común (x − 3)',
        expression: '\\frac{(x+3)\\cancel{(x-3)}}{\\cancel{(x-3)}(x+2)} = \\frac{x+3}{x+2}',
        conceptRef: 'Condición de dominio',
      },
    ],
    conclusion: '\\frac{x^2 - 9}{x^2 - x - 6} = \\frac{x+3}{x+2} \\quad (x \\neq 3,\\; x \\neq -2)',
  },
  {
    id: 'fracciones-algebraicas-ex2',
    topicId: 'fracciones-algebraicas',
    problem: 'Sumá: \\frac{2}{x+1} + \\frac{3}{x-1}',
    katexExpression: '\\frac{2}{x+1} + \\frac{3}{x-1}',
    steps: [
      {
        explanation: 'El MCM de los denominadores (x+1) y (x−1) es (x+1)(x−1)',
        expression: '\\text{MCM} = (x+1)(x-1)',
        conceptRef: 'Sumar/restar',
      },
      {
        explanation: 'Reescribimos cada fracción con el denominador común',
        expression: '\\frac{2(x-1)}{(x+1)(x-1)} + \\frac{3(x+1)}{(x+1)(x-1)}',
      },
      {
        explanation: 'Sumamos los numeradores',
        expression: '\\frac{2(x-1) + 3(x+1)}{(x+1)(x-1)} = \\frac{2x-2+3x+3}{(x+1)(x-1)}',
        conceptRef: 'Propiedad distributiva',
      },
      {
        explanation: 'Simplificamos el numerador',
        expression: '\\frac{5x+1}{(x+1)(x-1)}',
      },
    ],
    conclusion: '\\frac{2}{x+1} + \\frac{3}{x-1} = \\frac{5x+1}{(x+1)(x-1)}',
  },
];
