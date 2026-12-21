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
    title: "Juntar la información",
    body: "Pedirle al cliente planos, datos, horarios y responsables, y perseguir lo que falta. Cada cliente lo manda distinto.",
  },
  {
    title: "Pasarla al plano",
    body: "Recorridos, salidas, extintores y señalética, planta por planta. Horas de trabajo mecánico antes de poder revisar algo.",
  },
  {
    title: "Escribir el plan, otra vez",
    body: "Memoria, roles, procedimientos y cálculos con el mismo formato de siempre, y cuidando que coincidan con los planos.",
  },
] as const;

export const steps: Step[] = [
  {
    n: "01",
    title: "Cargás la documentación",
    body: "Los planos del espacio y el cuestionario con cómo funciona: turnos, personal, instalaciones y riesgos.",
  },
  {
    n: "02",
    title: "Securia la procesa",
    body: "La IA entiende el edificio y su uso: salidas, recorridos, ocupación, equipamiento y lo que falta confirmar.",
  },
  {
    n: "03",
    title: "Recibís la solución",
    body: "El plan de evacuación completo y el plano de cada planta, coherentes entre sí y listos para revisar.",
  },
  {
    n: "04",
    title: "Revisás y firmás",
    body: "Ajustás lo que haga falta, verificás en el lugar y lo presentás con tu firma. El criterio final es tuyo.",
  },
];

export const capabilities: Capability[] = [
  {
    icon: "layers",
    title: "Todo en un solo lugar",
    body: "Planos, cuestionario, fotos y documentos del cliente, ordenados por edificio y por planta.",
  },
  {
    icon: "sheet",
    title: "Plan y planos que coinciden",
    body: "Los números del documento son los mismos que los del plano. Nada se pasa a mano dos veces.",
  },
  {
    icon: "check",
    title: "Nada queda librado al azar",
    body: "Lo que no está claro o falta, se marca como pendiente para que lo resuelvas antes de firmar.",
  },
  {
    icon: "route",
    title: "Menos idas y vueltas",
    body: "El cliente sabe desde el primer día qué tiene que mandar, con un cuestionario claro y listo para compartir.",
  },
  {
    icon: "cad",
    title: "Editable hasta el final",
    body: "Si querés mover un extintor o cambiar un rol, lo cambiás. Vos tenés la última palabra.",
  },
  {
    icon: "extinguisher",
    title: "Crece con tu cartera",
    body: "Más clientes sin más horas de dibujo. Pagás por planta, cuando la necesitás.",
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
    q: "¿En qué formato van los planos?",
    a: "Hoy trabajamos con el plano de AutoCAD de cada planta (DWG o DXF), que es lo que suelen tener los clientes. Si solo tenés otro formato, contanos.",
  },
  {
    q: "¿Qué pasa si el plano viene desprolijo?",
    a: "Si hay algo que no se puede interpretar con seguridad, te lo marca y te pregunta antes de seguir. No adivina.",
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
    a: "Los planos de cada planta y el cuestionario completo: datos del establecimiento, turnos y ocupación, roles de emergencia, instalaciones, riesgos y contactos. Lo podés descargar más arriba y mandárselo a tu cliente.",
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
