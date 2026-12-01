/**
 * Painéis interativos (SP2). Config persistida em `GuildConfig.interactivePanels`
 * (Json): o bot lê e executa, o painel web escreve. Cada componente carrega UMA
 * ação + um gate de permissão opcional (sem action-sets — ver spec SP2).
 */
import { z } from 'zod';
import { snowflakeSchema } from '../snowflake';
import { emojiSchema } from './components';
import { embedSchema, embedTotalChars } from './embed';
import { componentV2Schema, componentsV2TotalChars, countComponentsV2 } from './components-v2';
import { LIMITS } from '../limits';

/** Mensagem enviada por DM ao perder a tag: texto ou mensagem do criador (embed). */
export const tagLossDmSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('text'), text: z.string().min(1).max(2000) }),
  z.object({ kind: z.literal('saved_message'), savedMessageId: z.string().min(1) }),
]);

/**
 * Quem pode usar o componente. Condições somam (E): cargos permitidos e/ou
 * exigir a tag do servidor ativa no perfil (primary guild do Discord).
 * Precisa de pelo menos uma condição.
 */
export const panelGateSchema = z
  .object({
    allowedRoleIds: z.array(snowflakeSchema).default([]),
    requireServerTag: z.boolean().optional(),
    /** DM opcional quando a pessoa tira a tag e perde o cargo da recompensa.
     *  Frequência travada pelo bot (não configurável por servidor). */
    tagLossDm: tagLossDmSchema.optional(),
    denyMessage: z.string().max(2000).optional(),
  })
  .refine((g) => g.allowedRoleIds.length > 0 || g.requireServerTag === true, {
    message: 'gate precisa de cargos permitidos ou da tag do servidor',
    path: ['allowedRoleIds'],
  });

export const replyTextActionSchema = z.object({
  kind: z.literal('reply_text'),
  text: z.string().min(1).max(2000),
  ephemeral: z.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: z.boolean().optional(),
});

/** Teto de cargos que uma ação de cargo tira ao dar (troca: dá A, tira B). */
export const ROLE_ACTION_REMOVE_MAX = 5;

export const roleActionSchema = z
  .object({
    kind: z.literal('role'),
    roleId: snowflakeSchema,
    mode: z.enum(['toggle', 'add', 'remove']).default('toggle'),
    /**
     * Só um por vez: ao dar este cargo, o bot tira os outros cargos das ações
     * `exclusive` do mesmo painel (ou da mesma resposta). Ex.: cores do nome.
     */
    exclusive: z.boolean().optional(),
    /** Resposta ao dar o cargo; `{cargo}` vira o nome do cargo. Ausente = padrão do bot. */
    messageOnAdd: z.string().max(2000).optional(),
    /** Resposta ao tirar o cargo; `{cargo}` vira o nome do cargo. */
    messageOnRemove: z.string().max(2000).optional(),
    /**
     * Troca (0.15.0): cargos que o bot tira quando DÁ `roleId` (ex.: tira "não
     * verificado" ao dar "membro"). O bot dá primeiro e tira depois. `add` tira
     * mesmo se a pessoa já tinha o cargo; `toggle` tira só ao dar e não devolve
     * ao tirar; em `remove` não se aplica. Ausente = não tira nada.
     */
    removeRoleIds: z.array(snowflakeSchema).max(ROLE_ACTION_REMOVE_MAX).optional(),
  })
  .refine((a) => !a.removeRoleIds?.includes(a.roleId), {
    message: 'o cargo dado não pode estar entre os cargos a tirar',
    path: ['removeRoleIds'],
  });

export const savedMsgActionSchema = z.object({
  kind: z.literal('saved_msg'),
  customResponseId: z.string().min(1),
  ephemeral: z.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: z.boolean().optional(),
});

/** Responde com uma mensagem do criador de mensagens (tabela saved_messages). */
export const savedMessageActionSchema = z.object({
  kind: z.literal('saved_message'),
  savedMessageId: z.string().min(1),
  ephemeral: z.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: z.boolean().optional(),
});

/**
 * Abre um ticket da categoria, como o botão do painel de tickets: mesmo formulário e
 * mesmas regras (limites, cargos bloqueados). `categoryId` é o id da categoria na config
 * de tickets do servidor (ex.: "denuncia").
 */
export const ticketOpenActionSchema = z.object({
  kind: z.literal('ticket_open'),
  categoryId: z.string().min(1).max(40),
});

/** Limites do formulário (0.16.0), os mesmos que o Discord impõe ao modal. */
export const FORM_LIMITS = {
  /** Campos por modal. */
  QUESTIONS_MAX: 5,
  /** Título do modal. */
  TITLE_MAX: 45,
  /** Rótulo de cada pergunta. */
  LABEL_MAX: 45,
  /** Texto de exemplo (placeholder) de cada pergunta. */
  PLACEHOLDER_MAX: 100,
  /** Tamanho máximo de uma resposta. */
  ANSWER_MAX: 4000,
  /** Cargos marcados no canal de destino a cada envio. */
  MENTION_ROLES_MAX: 5,
  /** Envios por pessoa por dia em cada formulário: padrão e teto configurável. */
  PER_DAY_DEFAULT: 5,
  PER_DAY_MAX: 50,
} as const;

