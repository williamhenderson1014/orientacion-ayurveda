export type ServicioId = "consulta" | "yoga" | "respiracion" | "programa";

export type Servicio = {
  id: ServicioId;
  nombre: string;
  linea: string;
  texto: string;
  detalle: string;
  duracion: string;
  imagen: string;
  requiereContinuidad: boolean;
};

export const servicios: Servicio[] = [
  {
    id: "consulta",
    nombre: "Consulta ayurvédica",
    linea: "El punto de partida para casi todo el mundo",
    texto:
      "Una hora larga de conversación y observación para entender cómo está funcionando el cuerpo hoy, qué lo desregula y qué se puede sostener en la vida real de cada persona.",
    detalle:
      "De ahí sale la rutina diaria, las pautas de alimentación y, si hace falta, el trabajo con aceites y preparados. Es la base sobre la que se apoya todo lo demás.",
    duracion: "75 minutos",
    imagen: "/img/consulta.jpg",
    requiereContinuidad: false,
  },
  {
    id: "yoga",
    nombre: "Yoga",
    linea: "Movimiento con criterio, no una clase más",
    texto:
      "Clases en grupos chicos y sesiones individuales, con variantes accesibles para cada cuerpo. La idea no es rendir, es aflojar lo que está rígido y sostener lo que está flojo.",
    detalle:
      "Trabajamos sobre columna, cadera y hombros, que es donde se acumula casi todo lo que traen las personas que llegan tensas o con dolores de escritorio.",
    duracion: "60 minutos",
    imagen: "/img/yoga.jpg",
    requiereContinuidad: false,
  },
  {
    id: "respiracion",
    nombre: "Respiración consciente",
    linea: "Lo más corto y lo que más rápido se nota",
    texto:
      "Prácticas guiadas de pranayama y respiración funcional para bajar revoluciones, dormir mejor y recuperar la calma en el medio del día sin necesidad de una hora libre.",
    detalle:
      "Se aprende en una sesión y se practica en diez minutos por día. Es lo que mejor funciona para quien está de paso y quiere llevarse algo que sirva.",
    duracion: "45 minutos",
    imagen: "/img/respiracion.jpg",
    requiereContinuidad: false,
  },
  {
    id: "programa",
    nombre: "Programa personalizado",
    linea: "Para quien puede sostener un proceso",
    texto:
      "Ocho semanas combinando consulta, práctica y seguimiento, con ajustes cada quince días según cómo va respondiendo el cuerpo y cómo va la vida de esa persona.",
    detalle:
      "Pide continuidad, así que lo proponemos solamente a quien vive en la zona o va a seguir en línea. A quien está de paso le ofrecemos sesiones sueltas.",
    duracion: "8 semanas",
    imagen: "/img/programa.jpg",
    requiereContinuidad: true,
  },
];

export type Opcion = {
  id: string;
  etiqueta: string;
  puntos: Partial<Record<ServicioId, number>>;
  continuidad?: boolean;
};

export type Pregunta = {
  id: string;
  titulo: string;
  ayuda: string;
  enChat: string;
  opciones: Opcion[];
};

