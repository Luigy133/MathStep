export type Nivel = 'basico' | 'medio' | 'experto';
export type TipoProblemasVidaReal = 'unico';
export type TipoPropiedadPaso = 'multiplicacion' | 'division' | 'potenciacion' | 'regla';

export interface SubPasoEjercicio {
  pregunta: string;
  respuesta: number;
  expresionSimplificada?: string;
  tipoPropiedad?: TipoPropiedadPaso;
}

export interface PasoEjercicio {
  pregunta: string;
  respuesta: number | string;
  tipo: 'input' | 'selector';
  tipoPaso: 'input' | 'seleccion';
  opciones?: string[];
  respuestaCorrecta?: string;
  pistaError?: string;
  expresionSimplificada?: string;
  tipoPropiedad?: TipoPropiedadPaso;
  subPaso?: SubPasoEjercicio;
}

export interface Ejercicio {
  id: number;
  operacion: string;
  respuesta: number;
  respuestaTexto?: string;
  caso: 'multiplicacion' | 'division' | 'potenciacion';
  casoNombre: string;
  videoCaso?: 'problema1' | 'problema2';
  pista: string;
  pistasDiferidas?: boolean;
  esProblema?: boolean;
  explicacion: string;
  pasos: PasoEjercicio[];
}

export const infoSubtemaProblemasVidaReal = {
  id: 'problemas-vida-real',
  titulo: 'Enteros en el Mundo Real',
  subtitulo: 'Planteamiento y resolución paso a paso con multiplicación, división y potenciación',
  videoUrl: "/assets/problemas_enteros.mp4",
  youtubeId: '',
  poster: '/images/poster-math-step.png',
  timestamps: {
    problema1: { inicio: 20, fin: 72 }, // Problema 1 (Naranjas)
    problema2: { inicio: 73, fin: 126 }, // Problema 2 (Bacterias)
  },
};