/** Uma pergunta do modal: vira um campo de texto curto ou de parágrafo. */
export const formQuestionSchema = z.object({
  /** Id estável da pergunta (custom_id do campo no modal). */
  id: z
    .string()
    .min(1)
    .max(32)
    .regex(/^[A-Za-z0-9_-]+$/),
  label: z.string().min(1).max(FORM_LIMITS.LABEL_MAX),
  style: z.enum(['short', 'paragraph']).default('short'),
  required: z.boolean().default(true),
  /** Ausente = o máximo do Discord (4000). */
  maxLength: z.number().int().min(1).max(FORM_LIMITS.ANSWER_MAX).optional(),
  placeholder: z.string().max(FORM_LIMITS.PLACEHOLDER_MAX).optional(),
});

/**
 * Abre um formulário (modal) e posta as respostas num canal do servidor (0.16.0).
 * O bot não guarda as respostas: só posta. Limite fixo de 1 envio a cada 60 s
 * por pessoa e formulário, e `maxPerDay` por dia (ausente = 5).
 */
export const formActionSchema = z
  .object({
    kind: z.literal('form'),
    title: z.string().min(1).max(FORM_LIMITS.TITLE_MAX),
    questions: z.array(formQuestionSchema).min(1).max(FORM_LIMITS.QUESTIONS_MAX),
    /** Canal (do mesmo servidor) que recebe as respostas. */
    channelId: snowflakeSchema,
    /** Resposta só para quem enviou. Ausente = texto padrão do bot. */
    confirmation: z.string().max(2000).optional(),
    /** Cargos marcados na mensagem das respostas. Ausente = ninguém é marcado. */
    mentionRoleIds: z.array(snowflakeSchema).max(FORM_LIMITS.MENTION_ROLES_MAX).optional(),
    maxPerDay: z.number().int().min(1).max(FORM_LIMITS.PER_DAY_MAX).optional(),
  })
  .refine((f) => new Set(f.questions.map((q) => q.id)).size === f.questions.length, {
    message: 'duas perguntas com o mesmo id',
    path: ['questions'],
  });

export const panelActionSchema = z.discriminatedUnion('kind', [
  replyTextActionSchema,
  roleActionSchema,
  savedMsgActionSchema,
  savedMessageActionSchema,
  ticketOpenActionSchema,
  formActionSchema,
]);

const BUTTON_STYLES = ['primary', 'secondary', 'success', 'danger'] as const;

export const panelButtonSchema = z.object({
  id: z.string().min(1),
  type: z.literal('button'),
  label: z.string().min(1).max(80),
  emoji: emojiSchema.optional(),
  style: z.enum(BUTTON_STYLES).default('secondary'),
  gate: panelGateSchema.optional(),
  action: panelActionSchema,
});

export const panelSelectOptionSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1).max(100),
  description: z.string().max(100).optional(),
  emoji: emojiSchema.optional(),
  gate: panelGateSchema.optional(),
  action: panelActionSchema,
});

export const panelSelectSchema = z.object({
  id: z.string().min(1),
  type: z.literal('select'),
  placeholder: z.string().max(150).optional(),
  /**
   * Volta o menu ao placeholder depois de cada escolha. Sem isso o Discord
   * continua mostrando a opção escolhida e escolher a mesma de novo não manda
   * nada (num menu de cargo liga/desliga, não dá para tirar o cargo).
   * Ausente = true: o bot limpa por padrão; `false` mantém a escolha visível.
   */
  clearAfterUse: z.boolean().optional(),
  options: z.array(panelSelectOptionSchema).min(1).max(25),
});

export const panelComponentSchema = z.discriminatedUnion('type', [
  panelButtonSchema,
  panelSelectSchema,
]);

/**
 * Quantas linhas as automações ocupam no deploy — espelha o bot: botões
 * seguidos agrupam de 5 em 5 e cada menu ocupa a sua linha (e fecha o grupo
 * de botões anterior, então a ordem importa).
 */
export function countPanelAutomationRows(components: { type: 'button' | 'select' }[]): number {
  let rows = 0;
  let buttons = 0;
  for (const c of components) {
    if (c.type === 'select') {
      rows += Math.ceil(buttons / 5) + 1;
      buttons = 0;
    } else buttons++;
  }
  return rows + Math.ceil(buttons / 5);
}

/** Componentes que as automações somam no teto de 40: linhas + cada botão/menu. */
export function countPanelAutomationComponents(
  components: { type: 'button' | 'select' }[],
): number {
  return countPanelAutomationRows(components) + components.length;
}

/**
 * Lugar de um botão/menu com ação dentro dos blocos: link para este endereço
 * com o id do componente (o bot troca pelo de verdade no envio).
 */
export const ACTION_SLOT_URL = 'https://delfus.app/acao/';

