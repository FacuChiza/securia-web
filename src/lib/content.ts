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
  note: string;
  plantas: number;
  price: number;
  period: "pago único" | "mes";
  featured?: boolean;
}

export const EXTRA_PLANTA = 12;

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
    title: "Revisás, dibuja y documenta",
    body: "Te muestra el chequeo de calidad y lo que necesita que confirmes. Aprobás, lo dibuja en capas propias y arma la documentación.",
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
    title: "Lámina lista para revisar",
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
  { name: "Planta suelta", note: "Para un trabajo puntual.", plantas: 1, price: 19, period: "pago único" },
  { name: "Inicial", note: "Profesional independiente.", plantas: 5, price: 69, period: "mes" },
  { name: "Profesional", note: "Cartera de clientes estable.", plantas: 15, price: 149, period: "mes", featured: true },
  { name: "Estudio", note: "Equipos con varios matriculados.", plantas: 40, price: 299, period: "mes" },
];

export const planDocs = [
  { title: "Memoria descriptiva", body: "Edificio, actividad, ocupación y características constructivas." },
  { title: "Cálculo de medios de escape", body: "Factor de ocupación, unidades de ancho de salida y distancias." },
  { title: "Roles y cadena de mando", body: "Quién hace qué ante una emergencia, con sus reemplazos." },
  { title: "Procedimientos", body: "Aviso, evacuación por planta, punto de encuentro y regreso." },
  { title: "Planos por planta", body: "Uno por cada planta, con el mismo criterio y la misma simbología." },
  { title: "Equipamiento por planta", body: "Extintores y señalética, con cantidad, tipo y ubicación." },
] as const;

export const faqs: Faq[] = [
  {
    q: "¿Securia reemplaza al profesional?",
    a: "No. Hace el trabajo repetitivo y te muestra cada criterio que aplicó. La revisión, las decisiones y la firma siguen siendo del profesional habilitado.",
  },
  {
    q: "¿Quién responde por el plan?",
    a: "El profesional habilitado que lo firma. Securia entrega un borrador; verificar el edificio en el lugar, validar cada cálculo y presentar el plan siguen siendo tareas del profesional.",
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
    q: "¿Qué cuenta como una planta?",
    a: "Cada nivel del edificio. Un edificio de planta baja y dos pisos son tres plantas, aunque cada una tenga varios ambientes.",
  },
  {
    q: "¿Qué incluye cada planta?",
    a: "Cada planta incluye su lámina de evacuación y su parte de la documentación del plan: memoria descriptiva, cálculo de medios de escape, roles, procedimientos y equipamiento. Todo editable, para que lo ajustes antes de firmar.",
  },
  {
    q: "¿Qué información tengo que juntar?",
    a: "El plano en DWG o DXF de cada planta y el cuestionario completo: datos del establecimiento, turnos y ocupación, roles de emergencia, instalaciones, riesgos y contactos. Lo podés descargar más arriba y mandárselo a tu cliente.",
  },
  {
    q: "¿Qué no incluye?",
    a: "El precio por planta no incluye el estudio de carga de fuego, la capacitación de brigadistas ni la organización de simulacros. Si se pide el estudio de carga de fuego, el inventario se releva con la planilla que se descarga junto al cuestionario.",
  },
  {
    q: "¿Los precios son definitivos?",
    a: "No. Son una referencia de cómo pensamos cobrarlo y pueden cambiar antes del lanzamiento.",
  },
];
