/**
 * Formulários (0.16.0; revisão, ações e fórum na 0.17.0): entidade própria, reutilizável, guardada em
 * `GuildConfig.settings.forms`. Um botão ou opção de menu só aponta para um
 * formulário (`{ kind: 'form', formId }`, em interactive-panels). O bot monta o
 * modal a partir daqui e posta as respostas no destino; as respostas nunca vão
 * para o banco.
 *
 * Extensão (sem quebrar o contrato): os objetos não são `strict`, então um bot
 * antigo ignora chaves novas. As fases seguintes entram como chaves opcionais
 * (`review`, `onSubmit`, `onApprove`) e como novos tipos de `destination`.
 */
import { z } from 'zod';
import { snowflakeSchema } from '../snowflake';

/** Limites do formulário, os mesmos que o Discord impõe ao modal (discord-api-types 0.38). */
export const FORM_LIMITS = {
  /** Formulários por servidor. */
  FORMS_MAX: 25,
  /** Componentes de topo do modal (campos + blocos de texto). */
  FIELDS_MAX: 5,
  /** Nome interno do formulário (só no painel). */
  NAME_MAX: 100,
  /** Título da janela (modal). */
  TITLE_MAX: 45,
  /** Rótulo de cada campo (Label.label). */
  LABEL_MAX: 45,
  /** Descrição embaixo do rótulo (Label.description). */
  DESCRIPTION_MAX: 100,
  /** Texto de exemplo (placeholder) de texto e listas. */
  PLACEHOLDER_MAX: 100,
  /** Tamanho máximo de uma resposta de texto. */
  ANSWER_MAX: 4000,
  /** Bloco de texto de instrução dentro da janela. */
  TEXT_BLOCK_MAX: 1000,
  /** Opções de uma lista (StringSelect). */
  SELECT_OPTIONS_MAX: 25,
  /** Opções de escolha única (RadioGroup): de 2 a 10. */
  RADIO_OPTIONS_MIN: 2,
  RADIO_OPTIONS_MAX: 10,
  /** Opções de caixas de seleção (CheckboxGroup). */
  CHECKBOX_OPTIONS_MAX: 10,
  /** Texto, valor e descrição de cada opção. */
  OPTION_TEXT_MAX: 100,
  /** Usuários, cargos ou canais escolhidos num seletor. */
  PICK_MAX: 25,
  /** Arquivos num envio de arquivo. */
  FILES_MAX: 10,
  /** Tipos de arquivo aceitos. */
  FILE_TYPES_MAX: 10,
  /** Cargos marcados no destino. */
  MENTION_ROLES_MAX: 5,
  /** Mensagem de confirmação para quem enviou. */
  CONFIRMATION_MAX: 2000,
  /** Cargos exigidos para responder. */
  REQUIRED_ROLES_MAX: 10,
  /** Envios por pessoa por dia: padrão e teto. */
  PER_DAY_DEFAULT: 5,
  PER_DAY_MAX: 50,
  /** Envios do formulário inteiro (todo mundo somado) por minuto: padrão e teto. */
  FORM_PER_MINUTE_DEFAULT: 10,
  FORM_PER_MINUTE_MAX: 60,
  /** Envios do formulário inteiro por dia: padrão e teto. */
  FORM_PER_DAY_DEFAULT: 200,
  FORM_PER_DAY_MAX: 2000,
  /** Teto total de respostas (opcional). */
  TOTAL_MAX: 100000,
  /** Cargos que revisam as respostas (0.17.0). */
  REVIEWER_ROLES_MAX: 10,
  /** Ações automáticas por momento (ao enviar, aprovar, recusar). */
  AUTO_ACTIONS_MAX: 5,
  /** Tags aplicadas ao post no fórum de destino. */
  FORUM_TAGS_MAX: 5,
  /** Motivo escrito por quem revisa (modal, parágrafo). */
  REASON_MAX: 1000,
} as const;

/** Id estável (custom_id do campo, chave no Redis): curto e sem separadores do bot. */
export const formIdSchema = z
  .string()
  .min(1)
  .max(32)
  .regex(/^[A-Za-z0-9_-]+$/);