function mezclarOpciones<T>(opciones: T[]): T[] {
  const copia = [...opciones];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export function generarEjerciciosProblemasVidaReal(
  _nivel: Nivel = 'basico',
  _tipo: TipoProblemasVidaReal = 'unico'
): Ejercicio[] {
  const ejercicios: Ejercicio[] = [
    // 1. Naranjas (5 pasos, 2 preguntas)
    {
      id: 1,
      operacion:
        'Compras 6 docenas de naranjas a $4 cada docena. Si pagas con $50, ¿cuántas naranjas compraste y cuánto dinero te sobra?',
      respuesta: 26,
      respuestaTexto: '72 naranjas y sobran $26',
      caso: 'multiplicacion',
      casoNombre: 'Multiplicación y Resta',
      videoCaso: 'problema1',
      pista:
        'Primero calcula cuántas naranjas compraste (6 × 12), luego el gasto total (6 × $4) y por último resta el gasto a $50.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion:
        'Naranjas compradas: 6 × 12 = 72. Costo total: 6 × $4 = $24. Dinero que sobra: $50 - $24 = $26.',
      pasos: [
        {
          pregunta: 'Este problema tiene dos preguntas. ¿Qué parte debes resolver primero?',
          respuesta: 'A) ¿Cuántas naranjas compraste?',
          respuestaCorrecta: 'A) ¿Cuántas naranjas compraste?',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'A) ¿Cuántas naranjas compraste?',
            'B) ¿Cuánto dinero te sobra?',
          ],
          pistaError: 'Resuelve en orden comenzando por la pregunta A: ¿cuántas naranjas compraste?',
          tipoPropiedad: 'regla',
        },
        {
          pregunta:
            'Pregunta A: ¿qué operación calcula cuántas naranjas compraste en 6 docenas? (1 docena = 12 unidades)',
          respuesta: 'Multiplicación 6 × 12',
          respuestaCorrecta: 'Multiplicación 6 × 12',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Multiplicación 6 × 12',
            'Multiplicación 6 × 4',
            'Suma 6 + 12',
            'División 12 ÷ 6',
          ],
          pistaError: 'Recuerda que cada docena tiene 12 naranjas: multiplica las 6 docenas por 12.',
          expresionSimplificada: 'A: 6 × 12',
          tipoPropiedad: 'multiplicacion',
        },
        {
          pregunta: 'Pregunta A: ¿cuántas naranjas compraste?',
          respuesta: 72,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 6 × 12 (6 × 10 = 60 y 6 × 2 = 12; 60 + 12 = 72).',
          expresionSimplificada: '72 naranjas',
          tipoPropiedad: 'multiplicacion',
        },
        // Paso 4a: elegir operación para el gasto
        {
          pregunta: '¿Qué operación calcula el gasto total?',
          respuesta: 'Multiplicación',
          respuestaCorrecta: 'Multiplicación',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: ['Multiplicación', 'Suma', 'Resta', 'División'],
          pistaError:
            'Si cada docena cuesta $4 y compraste 6 docenas, repite el mismo precio 6 veces: debes multiplicar.',
          tipoPropiedad: 'multiplicacion',
        },
        // Paso 4b: elegir los números que forman la multiplicación
        {
          pregunta: '¿Qué multiplicación resuelve el gasto?',
          respuesta: '6 × 4',
          respuestaCorrecta: '6 × 4',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: ['6 × 4', '6 × 12', '50 × 4', '50 - 6'],
          pistaError: 'Primero calcula el costo total: 6 docenas por $4 cada una.',
          expresionSimplificada: '72 naranjas | Gasto: 6 × 4',
          tipoPropiedad: 'multiplicacion',
        },
        // Paso 4c: calcular el gasto
        {
          pregunta: '¿Cuánto es 6 × 4?',
          respuesta: 24,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 6 × 4.',
          expresionSimplificada: '72 naranjas | Gasto: $24',
          tipoPropiedad: 'multiplicacion',
        },
        // Paso 5a: elegir operación para el dinero que sobra
        {
          pregunta: '¿Qué operación calcula cuánto dinero te sobra?',
          respuesta: 'Resta',
          respuestaCorrecta: 'Resta',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: ['Resta', 'Suma', 'Multiplicación', 'División'],
          pistaError: 'Para saber cuánto dinero te sobra al pagar, debes restar lo que gastaste.',
          tipoPropiedad: 'multiplicacion',
        },
        // Paso 5b: elegir los números que forman la resta
        {
          pregunta: '¿Qué resta calcula cuánto dinero te sobra?',
          respuesta: '50 - 24',
          respuestaCorrecta: '50 - 24',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: ['50 - 24', '50 - 6', '24 - 6', '50 + 24'],
          pistaError: 'Ahora resta el costo total ($24) al dinero que pagaste ($50).',
          expresionSimplificada: '72 naranjas | Dinero que sobra: 50 - 24',
          tipoPropiedad: 'multiplicacion',
        },
        // Paso 5c: calcular el dinero que sobra
        {
          pregunta: '¿Cuánto es 50 - 24?',
          respuesta: 26,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Resta 50 - 24 (50 - 20 = 30 y 30 - 4 = 26).',
          expresionSimplificada: '72 naranjas y sobran $26',
          tipoPropiedad: 'multiplicacion',
        },
      ],
    },

    // 2. Lápices (2 pasos, 1 pregunta)
    {
      id: 2,
      operacion:
        'Compras 5 cajas de lápices. Cada caja tiene 12 lápices. ¿Cuántos lápices tienes en total?',
      respuesta: 60,
      respuestaTexto: '60 lápices',
      caso: 'multiplicacion',
      casoNombre: 'Multiplicación',
      videoCaso: 'problema1',
      pista: 'Multiplica la cantidad de cajas por los lápices que hay en cada caja.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: '5 cajas × 12 lápices por caja = 60 lápices en total.',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para resolver el problema?',
          respuesta: 'Multiplicación 5 × 12',
          respuestaCorrecta: 'Multiplicación 5 × 12',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Multiplicación 5 × 12',
            'Suma 5 + 12',
            'División 12 ÷ 5',
            'Resta 12 - 5',
          ],
          pistaError: 'Multiplica la cantidad de cajas (5) por los lápices de cada caja (12).',
          expresionSimplificada: '5 × 12',
          tipoPropiedad: 'multiplicacion',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 5 × 12?',
          respuesta: 60,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 5 × 12 (5 × 10 = 50 y 5 × 2 = 10).',
          expresionSimplificada: '60',
          tipoPropiedad: 'multiplicacion',
        },
      ],
    },

    // 3. Caramelos (2 pasos, 1 pregunta)
    {
      id: 3,
      operacion:
        'Tienes 48 caramelos y quieres repartirlos en partes iguales entre 6 amigos. ¿Cuántos caramelos le tocan a cada uno?',
      respuesta: 8,
      respuestaTexto: '8 caramelos',
      caso: 'division',
      casoNombre: 'División',
      videoCaso: 'problema1',
      pista: 'Repartir en partes iguales significa dividir el total entre el número de amigos.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: '48 caramelos ÷ 6 amigos = 8 caramelos para cada amigo.',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para resolver el problema?',
          respuesta: 'División 48 ÷ 6',
          respuestaCorrecta: 'División 48 ÷ 6',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'División 48 ÷ 6',
            'Multiplicación 48 × 6',
            'Resta 48 - 6',
            'Suma 48 + 6',
          ],
          pistaError:
            'Como vas a repartir los 48 caramelos en partes iguales entre 6 amigos, usa una división.',
          expresionSimplificada: '48 ÷ 6',
          tipoPropiedad: 'division',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 48 ÷ 6?',
          respuesta: 8,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Busca qué número multiplicado por 6 da 48.',
          expresionSimplificada: '8',
          tipoPropiedad: 'division',
        },
      ],
    },

    // 4. Tren (2 pasos, 1 pregunta)
    {
      id: 4,
      operacion: 'Un tren viaja y recorre 80 km en una hora. ¿Cuántos km recorre en 3 horas?',
      respuesta: 240,
      respuestaTexto: '240 km',
      caso: 'multiplicacion',
      casoNombre: 'Multiplicación',
      videoCaso: 'problema1',
      pista: 'Multiplica la distancia que recorre en una hora (80 km) por la cantidad de horas.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: '80 km en una hora × 3 horas = 240 km recorridos.',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para resolver el problema?',
          respuesta: 'Multiplicación 80 × 3',
          respuestaCorrecta: 'Multiplicación 80 × 3',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Multiplicación 80 × 3',
            'División 80 ÷ 3',
            'Suma 80 + 3',
            'Potencia 80^3',
          ],
          pistaError: 'Multiplica los 80 km que recorre en una hora por las 3 horas de viaje.',
          expresionSimplificada: '80 × 3',
          tipoPropiedad: 'multiplicacion',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 80 × 3?',
          respuesta: 240,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 8 × 3 = 24 y agrega un cero al final.',
          expresionSimplificada: '240',
          tipoPropiedad: 'multiplicacion',
        },
      ],
    },

    // 5. Virus (2 pasos, 1 pregunta)
    {
      id: 5,
      operacion:
        'Un virus se triplica cada hora. Si empiezas con 1 virus, ¿cuántos habrá en 3 horas?',
      respuesta: 27,
      respuestaTexto: '27 virus',
      caso: 'potenciacion',
      casoNombre: 'Potenciación',
      videoCaso: 'problema2',
      pista: 'Triplicarse cada hora equivale a multiplicar por 3 tantas veces como horas pasen.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: 'Cada hora se multiplica por 3: 3^3 = 3 × 3 × 3 = 27 virus.',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para resolver el problema?',
          respuesta: 'Potencia 3^3',
          respuestaCorrecta: 'Potencia 3^3',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Potencia 3^3',
            'Multiplicación 3 × 3',
            'Potencia 3^2',
            'Suma 3 + 3',
          ],
          pistaError:
            'Triplicarse significa multiplicar por 3 cada hora durante 3 horas: la base es 3 y el exponente es 3.',
          expresionSimplificada: '3^3',
          tipoPropiedad: 'potenciacion',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 3^3?',
          respuesta: 27,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica la base 3 por sí misma 3 veces: 3 × 3 × 3.',
          expresionSimplificada: '27',
          tipoPropiedad: 'potenciacion',
        },
      ],
    },

    // 6. Cuadrado (2 pasos, 1 pregunta)
    {
      id: 6,
      operacion: 'Un cuadrado tiene 6 cm de lado. ¿Cuál es su área?',
      respuesta: 36,
      respuestaTexto: '36 cm²',
      caso: 'potenciacion',
      casoNombre: 'Potenciación',
      videoCaso: 'problema2',
      pista: 'El área de un cuadrado se calcula multiplicando lado × lado (lado al cuadrado).',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: 'Área del cuadrado = lado^2 = 6^2 = 6 × 6 = 36 cm².',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para calcular el área?',
          respuesta: 'Potencia 6^2',
          respuestaCorrecta: 'Potencia 6^2',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Potencia 6^2',
            'Multiplicación 6 × 4',
            'Potencia 2^6',
            'Suma 6 + 6',
          ],
          pistaError:
            'El área del cuadrado es lado por lado, es decir, el lado elevado al cuadrado (6^2).',
          expresionSimplificada: '6^2',
          tipoPropiedad: 'potenciacion',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 6^2?',
          respuesta: 36,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 6 × 6.',
          expresionSimplificada: '36',
          tipoPropiedad: 'potenciacion',
        },
      ],
    },

    // 7. Papel doblado (2 pasos, 1 pregunta)
    {
      id: 7,
      operacion:
        'Si doblas un papel por la mitad 4 veces, ¿en cuántas partes queda dividido?',
      respuesta: 16,
      respuestaTexto: '16 partes',
      caso: 'potenciacion',
      casoNombre: 'Potenciación',
      videoCaso: 'problema2',
      pista: 'Cada doblez por la mitad duplica (× 2) el número de partes.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: 'Con cada doblez las partes se duplican: 2^4 = 2 × 2 × 2 × 2 = 16 partes.',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para resolver el problema?',
          respuesta: 'Potencia 2^4',
          respuestaCorrecta: 'Potencia 2^4',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Potencia 2^4',
            'Multiplicación 4 × 2',
            'Potencia 4^2',
            'División 4 ÷ 2',
          ],
          pistaError:
            'Cada doblez multiplica por 2 las partes anteriores; al doblar 4 veces obtienes 2 elevado a 4.',
          expresionSimplificada: '2^4',
          tipoPropiedad: 'potenciacion',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 2^4?',
          respuesta: 16,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 2 × 2 × 2 × 2.',
          expresionSimplificada: '16',
          tipoPropiedad: 'potenciacion',
        },
      ],
    },

    // 8. Bacterias (2 pasos, 1 pregunta)
    {
      id: 8,
      operacion: 'Una bacteria se cuadriplica cada día. Si empiezas con 1, ¿cuántas hay en 3 días?',
      respuesta: 64,
      respuestaTexto: '64 bacterias',
      caso: 'potenciacion',
      casoNombre: 'Potenciación',
      videoCaso: 'problema2',
      pista: 'Cuadriplicarse cada día significa multiplicar por 4 tantas veces como días transcurran.',
      pistasDiferidas: true,
      esProblema: true,
      explicacion: 'Cada día se multiplica por 4: 4^3 = 4 × 4 × 4 = 64 bacterias.',
      pasos: [
        {
          pregunta: '¿Qué operación debes realizar para resolver el problema?',
          respuesta: 'Potencia 4^3',
          respuestaCorrecta: 'Potencia 4^3',
          tipo: 'selector',
          tipoPaso: 'seleccion',
          opciones: [
            'Potencia 4^3',
            'Multiplicación 4 × 3',
            'Suma 4 + 3',
            'Potencia 3^4',
          ],
          pistaError:
            'Cuadriplicarse significa multiplicar por 4 cada día durante 3 días: la base es 4 y el exponente es 3.',
          expresionSimplificada: '4^3',
          tipoPropiedad: 'potenciacion',
        },
        {
          pregunta: 'Operación final: ¿cuánto es 4^3?',
          respuesta: 64,
          tipo: 'input',
          tipoPaso: 'input',
          pistaError: 'Multiplica 4 × 4 × 4 (4 × 4 = 16 y 16 × 4 = 64).',
          expresionSimplificada: '64',
          tipoPropiedad: 'potenciacion',
        },
      ],
    },
  ];

  return ejercicios.map((ejercicio) => ({
    ...ejercicio,
    pasos: ejercicio.pasos.map((paso) =>
      paso.tipoPaso === 'seleccion' && paso.opciones && paso.opciones.length > 2
        ? { ...paso, opciones: mezclarOpciones(paso.opciones) }
        : paso
    ),
  }));
}