/** Ids dos componentes que já têm lugar na árvore V2 (linhas, ao lado do texto, cartões). */
export function actionSlotIds(tree: readonly unknown[]): Set<string> {
  const ids = new Set<string>();
  const visit = (n: unknown) => {
    const node = n as { type?: number; style?: number; url?: unknown; components?: unknown[]; accessory?: unknown } | null;
    if (!node) return;
    if (node.type === 2 && node.style === 5 && typeof node.url === 'string' && node.url.startsWith(ACTION_SLOT_URL)) {
      const id = node.url.slice(ACTION_SLOT_URL.length);
      if (id) ids.add(id);
    }
    if (node.accessory) visit(node.accessory);
    if (Array.isArray(node.components)) node.components.forEach(visit);
  };
  tree.forEach(visit);
  return ids;
}

export const interactivePanelSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1).max(100),
    enabled: z.boolean().default(true),
    /** Ausente = painel que só aparece dentro de outra resposta (ação
     *  `saved_message` apontando para o id dele); nunca foi publicado. */
    channelId: snowflakeSchema.optional(),
    messageId: snowflakeSchema.optional(),
    content: z.string().max(2000).optional(),
    /** Legado (até 0.9): um embed só. Painéis novos gravam `embeds`; o bot
     *  posta `embeds ?? [embed]`. */
    embed: embedSchema.optional(),
    embeds: z.array(embedSchema).min(1).max(LIMITS.EMBEDS_MAX).optional(),
    /** Corpo em Components V2 (flag 1<<15 derivada pelo bot no deploy — a
     *  flag NÃO é persistida). Exclusivo com `embed`/`content`: o Discord não
     *  aceita content/embeds numa mensagem com a flag V2. */
    componentsV2: z
      .array(componentV2Schema)
      .min(1)
      .max(LIMITS.V2_COMPONENTS_MAX)
      .optional(),
    components: z.array(panelComponentSchema).min(1).max(40),
  })
  .superRefine((panel, ctx) => {
    if (panel.embeds) {
      if (panel.embed) {
        ctx.addIssue({
          code: 'custom',
          path: ['embed'],
          message: 'use embeds ou embed, não os dois',
        });
      }
      const total = panel.embeds.reduce((sum, e) => sum + embedTotalChars(e), 0);
      if (total > LIMITS.EMBEDS_TOTAL_CHARS_MAX) {
        ctx.addIssue({
          code: 'custom',
          path: ['embeds'],
          message: `os embeds passam do teto de ${LIMITS.EMBEDS_TOTAL_CHARS_MAX} caracteres somados`,
        });
      }
    }
    if (!panel.componentsV2) return;
    if (panel.embed || panel.embeds) {
      ctx.addIssue({
        code: 'custom',
        path: ['componentsV2'],
        message: 'embed e componentsV2 são mutuamente exclusivos',
      });
    }
    if (panel.content) {
      ctx.addIssue({
        code: 'custom',
        path: ['content'],
        message: 'content não é permitido com componentsV2 (flag V2 do Discord)',
      });
    }
    // Teto agregado de caracteres da mensagem V2 — cada nó tem limite próprio,
    // mas a soma também estoura na API se passar do total. Botão/menu com lugar
    // nos blocos já conta como nó da árvore (o bot troca um pelo outro, mesma
    // contagem); só os sem lugar viram linhas no fim.
    const placed = actionSlotIds(panel.componentsV2);
    const total =
      countComponentsV2(panel.componentsV2) +
      countPanelAutomationComponents(panel.components.filter((c) => !placed.has(c.id)));
    if (total > LIMITS.V2_TOTAL_COMPONENTS_MAX) {
      ctx.addIssue({
        code: 'custom',
        path: ['componentsV2'],
        message: `blocos + botões/menus somam ${total} componentes; o Discord aceita ${LIMITS.V2_TOTAL_COMPONENTS_MAX}`,
      });
    }
    if (componentsV2TotalChars(panel.componentsV2) > LIMITS.V2_TOTAL_CHARS_MAX) {
      ctx.addIssue({
        code: 'custom',
        path: ['componentsV2'],
        message: `componentsV2 passa do teto de ${LIMITS.V2_TOTAL_CHARS_MAX} caracteres da mensagem V2`,
      });
    }
  });

export const interactivePanelsConfigSchema = z.object({
  enabled: z.boolean().default(false),
  panels: z.array(interactivePanelSchema).default([]),
});

export type PanelGate = z.infer<typeof panelGateSchema>;
export type TagLossDm = z.infer<typeof tagLossDmSchema>;
export type PanelAction = z.infer<typeof panelActionSchema>;
export type FormAction = z.infer<typeof formActionSchema>;
export type FormQuestion = z.infer<typeof formQuestionSchema>;
export type PanelButton = z.infer<typeof panelButtonSchema>;
export type PanelComponent = z.infer<typeof panelComponentSchema>;
export type PanelSelect = z.infer<typeof panelSelectSchema>;
export type InteractivePanel = z.infer<typeof interactivePanelSchema>;
export type InteractivePanelsConfig = z.infer<typeof interactivePanelsConfigSchema>;