const label = z.string().min(1).max(FORM_LIMITS.LABEL_MAX);
const description = z.string().max(FORM_LIMITS.DESCRIPTION_MAX).optional();
const placeholder = z.string().max(FORM_LIMITS.PLACEHOLDER_MAX).optional();

/** Uma opção de lista, escolha única ou caixas. `value` é estável; `label` pode mudar. */
export const formOptionSchema = z.object({
  value: z.string().min(1).max(FORM_LIMITS.OPTION_TEXT_MAX),
  label: z.string().min(1).max(FORM_LIMITS.OPTION_TEXT_MAX),
  description: z.string().max(FORM_LIMITS.OPTION_TEXT_MAX).optional(),
});

const base = { id: formIdSchema, label, description };
const pickCount = z.number().int().min(0).max(FORM_LIMITS.PICK_MAX);

/** Texto curto ou parágrafo (TextInput). */
export const formTextFieldSchema = z.object({
  ...base,
  type: z.literal('text'),
  style: z.enum(['short', 'paragraph']).default('short'),
  required: z.boolean().default(true),
  minLength: z.number().int().min(0).max(FORM_LIMITS.ANSWER_MAX).optional(),
  /** Ausente = o máximo do Discord (4000). */
  maxLength: z.number().int().min(1).max(FORM_LIMITS.ANSWER_MAX).optional(),
  placeholder,
});

/** Lista de opções escritas pelo dono (StringSelect). */
export const formSelectFieldSchema = z.object({
  ...base,
  type: z.literal('select'),
  options: z.array(formOptionSchema).min(1).max(FORM_LIMITS.SELECT_OPTIONS_MAX),
  required: z.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder,
});

/** Escolher pessoas, cargos, pessoas ou cargos, ou canais do servidor. */
const pickerField = <T extends 'user' | 'role' | 'mentionable'>(type: T) =>
  z.object({
    ...base,
    type: z.literal(type),
    required: z.boolean().default(true),
    minValues: pickCount.optional(),
    maxValues: pickCount.min(1).optional(),
    placeholder,
  });
export const formUserFieldSchema = pickerField('user');
export const formRoleFieldSchema = pickerField('role');
export const formMentionableFieldSchema = pickerField('mentionable');
export const formChannelFieldSchema = z.object({
  ...base,
  type: z.literal('channel'),
  required: z.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder,
  /** Tipos de canal do Discord aceitos (ausente = todos). */
  channelTypes: z.array(z.number().int().min(0).max(20)).max(10).optional(),
});

/** Envio de arquivos (FileUpload). `fileTypes`: 'image' | 'video' | 'audio' | '.ext'. */
export const formFileFieldSchema = z.object({
  ...base,
  type: z.literal('file'),
  required: z.boolean().default(true),
  minFiles: z.number().int().min(0).max(FORM_LIMITS.FILES_MAX).optional(),
  maxFiles: z.number().int().min(1).max(FORM_LIMITS.FILES_MAX).optional(),
  fileTypes: z
    .array(z.union([z.enum(['image', 'video', 'audio']), z.string().regex(/^\.[A-Za-z0-9]{1,10}$/)]))
    .max(FORM_LIMITS.FILE_TYPES_MAX)
    .optional(),
});

/** Escolha única (RadioGroup), 2 a 10 opções. */
export const formRadioFieldSchema = z.object({
  ...base,
  type: z.literal('radio'),
  options: z
    .array(formOptionSchema)
    .min(FORM_LIMITS.RADIO_OPTIONS_MIN)
    .max(FORM_LIMITS.RADIO_OPTIONS_MAX),
  required: z.boolean().default(true),
});

/** Várias caixas (CheckboxGroup), até 10 opções. */
export const formCheckboxesFieldSchema = z.object({
  ...base,
  type: z.literal('checkboxes'),
  options: z.array(formOptionSchema).min(1).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX),
  required: z.boolean().default(true),
  minValues: z.number().int().min(0).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX).optional(),
  maxValues: z.number().int().min(1).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX).optional(),
});