export const preguntas: Pregunta[] = [
  {
    id: "motivo",
    titulo: "¿Qué es lo que más te está molestando ahora?",
    ayuda: "Elegí lo que más pesa en el día a día. Después afinamos.",
    enChat: "Contame qué es lo que más te está molestando ahora.",
    opciones: [
      { id: "sueno", etiqueta: "Duermo mal", puntos: { respiracion: 3, consulta: 2 } },
      { id: "ansiedad", etiqueta: "Ansiedad o estrés", puntos: { respiracion: 3, yoga: 2 } },
      { id: "dolor", etiqueta: "Dolores o rigidez", puntos: { yoga: 3, consulta: 2 } },
      { id: "digestion", etiqueta: "Digestión pesada", puntos: { consulta: 4 } },
      { id: "energia", etiqueta: "Ando sin energía", puntos: { consulta: 3, yoga: 1 } },
    ],
  },
  {
    id: "estado",
    titulo: "¿Cómo te sentís la mayor parte del día?",
    ayuda: "No hay respuesta correcta, es para entender por dónde entrar.",
    enChat: "¿Y cómo te sentís la mayor parte del día?",
    opciones: [
      { id: "acelerado", etiqueta: "Acelerado y disperso", puntos: { respiracion: 3, yoga: 1 } },
      { id: "pesado", etiqueta: "Pesado y sin ganas", puntos: { yoga: 3, consulta: 1 } },
      { id: "tenso", etiqueta: "Tenso, con la cabeza rápida", puntos: { respiracion: 2, yoga: 2 } },
      { id: "variable", etiqueta: "Cambia mucho de un día a otro", puntos: { consulta: 3 } },
    ],
  },
  {
    id: "experiencia",
    titulo: "¿Tenés alguna práctica hecha?",
    ayuda: "Sirve para no mandarte a algo demasiado básico ni demasiado exigente.",
    enChat: "¿Ya venís practicando algo o arrancás de cero?",
    opciones: [
      { id: "cero", etiqueta: "Arranco de cero", puntos: { respiracion: 2, consulta: 1 } },
      { id: "algo", etiqueta: "Algo hice, sin constancia", puntos: { yoga: 2, programa: 1 } },
      { id: "constante", etiqueta: "Practico bastante seguido", puntos: { yoga: 2, programa: 2 } },
    ],
  },
  {
    id: "tiempo",
    titulo: "¿Cuánto tiempo real tenés por semana?",
    ayuda: "Real, no el que te gustaría tener.",
    enChat: "¿Cuánto tiempo real tenés por semana para esto?",
    opciones: [
      { id: "poco", etiqueta: "Menos de una hora", puntos: { respiracion: 3 } },
      { id: "medio", etiqueta: "Dos o tres horas", puntos: { yoga: 2, consulta: 1, programa: 1 } },
      { id: "mucho", etiqueta: "Más de tres horas", puntos: { programa: 3, yoga: 1 } },
    ],
  },
  {
    id: "modalidad",
    titulo: "¿Presencial en Punta del Este o en línea?",
    ayuda: "Trabajamos de las dos formas, cambia lo que te podemos proponer.",
    enChat: "¿Te queda mejor presencial acá en Punta o en línea?",
    opciones: [
      { id: "presencial", etiqueta: "Presencial", puntos: { consulta: 2, yoga: 1 } },
      { id: "online", etiqueta: "En línea", puntos: { respiracion: 2, programa: 1 } },
      { id: "mixto", etiqueta: "Las dos me sirven", puntos: { programa: 2, consulta: 1 } },
    ],
  },
  {
    id: "permanencia",
    titulo: "¿Estás unos días o te quedás?",
    ayuda: "Punta cambia mucho según el mes y esto define bastante.",
    enChat: "Una última. ¿Estás unos días por acá o te quedás?",
    opciones: [
      { id: "visita", etiqueta: "Estoy unos días", puntos: { respiracion: 2, consulta: 1 }, continuidad: false },
      { id: "temporada", etiqueta: "Toda la temporada", puntos: { yoga: 2, programa: 1 }, continuidad: true },
      { id: "vive", etiqueta: "Vivo acá o sigo en línea", puntos: { programa: 3, yoga: 1 }, continuidad: true },
    ],
  },
];

export const consentimiento = {
  version: "v1.2",
  texto:
    "Autorizo a guardar mis respuestas para preparar la primera sesión y a que me contacten por WhatsApp o correo.",
};

export const equipo = [
  { nombre: "Dirección del centro", rol: "Ayurveda y consulta inicial" },
  { nombre: "Sala de práctica", rol: "Yoga en grupos de hasta ocho personas" },
  { nombre: "Espacio en línea", rol: "Respiración y seguimiento a distancia" },
];

export const horarios = [
  { dia: "Lunes a viernes", franja: "8:00 a 20:00" },
  { dia: "Sábados", franja: "9:00 a 14:00" },
  { dia: "En línea", franja: "Agenda extendida, coordinada por WhatsApp" },
];
