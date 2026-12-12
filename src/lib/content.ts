export interface Step {
  n: string;
  title: string;
  body: string;
}

export interface Capability {
  icon: "layers" | "route" | "extinguisher" | "check" | "cad" | "sheet";
  title: string;
  body: string;
}

export interface Plan {
  name: string;
  price: number;
  period: "plano" | "mes";
  plans: number;
  note: string;
  featured?: boolean;
}

export interface Faq {
  q: string;
  a: string;
}

export const pains = [
  {
    title: "Limpiar el plano del cliente",
    body: "Llega un DWG con capas mezcladas, bloques anidados y referencias externas. Antes de dibujar una flecha hay que entender qué es cada cosa.",
  },
  {
    title: "Medir recorridos a mano",
    body: "Polilínea por polilínea, local por local, para verificar que ningún punto quede más lejos de una salida de lo que permite la norma.",
  },
  {
    title: "Armar la lámina, otra vez",
    body: "Leyenda, usted está aquí, orientación, escala y simbología. Lo mismo en cada planta y en cada cliente.",
  },
] as const;

export const steps: Step[] = [
  {
    n: "01",
    title: "Abrís el plano",
    body: "Trabajás sobre el DWG original, en tu AutoCAD. Securia lee capas, bloques y xrefs, e identifica muros, puertas, locales y salidas.",
  },
  {
    n: "02",
    title: "Calcula los recorridos",
    body: "Arma el camino desde cada local hasta la salida más cercana y lo mide. Los que superan el máximo quedan marcados.",
  },
  {
    n: "03",
    title: "Propone equipamiento",
    body: "Ubica extintores según la superficie, la señalética de salida y el usted está aquí, siguiendo la normativa que aplique.",
  },
  {
    n: "04",
    title: "Revisás y lo dibuja",
    body: "Te muestra el chequeo de calidad y lo que necesita que confirmes. Aprobás o corregís, y lo dibuja en capas propias.",
  },
];

export const capabilities: Capability[] = [
  {
    icon: "layers",
    title: "Lee el DWG como viene",
    body: "Capas, bloques y referencias externas. No hace falta redibujar ni exportar a otro formato.",
  },
  {
    icon: "route",
    title: "Recorridos medidos",
    body: "Calcula el camino real a cada salida, esquivando muros, y muestra la distancia de cada uno.",
  },
  {
    icon: "extinguisher",
    title: "Extintores y señalética",
    body: "Propone cantidad y ubicación según superficie, y señaliza salidas y sentido de circulación.",
  },
  {
    icon: "check",
    title: "Chequeo de calidad",
    body: "Marca salidas sin señalizar, recorridos largos y aberturas dudosas antes de que llegue a tu rótulo.",
  },
  {
    icon: "cad",
    title: "Dibuja en tu AutoCAD",
    body: "El resultado queda en capas propias, editable. No es una imagen pegada encima del plano.",
  },
  {
    icon: "sheet",
    title: "Lámina lista para imprimir",
    body: "Leyenda, orientación, escala y usted está aquí con el criterio de ISO 23601.",
  },
];

export const norms = [
  {
    tag: "Nacional",
    title: "Decreto 351/79",
    body: "Reglamentario de la Ley 19.587. Su Anexo VII fija medios de escape, ancho de salidas, distancias máximas y dotación de extintores.",
  },
  {
    tag: "CABA",
    title: "Ley 5920",
    body: "Sistema de autoprotección. Exige planos de evacuación firmados por un profesional inscripto en el registro de Defensa Civil.",
  },
  {
    tag: "Internacional",
    title: "ISO 23601",
    body: "Criterios de diseño del plano: escala, orientación, usted está aquí, leyenda y simbología reconocible.",
  },
] as const;

export const pricing: Plan[] = [
  { name: "Por plano", price: 9, period: "plano", plans: 1, note: "Para un trabajo puntual." },
  { name: "Inicial", price: 29, period: "mes", plans: 10, note: "Profesional independiente." },
  { name: "Profesional", price: 59, period: "mes", plans: 30, note: "Cartera de clientes estable.", featured: true },
  { name: "Consultora", price: 119, period: "mes", plans: 80, note: "Equipos con varios matriculados." },
];

export const faqs: Faq[] = [
  {
    q: "¿Securia reemplaza al profesional?",
    a: "No. Hace el trabajo repetitivo y te muestra cada criterio que aplicó. La revisión, las decisiones y la firma siguen siendo del profesional habilitado.",
  },
  {
    q: "¿Necesito AutoCAD?",
    a: "Sí. Securia trabaja como complemento de AutoCAD en Windows, directamente sobre el DWG que ya usás.",
  },
  {
    q: "¿Qué pasa si el plano viene desprolijo?",
    a: "Si hay capas mezcladas o aberturas que no se pueden interpretar con seguridad, te lo marca y te pregunta antes de seguir. No adivina.",
  },
  {
    q: "¿Sirve fuera de CABA?",
    a: "La base es el Decreto 351/79, que rige en todo el país. Las normativas provinciales y municipales se van a ir sumando. Si trabajás con una en particular, contanos cuál.",
  },
  {
    q: "¿Cuándo va a estar disponible?",
    a: "Estamos en desarrollo. Vamos a abrir el acceso anticipado de a poco, empezando por quienes se anoten en la lista.",
  },
  {
    q: "¿Los precios son definitivos?",
    a: "No. Son una referencia de cómo pensamos cobrarlo y pueden cambiar antes del lanzamiento.",
  },
];
