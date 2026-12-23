export type Nivel = 'basico' | 'medio' | 'experto';

export interface Ejercicio {
  id: number;
  operacion: string;
  respuesta: number;
  caso: number;
  casoNombre: string;
  pista: string;
  explicacion: string;
}

export const infoSubtemaRecta = {
  id: "recta-numerica",
  titulo: "La Recta Numérica",
  subtitulo: "Suma y Resta de Números Enteros",
  videoUrl: "/assets/suma_resta_enteros.mp4",
  youtubeId: "",
  poster: "/images/poster-math-step.png",
  timestamps: {
    caso1: { inicio: 34, fin: 59 },
    caso2: { inicio: 59, fin: 89 },
    caso3: { inicio: 89, fin: 116 },
    caso4: { inicio: 116, fin: 144 },
    caso5: { inicio: 144, fin: 208 },
  },
};

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function mezclar<T>(items: T[]): T[] {
  const copia = [...items];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function generarEjerciciosRectaNumerica(nivel: Nivel): Ejercicio[] {
  const ejercicios: Ejercicio[] = [];

  const rangos = {
    basico: { min: 1, max: 10, negMin: -10, negMax: -1 },
    medio: { min: 10, max: 25, negMin: -25, negMax: -10 },
    experto: { min: 20, max: 50, negMin: -50, negMax: -20 },
  };

  const r = rangos[nivel];

  const casosBase = [
    {
      id: 1,
      nombre: "Sumar dos positivos",
      generar: () => {
        const a = randomInt(r.min, r.max);
        const b = randomInt(r.min, r.max);
        return {
          operacion: `${a} + ${b}`,
          respuesta: a + b,
          pista: `Empieza en el ${a} y muévete ${b} pasos a la derecha.`,
          explicacion: `Sumar dos positivos mueve a la derecha. ${a} + ${b} = ${a + b}.`,
        };
      },
    },
    {
      id: 2,
      nombre: "Restar dos negativos",
      generar: () => {
        const b1 = randomInt(r.negMin, r.negMax);
        let b2 = randomInt(r.negMin, r.negMax);
        while (b2 === b1) {
          b2 = randomInt(r.negMin, r.negMax);
        }
        const a = Math.min(b1, b2);
        const b = Math.max(b1, b2); // Siempre en [r.negMin, r.negMax] y más cercano a 0 que a
        return {
          operacion: `${a} - (${b})`,
          respuesta: a - b,
          pista: `Restar un negativo es como sumar. Muévete ${Math.abs(b)} pasos a la derecha desde el ${a}.`,
          explicacion: `Restar dos negativos mueve a la derecha. ${a} - (${b}) = ${a - b}.`,
        };
      },
    },
    {
      id: 3,
      nombre: "Sumar un positivo a un negativo",
      generar: () => {
        const a = randomInt(r.min, r.max);
        const b = randomInt(r.negMin, r.negMax);
        return {
          operacion: `${a} + (${b})`,
          respuesta: a + b,
          pista: `Sumar un negativo mueve a la izquierda. Empieza en el ${a} y muévete ${Math.abs(b)} pasos a la izquierda.`,
          explicacion: `Sumar un negativo mueve a la izquierda. ${a} + (${b}) = ${a + b}.`,
        };
      },
    },
    {
      id: 4,
      nombre: "Sumar dos negativos",
      generar: () => {
        const a = randomInt(r.negMin, r.negMax);
        const b = randomInt(r.negMin, r.negMax);
        return {
          operacion: `${a} + (${b})`,
          respuesta: a + b,
          pista: `Sumar dos negativos mueve a la izquierda. Empieza en el ${a} y muévete ${Math.abs(b)} pasos a la izquierda.`,
          explicacion: `Sumar dos negativos mueve a la izquierda. ${a} + (${b}) = ${a + b}.`,
        };
      },
    },
  ];

  const caso5 = {
    id: 5,
    nombre: "Ejercicio combinado (3 sumandos)",
    generar: () => {
      const patrones: Array<['+' | '-', '+' | '-', '+' | '-']> = [
        ['-', '+', '-'],
        ['+', '-', '+'],
        ['-', '-', '+'],
        ['+', '+', '-'],
        ['+', '-', '-'],
        ['-', '+', '+'],
      ];
      const [s1, s2, s3] = patrones[randomInt(0, patrones.length - 1)];
      const n1 = randomInt(r.min, r.max);
      const n2 = randomInt(r.min, r.max);
      const n3 = randomInt(r.min, r.max);

      const t1 = s1 === '+' ? n1 : -n1;
      const t2 = s2 === '+' ? n2 : -n2;
      const t3 = s3 === '+' ? n3 : -n3;
      const terminos = [t1, t2, t3];

      const operacion = `${t1} ${s2} ${n2} ${s3} ${n3}`;
      const paso1 = t1 + t2;
      const respuesta = paso1 + t3;

      const positivos = terminos.filter((t) => t > 0);
      const negativos = terminos.filter((t) => t < 0);
      const txtPos = positivos.length > 1 ? positivos.join(' + ') : `${positivos[0]}`;
      const txtNeg =
        negativos.length > 1
          ? negativos.map((n) => `-${Math.abs(n)}`).join(' ')
          : `${negativos[0]}`;

      const sumaPos = positivos.reduce((acc, v) => acc + v, 0);
      const sumaNeg = negativos.reduce((acc, v) => acc + v, 0);

      return {
        operacion,
        respuesta,
        pista: `Paso a paso: resuelve de izquierda a derecha (primero ${t1} ${s2} ${n2} y luego ${s3} ${n3}), o agrupa positivos (${txtPos}) y negativos (${txtNeg}) y al final opera ambos totales.`,
        explicacion: `De izquierda a derecha: ${t1} ${s2} ${n2} = ${paso1}; luego ${paso1} ${s3} ${n3} = ${respuesta}. (Agrupando signos: ${sumaPos} ${sumaNeg < 0 ? '-' : '+'} ${Math.abs(sumaNeg)} = ${respuesta}.)`,
      };
    },
  };

  const agregarEjercicio = (caso: typeof caso5) => {
    const { operacion, respuesta, pista, explicacion } = caso.generar();
    ejercicios.push({
      id: Math.random(),
      operacion,
      respuesta,
      caso: caso.id,
      casoNombre: caso.nombre,
      pista,
      explicacion,
    });
  };

  if (nivel === 'basico') {
    // Básico: 2 de cada caso 1–4 (8 en total), sin Caso 5
    casosBase.forEach((caso) => {
      agregarEjercicio(caso);
      agregarEjercicio(caso);
    });
  } else {
    // Medio y Experto: 1 de cada caso 1–4 + 2 del Caso 5 + 2 aleatorios de los casos 1–4 (8 en total)
    casosBase.forEach((caso) => agregarEjercicio(caso));
    agregarEjercicio(caso5);
    agregarEjercicio(caso5);
    for (let i = 0; i < 2; i++) {
      const casoAleatorio = casosBase[randomInt(0, casosBase.length - 1)];
      agregarEjercicio(casoAleatorio);
    }
  }

  return mezclar(ejercicios);
}
