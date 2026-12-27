/**
 * Gates do Delfus Premium: o que cada plano libera e até quanto. Contrato entre o bot e o painel.
 *
 * O tipo e o valor de fábrica de cada gate moram aqui (código). O valor de cada plano mora no banco
 * (`billing.plans.features`, editado na tela de admin do painel), e um servidor pode ter um valor
 * próprio com validade (`billing.overrides`). Ordem de resolução, a mesma no bot e no painel:
 *
 *   fábrica (aqui) ← plano `free` do banco ← plano pago em vigor ← overrides vigentes
 *
 * Limite `null` = sem limite. Quem já passou do limite mantém o que tem: o gate só barra criar mais.
 */
export type PlanFeatureDef =
  | { type: 'flag'; default: boolean; label: string; description?: string }
  | { type: 'limit'; default: number | null; label: string; description?: string };

export const PLAN_FEATURES = {
  customBotProfile: {
    type: 'flag',
    default: false,
    label: 'Avatar e banner do bot',
    description: 'Trocar a foto e o banner do bot no servidor. Apelido e bio continuam livres.',
  },
  voiceGenerators: { type: 'limit', default: 1, label: 'Geradores de voz dinâmica' },
  forms: { type: 'limit', default: 5, label: 'Formulários' },
  autoReplies: { type: 'limit', default: 15, label: 'Respostas automáticas' },
  channelAutomations: { type: 'limit', default: 5, label: 'Automações de canal' },
  vipTiers: { type: 'limit', default: 3, label: 'Planos de VIP' },
  summaryPerUserDaily: { type: 'limit', default: 4, label: '/resumo por pessoa por dia' },
  summaryPerGuildDaily: { type: 'limit', default: 10, label: '/resumo no servidor por dia' },
  summarySchedules: { type: 'limit', default: 0, label: 'Canais com resumo automático' },
  transcriptionMinutesDaily: { type: 'limit', default: 5, label: 'Minutos de transcrição por dia' },
  backupsPerDay: {
    type: 'limit',
    default: 1,
    label: 'Backups automáticos por dia',
    description: '2 libera a cada 12 horas, 3 a cada 8 e 6 a cada 4.',
  },
  autoBackupsKept: { type: 'limit', default: 10, label: 'Backups automáticos guardados' },
  serverNetworks: {
    type: 'limit',
    default: 1,
    label: 'Redes de servidores',
    description: 'Conta por dono: basta um servidor dele ter o plano.',
  },
  aiWithoutCredits: {
    type: 'flag',
    default: false,
    label: 'IA sem gastar créditos do /vote',
  },
} as const satisfies Record<string, PlanFeatureDef>;

export type PlanFeatureKey = keyof typeof PLAN_FEATURES;
export type PlanFeatureValue = boolean | number | null;
export type PlanFeatures = { [K in PlanFeatureKey]: (typeof PLAN_FEATURES)[K]['type'] extends 'flag' ? boolean : number | null };

/**
 * Valores de partida do Premium (semente da tela de admin; depois vale o que estiver no banco).
 * Formulários, geradores de voz e níveis de VIP ficam no teto técnico (FORMS_MAX, 1 + MAX_EXTRA_HUBS, VIP_LIMITS):
 * prometer mais do que isso no plano é vender o que o sistema recusa.
 */
export const PREMIUM_SEED: PlanFeatures = {
  customBotProfile: true,
  voiceGenerators: 6,
  forms: 25,
  autoReplies: 100,
  channelAutomations: 50,
  vipTiers: 10,
  summaryPerUserDaily: 10,
  summaryPerGuildDaily: 40,
  summarySchedules: 3,
  transcriptionMinutesDaily: 60,
  backupsPerDay: 6,
  autoBackupsKept: 42,
  serverNetworks: 3,
  aiWithoutCredits: true,
};

export const isPlanFeatureKey = (k: string): k is PlanFeatureKey => Object.prototype.hasOwnProperty.call(PLAN_FEATURES, k);

/** Valor aceito para o gate (o que vem do banco é JSON: valor de tipo errado é ignorado, não quebra). */
function valido(key: PlanFeatureKey, v: unknown): v is PlanFeatureValue {
  if (PLAN_FEATURES[key].type === 'flag') return typeof v === 'boolean';
  return v === null || (typeof v === 'number' && Number.isInteger(v) && v >= 0);
}

export type PlanFeatureOverride = { feature: string; value: unknown; expiresAt: Date | string | null };

/**
 * Gates resolvidos de um servidor. `free` e `plan` são o JSON `features` das linhas de `billing.plans`
 * (o plano `free` e o pago em vigor, se houver). Chave desconhecida ou valor inválido é ignorado.
 */
export function resolvePlanFeatures(input: {
  free?: Record<string, unknown> | null;
  plan?: Record<string, unknown> | null;
  overrides?: PlanFeatureOverride[];
  now?: Date;
}): PlanFeatures {
  const now = input.now ?? new Date();
  const r: Record<string, PlanFeatureValue> = {};
  for (const [k, d] of Object.entries(PLAN_FEATURES)) r[k] = d.default;
  for (const camada of [input.free, input.plan]) {
    for (const [k, v] of Object.entries(camada ?? {})) if (isPlanFeatureKey(k) && valido(k, v)) r[k] = v;
  }
  for (const o of input.overrides ?? []) {
    if (o.expiresAt && new Date(o.expiresAt) <= now) continue;
    if (isPlanFeatureKey(o.feature) && valido(o.feature, o.value)) r[o.feature] = o.value;
  }
  return r as PlanFeatures;
}

/** Cabe mais um? `null` = sem limite. Quem já tem `count` acima do limite mantém, mas não cria. */
export const canAddMore = (limit: number | null, count: number): boolean => limit === null || count < limit;