/** Uma caixa só, sim ou não (Checkbox). Não tem "obrigatória" no Discord. */
export const formCheckboxFieldSchema = z.object({
  ...base,
  type: z.literal('checkbox'),
});

/** Texto de instrução dentro da janela (TextDisplay no topo do modal); não é pergunta. */
export const formTextBlockSchema = z.object({
  id: formIdSchema,
  type: z.literal('text_block'),
  content: z.string().min(1).max(FORM_LIMITS.TEXT_BLOCK_MAX),
});

export const formFieldSchema = z
  .discriminatedUnion('type', [
    formTextFieldSchema,
    formSelectFieldSchema,
    formUserFieldSchema,
    formRoleFieldSchema,
    formMentionableFieldSchema,
    formChannelFieldSchema,
    formFileFieldSchema,
    formRadioFieldSchema,
    formCheckboxesFieldSchema,
    formCheckboxFieldSchema,
    formTextBlockSchema,
  ])
  .superRefine((f, ctx) => {
    const issue = (message: string, path: string): void => {
      ctx.addIssue({ code: 'custom', message, path: [path] });
    };
    if ('options' in f && new Set(f.options.map((o) => o.value)).size !== f.options.length) {
      issue('duas opções com o mesmo valor', 'options');
    }
    if (f.type === 'text' && f.minLength !== undefined && f.maxLength !== undefined && f.minLength > f.maxLength) {
      issue('mínimo maior que o máximo', 'minLength');
    }
    if ('minValues' in f || 'maxValues' in f) {
      const min = (f as { minValues?: number }).minValues;
      const max = (f as { maxValues?: number }).maxValues;
      if (min !== undefined && max !== undefined && min > max) issue('mínimo maior que o máximo', 'minValues');
      const count = 'options' in f ? f.options.length : undefined;
      if (count !== undefined && max !== undefined && max > count) issue('máximo maior que o número de opções', 'maxValues');
      if (count !== undefined && min !== undefined && min > count) issue('mínimo maior que o número de opções', 'minValues');
    }
    if (f.type === 'file' && f.minFiles !== undefined && f.maxFiles !== undefined && f.minFiles > f.maxFiles) {
      issue('mínimo maior que o máximo', 'minFiles');
    }
  });

/** Tipos de campo que recebem resposta (todos menos o bloco de texto). */
export const FORM_INPUT_TYPES = [
  'text',
  'select',
  'user',
  'role',
  'mentionable',
  'channel',
  'file',
  'radio',
  'checkboxes',
  'checkbox',
] as const;

/**
 * Para onde vão as respostas. União por tipo: `channel` (mensagem no canal) e,
 * desde a 0.17.0, `forum` (um post por resposta, com tags opcionais). Um bot
 * antigo recusa só o formulário que usar um tipo que ele não conhece.
 */
export const formDestinationSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('channel'), channelId: snowflakeSchema }),
  z.object({
    type: z.literal('forum'),
    channelId: snowflakeSchema,
    tagIds: z.array(snowflakeSchema).max(FORM_LIMITS.FORUM_TAGS_MAX).optional(),
    /**
     * Tags que acompanham a decisão (0.18.0, exigem `review`), uma tag do fórum cada.
     * O post nasce com `tagIds` + `pendingTagId`; ao aprovar ou recusar, o bot tira as
     * tags de decisão e põe a da decisão tomada, sem mexer nas outras. "Pedir mais
     * informações" não mexe em tag. As três são diferentes entre si e de fora de
     * `tagIds`, e o post tem no máximo uma delas por vez: com qualquer uma definida,
     * `tagIds` + 1 cabe no teto de 5 do Discord.
     */
    pendingTagId: snowflakeSchema.optional(),
    approvedTagId: snowflakeSchema.optional(),
    rejectedTagId: snowflakeSchema.optional(),
  }),
]);

/** Campos de `destination` (fórum) com as tags de decisão, na ordem em que aparecem. */
export const FORM_DECISION_TAG_KEYS = ['pendingTagId', 'approvedTagId', 'rejectedTagId'] as const;

