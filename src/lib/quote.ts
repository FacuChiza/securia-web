export const QUOTE = {
  base: 20,
  tiers: [
    { upTo: 300, rate: 0.05 },
    { upTo: 2000, rate: 0.02 },
    { upTo: Number.POSITIVE_INFINITY, rate: 0.008 },
  ],
  extraPlanta: 7,
  extraEscalera: 8,
  min: 29,
  customFrom: 10000,
} as const;

export const USOS = [
  { id: "vivienda", label: "Vivienda", factor: 0.9 },
  { id: "oficina", label: "Oficina", factor: 1 },
  { id: "comercio", label: "Comercio o gastronomía", factor: 1.15 },
  { id: "industrial", label: "Industria o depósito", factor: 1.2 },
  { id: "educativo", label: "Educación, salud o geriátrico", factor: 1.3 },
] as const;

export const ENTRADAS = [
  { id: "proyecto", label: "DWG o PDF del proyecto", factor: 1 },
  { id: "foto", label: "Foto o croquis", factor: 1.3 },
] as const;

export type UsoId = (typeof USOS)[number]["id"];
export type EntradaId = (typeof ENTRADAS)[number]["id"];

export interface QuoteInput {
  m2: number;
  plantas: number;
  escaleras: number;
  uso: UsoId;
  entrada: EntradaId;
}

export interface QuoteResult {
  custom: boolean;
  price: number;
  superficie: number;
  extras: number;
  minApplied: boolean;
}

export function superficieCost(m2: number): number {
  let prev = 0;
  let total = 0;
  for (const { upTo, rate } of QUOTE.tiers) {
    if (m2 <= prev) break;
    total += (Math.min(m2, upTo) - prev) * rate;
    prev = upTo;
  }
  return total;
}

export function quote(input: QuoteInput): QuoteResult {
  const m2 = Math.max(0, input.m2);
  const superficie = superficieCost(m2);
  const extras = Math.max(0, input.plantas - 1) * QUOTE.extraPlanta + Math.max(0, input.escaleras - 1) * QUOTE.extraEscalera;
  if (m2 > QUOTE.customFrom) return { custom: true, price: 0, superficie, extras, minApplied: false };
  const uso = USOS.find((u) => u.id === input.uso)?.factor ?? 1;
  const entrada = ENTRADAS.find((e) => e.id === input.entrada)?.factor ?? 1;
  const raw = Math.round((QUOTE.base + superficie + extras) * uso * entrada);
  return { custom: false, price: Math.max(QUOTE.min, raw), superficie, extras, minApplied: raw < QUOTE.min };
}

export interface Example extends QuoteInput {
  name: string;
}

export const EXAMPLES: Example[] = [
  { name: "Casa", m2: 80, plantas: 1, escaleras: 1, uso: "vivienda", entrada: "proyecto" },
  { name: "Restaurante", m2: 150, plantas: 1, escaleras: 1, uso: "comercio", entrada: "proyecto" },
  { name: "Oficinas, 3 pisos", m2: 900, plantas: 3, escaleras: 1, uso: "oficina", entrada: "proyecto" },
  { name: "Nave industrial", m2: 3000, plantas: 1, escaleras: 0, uso: "industrial", entrada: "proyecto" },
  { name: "Edificio, 8 pisos", m2: 4000, plantas: 8, escaleras: 2, uso: "oficina", entrada: "proyecto" },
];
