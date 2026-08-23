import { Pregunta, ServicioId, preguntas, servicios } from "./contenido";

export type Respuestas = Record<string, string>;

export type Puntaje = { id: ServicioId; nombre: string; puntos: number; bloqueado: boolean };

export type Resultado = {
  puntajes: Puntaje[];
  recomendados: Puntaje[];
  hayContinuidad: boolean;
  motivoBloqueo: string | null;
};

function opcionElegida(pregunta: Pregunta, respuestas: Respuestas) {
  const id = respuestas[pregunta.id];
  return pregunta.opciones.find((o) => o.id === id) ?? null;
}

export function calcular(respuestas: Respuestas): Resultado {
  const acumulado: Record<ServicioId, number> = {
    consulta: 0,
    yoga: 0,
    respiracion: 0,
    programa: 0,
  };

  let hayContinuidad = true;

  for (const pregunta of preguntas) {
    const opcion = opcionElegida(pregunta, respuestas);
    if (!opcion) continue;
    if (opcion.continuidad === false) hayContinuidad = false;
    for (const [servicio, valor] of Object.entries(opcion.puntos)) {
      acumulado[servicio as ServicioId] += valor as number;
    }
  }

  const puntajes: Puntaje[] = servicios.map((s) => {
    const bloqueado = s.requiereContinuidad && !hayContinuidad;
    return {
      id: s.id,
      nombre: s.nombre,
      puntos: bloqueado ? 0 : acumulado[s.id],
      bloqueado,
    };
  });

  const ordenados = [...puntajes].sort((a, b) => b.puntos - a.puntos);
  const disponibles = ordenados.filter((p) => !p.bloqueado && p.puntos > 0);
  const primero = disponibles[0];
  const segundo = disponibles[1];

  const recomendados = primero
    ? segundo && segundo.puntos >= primero.puntos * 0.6
      ? [primero, segundo]
      : [primero]
    : [];

  return {
    puntajes: ordenados,
    recomendados,
    hayContinuidad,
    motivoBloqueo: hayContinuidad
      ? null
      : "Como estás pocos días, dejamos el programa de ocho semanas afuera y te proponemos sesiones sueltas.",
  };
}

export function registro(respuestas: Respuestas, resultado: Resultado, version: string) {
  const detalle = preguntas
    .map((p) => {
      const opcion = p.opciones.find((o) => o.id === respuestas[p.id]);
      return opcion ? { pregunta: p.id, respuesta: opcion.id, texto: opcion.etiqueta } : null;
    })
    .filter(Boolean) as { pregunta: string; respuesta: string; texto: string }[];

  return {
    referencia: referenciaDe(respuestas),
    fecha: "2026-02-14 10:42",
    consentimiento: `aceptado ${version}`,
    respuestas: detalle,
    sugeridos: resultado.recomendados.map((r) => r.nombre),
  };
}

export function referenciaDe(respuestas: Respuestas) {
  const semilla = Object.values(respuestas).join("");
  let n = 0;
  for (let i = 0; i < semilla.length; i += 1) {
    n = (n * 31 + semilla.charCodeAt(i)) % 9000;
  }
  return `OR-${1000 + n}`;
}

export function mensajeWhatsapp(respuestas: Respuestas, resultado: Resultado) {
  const reg = registro(respuestas, resultado, "");
  const lineas = reg.respuestas.map((r) => `- ${r.texto}`).join("\n");
  const sugeridos = resultado.recomendados.map((r) => r.nombre).join(" y ");
  return `Hola, completé la orientación en el sitio.\nReferencia ${reg.referencia}.\n\nLo que contesté:\n${lineas}\n\nMe sugirió: ${sugeridos}.`;
}