/**
 * Ação automática (0.17.0) sobre quem enviou: dar ou tirar um cargo (com a
 * hierarquia conferida pelo bot e por quem configura), ou abrir um ticket na
 * categoria com as respostas como primeira mensagem.
 */
export const formAutoActionSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('add_role'), roleId: snowflakeSchema }),
  z.object({ type: z.literal('remove_role'), roleId: snowflakeSchema }),
  z.object({ type: z.literal('open_ticket'), categoryId: z.string().min(1).max(64) }),
]);
const autoActions = z.array(formAutoActionSchema).max(FORM_LIMITS.AUTO_ACTIONS_MAX);

/** Revisão pela equipe na própria mensagem: Aprovar, Recusar, Pedir mais informações. */
export const formReviewSchema = z.object({
  /** Quem pode decidir (basta um destes cargos). Vazio: só quem tem Gerenciar servidor. */
  reviewerRoleIds: z.array(snowflakeSchema).max(FORM_LIMITS.REVIEWER_ROLES_MAX),
  /** Avisa o membro por DM da decisão (DM fechada: segue sem avisar). */
  notifyMember: z.boolean().default(true),
});

export const formLimitsSchema = z.object({
  /** Envios por pessoa por dia (ausente = 5). Fixo: 1 envio a cada 60 s por pessoa. */
  perUserPerDay: z.number().int().min(1).max(FORM_LIMITS.PER_DAY_MAX).optional(),
  /** Envios do formulário inteiro por minuto (ausente = 10). */
  perFormPerMinute: z.number().int().min(1).max(FORM_LIMITS.FORM_PER_MINUTE_MAX).optional(),
  /** Envios do formulário inteiro por dia, UTC (ausente = 200). */
  perFormPerDay: z.number().int().min(1).max(FORM_LIMITS.FORM_PER_DAY_MAX).optional(),
});

export const formAvailabilitySchema = z
  .object({
    /** Cada pessoa responde uma vez só (conta no Redis com prazo longo). */
    onePerUser: z.boolean().optional(),
    /** Aberto a partir de / até (ISO 8601). */
    opensAt: z.string().datetime({ offset: true }).optional(),
    closesAt: z.string().datetime({ offset: true }).optional(),
    /** Fecha sozinho ao chegar a N respostas. */
    maxResponses: z.number().int().min(1).max(FORM_LIMITS.TOTAL_MAX).optional(),
  })
  .refine((a) => !a.opensAt || !a.closesAt || Date.parse(a.opensAt) < Date.parse(a.closesAt), {
    message: 'fecha antes de abrir',
    path: ['closesAt'],
  });

export const formSchema = z
  .object({
    id: formIdSchema,
    /** Nome interno, só no painel. */
    name: z.string().min(1).max(FORM_LIMITS.NAME_MAX),
    /** Título da janela no Discord. */
    title: z.string().min(1).max(FORM_LIMITS.TITLE_MAX),
    enabled: z.boolean().default(true),
    fields: z.array(formFieldSchema).min(1).max(FORM_LIMITS.FIELDS_MAX),
    destination: formDestinationSchema,
    /** Cargos marcados no destino (no máximo 1 vez a cada 5 min por formulário). */
    mentionRoleIds: z.array(snowflakeSchema).max(FORM_LIMITS.MENTION_ROLES_MAX).optional(),
    /** Resposta só para quem enviou. Ausente = texto padrão do bot. */
    confirmation: z.string().max(FORM_LIMITS.CONFIRMATION_MAX).optional(),
    limits: formLimitsSchema.optional(),
    availability: formAvailabilitySchema.optional(),
    /** Quem pode responder: precisa de pelo menos um destes cargos (ausente = todos). */
    access: z
      .object({ requiredRoleIds: z.array(snowflakeSchema).min(1).max(FORM_LIMITS.REQUIRED_ROLES_MAX) })
      .optional(),
    /** Revisão pela equipe (0.17.0). Ausente = as respostas só chegam. */
    review: formReviewSchema.optional(),
    /** Ações ao chegar uma resposta. */
    onSubmit: autoActions.optional(),
    /** Ações ao aprovar e ao recusar (exigem `review`). */
    onApprove: autoActions.optional(),
    onReject: autoActions.optional(),
  })
  .superRefine((f, ctx) => {
    const issue = (message: string, path: string): void => {
      ctx.addIssue({ code: 'custom', message, path: [path] });
    };
    if (!f.review) {
      if (f.onApprove?.length) issue('ação ao aprovar sem revisão', 'onApprove');
      if (f.onReject?.length) issue('ação ao recusar sem revisão', 'onReject');
    }
    if (f.destination.type === 'forum') {
      const d = f.destination;
      const tagIssue = (message: string, key: string): void => {
        ctx.addIssue({ code: 'custom', message, path: ['destination', key] });
      };
      const fixed = new Set(d.tagIds ?? []);
      const seen = new Set<string>();
      let decisionTags = 0;
      for (const key of FORM_DECISION_TAG_KEYS) {
        const id = d[key];
        if (!id) continue;
        decisionTags++;
        if (!f.review) tagIssue('tag de decisão sem revisão', key);
        else if (seen.has(id)) tagIssue('a mesma tag em duas decisões', key);
        else if (fixed.has(id)) tagIssue('tag de decisão que também é do envio', key);
        seen.add(id);
      }
      // no post fica no máximo uma tag de decisão por vez (aguardando, depois a decisão)
      if (decisionTags > 0 && fixed.size + 1 > FORM_LIMITS.FORUM_TAGS_MAX) {
        tagIssue('tags do envio mais a de decisão passam de 5', 'tagIds');
      }
    }
    const lists = [
      ['onSubmit', f.onSubmit],
      ['onApprove', f.onApprove],
      ['onReject', f.onReject],
    ] as const;
    for (const [key, list] of lists) {
      if (!list) continue;
      if (list.filter((a) => a.type === 'open_ticket').length > 1) issue('mais de um ticket', key);
      const added = new Set(list.flatMap((a) => (a.type === 'add_role' ? [a.roleId] : [])));
      if (list.some((a) => a.type === 'remove_role' && added.has(a.roleId))) {
        issue('dá e tira o mesmo cargo', key);
      }
    }
    // um envio abre no máximo um ticket: ao enviar OU na decisão
    const submitTicket = f.onSubmit?.some((a) => a.type === 'open_ticket');
    const decisionTicket = [...(f.onApprove ?? []), ...(f.onReject ?? [])].some((a) => a.type === 'open_ticket');
    if (submitTicket && decisionTicket) issue('ticket ao enviar e na decisão', 'onSubmit');
    if (new Set(f.fields.map((x) => x.id)).size !== f.fields.length) {
      ctx.addIssue({ code: 'custom', message: 'dois campos com o mesmo id', path: ['fields'] });
    }
    if (!f.fields.some((x) => x.type !== 'text_block')) {
      ctx.addIssue({ code: 'custom', message: 'o formulário precisa de pelo menos uma pergunta', path: ['fields'] });
    }
  });

/** `settings.forms`: lista de formulários do servidor. */
export const formsConfigSchema = z
  .object({
    version: z.literal(1).default(1),
    items: z.array(formSchema).max(FORM_LIMITS.FORMS_MAX).default([]),
  })
  .refine((c) => new Set(c.items.map((f) => f.id)).size === c.items.length, {
    message: 'dois formulários com o mesmo id',
    path: ['items'],
  });

export type FormField = z.infer<typeof formFieldSchema>;
export type FormFieldType = FormField['type'];
export type FormInputField = Exclude<FormField, { type: 'text_block' }>;
export type FormOption = z.infer<typeof formOptionSchema>;
export type FormDestination = z.infer<typeof formDestinationSchema>;
export type Form = z.infer<typeof formSchema>;
export type FormsConfig = z.infer<typeof formsConfigSchema>;
export type FormAutoAction = z.infer<typeof formAutoActionSchema>;
export type FormReview = z.infer<typeof formReviewSchema>;
