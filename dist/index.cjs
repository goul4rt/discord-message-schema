"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  ACTION_SLOT_URL: () => ACTION_SLOT_URL,
  ERROR_CODES: () => ERROR_CODES,
  FORM_DECISION_TAG_KEYS: () => FORM_DECISION_TAG_KEYS,
  FORM_INPUT_TYPES: () => FORM_INPUT_TYPES,
  FORM_LIMITS: () => FORM_LIMITS,
  LIMITS: () => LIMITS,
  MECHANICS: () => MECHANICS,
  OUTCOMES: () => OUTCOMES,
  PLACEHOLDERS: () => PLACEHOLDERS,
  PLACEHOLDER_PATTERN: () => PLACEHOLDER_PATTERN,
  PLAN_FEATURES: () => PLAN_FEATURES,
  PREMIUM_SEED: () => PREMIUM_SEED,
  RARITIES: () => RARITIES,
  ROLE_ACTION_REMOVE_MAX: () => ROLE_ACTION_REMOVE_MAX,
  actionButtonSchema: () => actionButtonSchema,
  actionRowSchema: () => actionRowSchema,
  actionRowV2Schema: () => actionRowV2Schema,
  actionSlotId: () => actionSlotId,
  actionSlotIds: () => actionSlotIds,
  allowedMentionsSchema: () => allowedMentionsSchema,
  canAddMore: () => canAddMore,
  clickableUrlsV2: () => clickableUrlsV2,
  collapsibleItemSchema: () => collapsibleItemSchema,
  collapsibleSchema: () => collapsibleSchema,
  collapsibleSubComponentSchema: () => collapsibleSubComponentSchema,
  componentSchema: () => componentSchema,
  componentV2Schema: () => componentV2Schema,
  componentsV2TotalChars: () => componentsV2TotalChars,
  containerSchema: () => containerSchema,
  containerSubComponentSchema: () => containerSubComponentSchema,
  containsPlaceholder: () => containsPlaceholder,
  countComponentsV2: () => countComponentsV2,
  countPanelAutomationComponents: () => countPanelAutomationComponents,
  countPanelAutomationRows: () => countPanelAutomationRows,
  discordTimestamp: () => discordTimestamp,
  dropOptionSchema: () => dropOptionSchema,
  dropSchema: () => dropSchema,
  embedFieldSchema: () => embedFieldSchema,
  embedSchema: () => embedSchema,
  embedTotalChars: () => embedTotalChars,
  emojiSchema: () => emojiSchema,
  eventDropsConfigSchema: () => eventDropsConfigSchema,
  formActionSchema: () => formActionSchema,
  formAutoActionSchema: () => formAutoActionSchema,
  formAvailabilitySchema: () => formAvailabilitySchema,
  formChannelFieldSchema: () => formChannelFieldSchema,
  formCheckboxFieldSchema: () => formCheckboxFieldSchema,
  formCheckboxesFieldSchema: () => formCheckboxesFieldSchema,
  formDestinationSchema: () => formDestinationSchema,
  formFieldSchema: () => formFieldSchema,
  formFileFieldSchema: () => formFileFieldSchema,
  formIdSchema: () => formIdSchema,
  formLimitsSchema: () => formLimitsSchema,
  formMentionableFieldSchema: () => formMentionableFieldSchema,
  formOptionSchema: () => formOptionSchema,
  formRadioFieldSchema: () => formRadioFieldSchema,
  formReviewSchema: () => formReviewSchema,
  formRoleFieldSchema: () => formRoleFieldSchema,
  formSchema: () => formSchema,
  formSelectFieldSchema: () => formSelectFieldSchema,
  formTextBlockSchema: () => formTextBlockSchema,
  formTextFieldSchema: () => formTextFieldSchema,
  formUserFieldSchema: () => formUserFieldSchema,
  formsConfigSchema: () => formsConfigSchema,
  interactivePanelSchema: () => interactivePanelSchema,
  interactivePanelsConfigSchema: () => interactivePanelsConfigSchema,
  isComponentV2: () => isComponentV2,
  isPlanFeatureKey: () => isPlanFeatureKey,
  linkButtonSchema: () => linkButtonSchema,
  mediaGallerySchema: () => mediaGallerySchema,
  mediaItemSchema: () => mediaItemSchema,
  menuActionItemSchema: () => menuActionItemSchema,
  messageSchema: () => messageSchema,
  overflowMenuSchema: () => overflowMenuSchema,
  panelActionSchema: () => panelActionSchema,
  panelButtonSchema: () => panelButtonSchema,
  panelComponentSchema: () => panelComponentSchema,
  panelGateSchema: () => panelGateSchema,
  panelSelectOptionSchema: () => panelSelectOptionSchema,
  panelSelectSchema: () => panelSelectSchema,
  resolvePlaceholders: () => resolvePlaceholders,
  resolvePlanFeatures: () => resolvePlanFeatures,
  sectionSchema: () => sectionSchema,
  selectMenuSchema: () => selectMenuSchema,
  selectOptionSchema: () => selectOptionSchema,
  sendErrorSchema: () => sendErrorSchema,
  sendMessageRequestSchema: () => sendMessageRequestSchema,
  sendMessageResponseSchema: () => sendMessageResponseSchema,
  separatorSchema: () => separatorSchema,
  snowflakeSchema: () => snowflakeSchema,
  tagLossDmSchema: () => tagLossDmSchema,
  textDisplaySchema: () => textDisplaySchema,
  thumbnailSchema: () => thumbnailSchema,
  timePlaceholderValues: () => timePlaceholderValues,
  urlSchema: () => urlSchema,
  usernameSchema: () => usernameSchema,
  visitComponentsV2: () => visitComponentsV2
});
module.exports = __toCommonJS(index_exports);

// src/limits.ts
var LIMITS = {
  CONTENT_MAX: 2e3,
  /** Webhook username override limit (not the regular account username). */
  USERNAME_MAX: 80,
  EMBEDS_MAX: 10,
  EMBED_TITLE_MAX: 256,
  EMBED_DESCRIPTION_MAX: 4096,
  EMBED_FIELDS_MAX: 25,
  EMBED_FIELD_NAME_MAX: 256,
  EMBED_FIELD_VALUE_MAX: 1024,
  EMBED_FOOTER_TEXT_MAX: 2048,
  EMBED_AUTHOR_NAME_MAX: 256,
  EMBED_COLOR_MAX: 16777215,
  /** Sum of title + description + footer.text + author.name + field names/values across ALL embeds. */
  EMBEDS_TOTAL_CHARS_MAX: 6e3,
  ACTION_ROWS_MAX: 5,
  ROW_COMPONENTS_MAX: 5,
  BUTTON_LABEL_MAX: 80,
  SELECT_OPTIONS_MAX: 25,
  SELECT_PLACEHOLDER_MAX: 150,
  URL_MAX: 2048,
  /** Message flag `IsComponentsV2` (1 << 15). Imutável depois de enviada. */
  FLAG_COMPONENTS_V2: 32768,
  /** Componentes na raiz de uma mensagem V2 (o teto real é o total abaixo). */
  V2_COMPONENTS_MAX: 40,
  /** Filhos de um container: o próprio container já conta 1 dos 40. */
  V2_CONTAINER_CHILDREN_MAX: 39,
  /** A API recusa section com mais de 3 textos ("between 1 and 3"). */
  V2_SECTION_TEXTS_MAX: 3,
  /**
   * Total de componentes de uma mensagem V2, aninhados e acessórios incluídos
   * (itens de galeria não contam). Conferido na API em 11/11/2026:
   * 41 → COMPONENT_MAX_TOTAL_COMPONENTS_EXCEEDED.
   */
  V2_TOTAL_COMPONENTS_MAX: 40,
  V2_GALLERY_ITEMS_MAX: 10,
  V2_TEXT_DISPLAY_MAX: 4e3,
  /** Soma dos text displays de toda a árvore — análogo aos 6000 dos embeds. */
  V2_TOTAL_CHARS_MAX: 4e3,
  /** Bloco que abre e fecha (type 24). Conferido na API em 31/12/2026. */
  V2_COLLAPSIBLE_ITEMS_MAX: 10,
  V2_COLLAPSIBLE_LABEL_MAX: 100,
  V2_COLLAPSIBLE_DESCRIPTION_MAX: 100,
  /** Menu "⋯" (type 25): 8 itens somando os grupos; o 9º a API recusa. */
  V2_MENU_ITEMS_MAX: 8,
  V2_MENU_GROUPS_MAX: 8,
  V2_MENU_GROUP_LABEL_MAX: 80,
  V2_MENU_ITEM_LABEL_MAX: 80,
  V2_MENU_ITEM_DESCRIPTION_MAX: 100,
  V2_MENU_ITEM_URL_MAX: 512
};

// src/placeholders.ts
var PLACEHOLDERS = [
  {
    key: "server",
    token: "{{server}}",
    description: "Nome do servidor",
    example: "Delfus Community"
  },
  {
    key: "memberCount",
    token: "{{memberCount}}",
    description: "Quantidade de membros do servidor",
    example: "1234"
  },
  {
    key: "serverIcon",
    token: "{{serverIcon}}",
    description: "URL do \xEDcone do servidor",
    example: "https://cdn.discordapp.com/embed/avatars/0.png"
  },
  // Data/hora do envio como timestamp do Discord: cada pessoa vê no próprio
  // fuso e idioma. Numa agendada é a hora de cada disparo. O exemplo fixo é
  // 11/11/2026 14:30 UTC, que a prévia renderiza como no Discord.
  {
    key: "now",
    token: "{{now}}",
    description: "Data e hora do envio",
    example: "<t:1794407400:f>"
  },
  {
    key: "nowDate",
    token: "{{nowDate}}",
    description: "Data do envio",
    example: "<t:1794407400:D>"
  },
  {
    key: "nowTime",
    token: "{{nowTime}}",
    description: "Hora do envio",
    example: "<t:1794407400:t>"
  },
  {
    key: "nowRelative",
    token: "{{nowRelative}}",
    description: 'H\xE1 quanto tempo foi enviado (ex.: "h\xE1 5 minutos")',
    example: "<t:1794407400:R>"
  }
];
function discordTimestamp(date, style = "f") {
  const seconds = typeof date === "number" ? Math.floor(date) : Math.floor(date.getTime() / 1e3);
  return `<t:${seconds}:${style}>`;
}
function timePlaceholderValues(date) {
  return {
    now: discordTimestamp(date, "f"),
    nowDate: discordTimestamp(date, "D"),
    nowTime: discordTimestamp(date, "t"),
    nowRelative: discordTimestamp(date, "R")
  };
}
var PLACEHOLDER_PATTERN = /\{\{\s*([a-zA-Z][a-zA-Z0-9]*)\s*\}\}/;
var PLACEHOLDER_PATTERN_GLOBAL = new RegExp(PLACEHOLDER_PATTERN.source, "g");
function containsPlaceholder(text) {
  return PLACEHOLDER_PATTERN.test(text);
}
function resolveText(text, values) {
  PLACEHOLDER_PATTERN_GLOBAL.lastIndex = 0;
  return text.replace(PLACEHOLDER_PATTERN_GLOBAL, (match, key) => values[key] ?? match);
}
function resolvePlaceholders(value, values) {
  return resolveDeep(value, { ...timePlaceholderValues(/* @__PURE__ */ new Date()), ...values });
}
function resolveDeep(value, values) {
  if (typeof value === "string") {
    return resolveText(value, values);
  }
  if (Array.isArray(value)) {
    return value.map((item) => resolveDeep(item, values));
  }
  if (value !== null && typeof value === "object") {
    if (Object.getPrototypeOf(value) !== Object.prototype) {
      return value;
    }
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      out[k] = resolveDeep(v, values);
    }
    return out;
  }
  return value;
}

// src/schema/embed.ts
var import_zod = require("zod");
var BARE_PLACEHOLDER = /^\{\{\s*[a-zA-Z][a-zA-Z0-9]*\s*\}\}$/;
var urlSchema = import_zod.z.string().max(LIMITS.URL_MAX).refine((v) => /^https?:\/\/\S+$/.test(v) || BARE_PLACEHOLDER.test(v), {
  message: "Must be an http(s) URL or a single placeholder token"
});
var embedFieldSchema = import_zod.z.object({
  name: import_zod.z.string().min(1).max(LIMITS.EMBED_FIELD_NAME_MAX),
  value: import_zod.z.string().min(1).max(LIMITS.EMBED_FIELD_VALUE_MAX),
  inline: import_zod.z.boolean().optional()
});
var embedObjectSchema = import_zod.z.object({
  title: import_zod.z.string().min(1).max(LIMITS.EMBED_TITLE_MAX).optional(),
  description: import_zod.z.string().min(1).max(LIMITS.EMBED_DESCRIPTION_MAX).optional(),
  url: urlSchema.optional(),
  timestamp: import_zod.z.iso.datetime({ offset: true }).optional(),
  color: import_zod.z.number().int().min(0).max(LIMITS.EMBED_COLOR_MAX).optional(),
  footer: import_zod.z.object({
    text: import_zod.z.string().min(1).max(LIMITS.EMBED_FOOTER_TEXT_MAX),
    icon_url: urlSchema.optional()
  }).optional(),
  author: import_zod.z.object({
    name: import_zod.z.string().min(1).max(LIMITS.EMBED_AUTHOR_NAME_MAX),
    url: urlSchema.optional(),
    icon_url: urlSchema.optional()
  }).optional(),
  image: import_zod.z.object({ url: urlSchema }).optional(),
  thumbnail: import_zod.z.object({ url: urlSchema }).optional(),
  fields: import_zod.z.array(embedFieldSchema).max(LIMITS.EMBED_FIELDS_MAX).optional()
});
var embedSchema = embedObjectSchema.superRefine((embed, ctx) => {
  const hasContent = !!embed.title || !!embed.description || !!embed.author || !!embed.footer || !!embed.image || !!embed.thumbnail || (embed.fields?.length ?? 0) > 0;
  if (!hasContent) {
    ctx.addIssue({
      code: "custom",
      message: "Embed must have at least one visible field"
    });
  }
});
function embedTotalChars(embed) {
  let total = (embed.title?.length ?? 0) + (embed.description?.length ?? 0);
  total += embed.footer?.text.length ?? 0;
  total += embed.author?.name.length ?? 0;
  for (const field of embed.fields ?? []) {
    total += field.name.length + field.value.length;
  }
  return total;
}

// src/schema/components.ts
var import_zod2 = require("zod");
var emojiSchema = import_zod2.z.object({
  id: import_zod2.z.string().optional(),
  name: import_zod2.z.string().optional(),
  animated: import_zod2.z.boolean().optional()
}).refine((e) => !!e.id || !!e.name, {
  message: "Emoji must have a name (unicode) or an id (custom)"
});
var buttonBase = {
  type: import_zod2.z.literal(2),
  label: import_zod2.z.string().max(LIMITS.BUTTON_LABEL_MAX).optional(),
  emoji: emojiSchema.optional(),
  disabled: import_zod2.z.boolean().optional()
};
var requireLabelOrEmoji = (button, ctx) => {
  if (!button.label && !button.emoji) {
    ctx.addIssue({ code: "custom", message: "Button needs a label or an emoji" });
  }
};
var linkButtonSchema = import_zod2.z.object({ ...buttonBase, style: import_zod2.z.literal(5), url: urlSchema }).superRefine(requireLabelOrEmoji);
var actionButtonSchema = import_zod2.z.object({
  ...buttonBase,
  style: import_zod2.z.union([import_zod2.z.literal(1), import_zod2.z.literal(2), import_zod2.z.literal(3), import_zod2.z.literal(4)]),
  custom_id: import_zod2.z.string().min(1).max(100)
}).superRefine(requireLabelOrEmoji);
var selectOptionSchema = import_zod2.z.object({
  label: import_zod2.z.string().min(1).max(100),
  value: import_zod2.z.string().min(1).max(100),
  description: import_zod2.z.string().max(100).optional(),
  emoji: emojiSchema.optional(),
  default: import_zod2.z.boolean().optional()
});
var selectMenuSchema = import_zod2.z.object({
  type: import_zod2.z.literal(3),
  custom_id: import_zod2.z.string().min(1).max(100),
  placeholder: import_zod2.z.string().max(LIMITS.SELECT_PLACEHOLDER_MAX).optional(),
  min_values: import_zod2.z.number().int().min(0).max(LIMITS.SELECT_OPTIONS_MAX).optional(),
  max_values: import_zod2.z.number().int().min(1).max(LIMITS.SELECT_OPTIONS_MAX).optional(),
  options: import_zod2.z.array(selectOptionSchema).min(1).max(LIMITS.SELECT_OPTIONS_MAX)
}).superRefine((menu, ctx) => {
  if (menu.min_values !== void 0 && menu.max_values !== void 0 && menu.min_values > menu.max_values) {
    ctx.addIssue({
      code: "custom",
      path: ["min_values"],
      message: "min_values cannot exceed max_values"
    });
  }
  if (menu.max_values !== void 0 && menu.max_values > menu.options.length) {
    ctx.addIssue({
      code: "custom",
      path: ["max_values"],
      message: "max_values cannot exceed the number of options"
    });
  }
});
var componentSchema = import_zod2.z.union([
  linkButtonSchema,
  actionButtonSchema,
  selectMenuSchema
]);
var actionRowSchema = import_zod2.z.object({
  type: import_zod2.z.literal(1),
  components: import_zod2.z.array(componentSchema).min(1).max(LIMITS.ROW_COMPONENTS_MAX)
}).superRefine((row, ctx) => {
  row.components.forEach((component, index) => {
    const isLinkButton = component.type === 2 && component.style === 5;
    if (!isLinkButton) {
      ctx.addIssue({
        code: "custom",
        path: ["components", index],
        message: "Only link buttons are supported in v1"
      });
    }
  });
});

// src/schema/components-v2.ts
var import_zod3 = require("zod");

// src/schema/visit-v2.ts
var NESTED_LISTS = ["items", "groups"];
function visitComponentsV2(nodes, visit, path = []) {
  return nodes.flatMap((node, i) => visitNode(node, visit, [...path, i]));
}
var isObject = (v) => !!v && typeof v === "object";
function visitNode(raw, visit, path) {
  if (!isObject(raw) || typeof raw.type !== "number") return [raw];
  const replaced = visit(raw, path);
  if (replaced) return replaced;
  const node = { ...raw };
  if (Array.isArray(raw.components)) {
    const kids = visitComponentsV2(raw.components, visit, [...path, "components"]);
    if (kids.length === 0) return [];
    node.components = kids;
  }
  for (const key of NESTED_LISTS) {
    const list = raw[key];
    if (!Array.isArray(list)) continue;
    const kept = list.flatMap((entry, i) => {
      if (!isObject(entry) || !Array.isArray(entry.components)) return [entry];
      const kids = visitComponentsV2(entry.components, visit, [...path, key, i, "components"]);
      return kids.length > 0 ? [{ ...entry, components: kids }] : [];
    });
    if (kept.length === 0) return [];
    node[key] = kept;
  }
  if (isObject(raw.accessory)) {
    const [accessory] = visitNode(raw.accessory, visit, [...path, "accessory"]);
    if (!accessory) return Array.isArray(node.components) ? node.components : [];
    node.accessory = accessory;
  }
  return [node];
}

// src/schema/components-v2.ts
var mediaItemSchema = import_zod3.z.object({ url: urlSchema });
var textDisplaySchema = import_zod3.z.object({
  type: import_zod3.z.literal(10),
  content: import_zod3.z.string().min(1).max(LIMITS.V2_TEXT_DISPLAY_MAX)
});
var thumbnailSchema = import_zod3.z.object({
  type: import_zod3.z.literal(11),
  media: mediaItemSchema,
  description: import_zod3.z.string().max(1024).optional(),
  spoiler: import_zod3.z.boolean().optional(),
  /** 0 a 4 (`ThumbnailSize` da API). Ausente = o tamanho de sempre. */
  size: import_zod3.z.number().int().min(0).max(4).optional()
});
var separatorSchema = import_zod3.z.object({
  type: import_zod3.z.literal(14),
  divider: import_zod3.z.boolean().optional(),
  /** 1 = pequeno, 2 = grande. */
  spacing: import_zod3.z.union([import_zod3.z.literal(1), import_zod3.z.literal(2)]).optional()
});
var mediaGallerySchema = import_zod3.z.object({
  type: import_zod3.z.literal(12),
  items: import_zod3.z.array(
    import_zod3.z.object({
      media: mediaItemSchema,
      description: import_zod3.z.string().max(1024).optional(),
      spoiler: import_zod3.z.boolean().optional()
    })
  ).min(1).max(LIMITS.V2_GALLERY_ITEMS_MAX)
});
var menuActionItemSchema = import_zod3.z.object({
  type: import_zod3.z.literal(26),
  style: import_zod3.z.literal(3),
  label: import_zod3.z.string().min(1).max(LIMITS.V2_MENU_ITEM_LABEL_MAX),
  url: urlSchema.max(LIMITS.V2_MENU_ITEM_URL_MAX),
  description: import_zod3.z.string().min(1).max(LIMITS.V2_MENU_ITEM_DESCRIPTION_MAX).optional(),
  emoji: emojiSchema.optional(),
  disabled: import_zod3.z.boolean().optional(),
  custom_id: import_zod3.z.never().optional()
});
var overflowMenuSchema = import_zod3.z.object({
  type: import_zod3.z.literal(25),
  groups: import_zod3.z.array(
    import_zod3.z.object({
      label: import_zod3.z.string().min(1).max(LIMITS.V2_MENU_GROUP_LABEL_MAX).optional(),
      components: import_zod3.z.array(menuActionItemSchema).min(1).max(LIMITS.V2_MENU_ITEMS_MAX)
    })
  ).min(1).max(LIMITS.V2_MENU_GROUPS_MAX)
}).superRefine((menu, ctx) => {
  const total = menu.groups.reduce((n, g) => n + g.components.length, 0);
  if (total > LIMITS.V2_MENU_ITEMS_MAX) {
    ctx.addIssue({
      code: "custom",
      path: ["groups"],
      message: `o "\u22EF" aceita ${LIMITS.V2_MENU_ITEMS_MAX} itens somando os grupos (${total})`
    });
  }
});
var actionRowV2Schema = import_zod3.z.object({
  type: import_zod3.z.literal(1),
  components: import_zod3.z.array(import_zod3.z.union([...componentSchema.options, overflowMenuSchema])).min(1).max(LIMITS.ROW_COMPONENTS_MAX)
}).superRefine((row, ctx) => {
  row.components.forEach((component, index) => {
    if (component.type === 25) return;
    if (component.type === 2 && component.style === 5) return;
    ctx.addIssue({
      code: "custom",
      path: ["components", index],
      message: "Only link buttons and overflow menus are supported"
    });
  });
});
var sectionSchema = import_zod3.z.object({
  type: import_zod3.z.literal(9),
  components: import_zod3.z.array(textDisplaySchema).min(1).max(LIMITS.V2_SECTION_TEXTS_MAX),
  accessory: import_zod3.z.union([thumbnailSchema, linkButtonSchema, overflowMenuSchema])
});
var collapsibleSubComponentSchema = import_zod3.z.union([
  textDisplaySchema,
  sectionSchema,
  separatorSchema,
  mediaGallerySchema,
  actionRowV2Schema
]);
var collapsibleItemSchema = import_zod3.z.object({
  label: import_zod3.z.string().min(1).max(LIMITS.V2_COLLAPSIBLE_LABEL_MAX),
  description: import_zod3.z.string().min(1).max(LIMITS.V2_COLLAPSIBLE_DESCRIPTION_MAX).optional(),
  /** Já vem aberto. Ausente = fechado. */
  expanded: import_zod3.z.boolean().optional(),
  /** O teto real é o total de 40 da mensagem. */
  components: import_zod3.z.array(collapsibleSubComponentSchema).min(1).max(LIMITS.V2_TOTAL_COMPONENTS_MAX)
});
var collapsibleSchema = import_zod3.z.object({
  type: import_zod3.z.literal(24),
  items: import_zod3.z.array(collapsibleItemSchema).min(1).max(LIMITS.V2_COLLAPSIBLE_ITEMS_MAX)
});
var containerSubComponentSchema = import_zod3.z.union([
  ...collapsibleSubComponentSchema.options,
  collapsibleSchema
]);
var containerSchema = import_zod3.z.object({
  type: import_zod3.z.literal(17),
  components: import_zod3.z.array(containerSubComponentSchema).min(1).max(LIMITS.V2_CONTAINER_CHILDREN_MAX),
  accent_color: import_zod3.z.number().int().min(0).max(LIMITS.EMBED_COLOR_MAX).optional(),
  spoiler: import_zod3.z.boolean().optional()
});
var componentV2Schema = import_zod3.z.union([
  containerSchema,
  ...containerSubComponentSchema.options
]);
function isComponentV2(component) {
  return component.type !== 1;
}
function componentsV2TotalChars(components) {
  let total = 0;
  visitComponentsV2(components, (node) => {
    if (node.type === 10 && typeof node.content === "string") total += node.content.length;
  });
  return total;
}
function clickableUrlsV2(components) {
  const urls = [];
  const fromText = (text) => {
    if (typeof text === "string") urls.push(...text.match(/https?:\/\/[^\s<>()\]]+/gi) ?? []);
  };
  visitComponentsV2(components, (node) => {
    if (node.type === 24 && Array.isArray(node.items)) {
      for (const item of node.items) {
        fromText(item?.label);
        fromText(item?.description);
      }
    }
    if (node.type === 10) fromText(node.content);
    if ((node.type === 2 || node.type === 26) && typeof node.url === "string") urls.push(node.url);
  });
  return urls;
}
function countComponentsV2(value) {
  if (Array.isArray(value)) return value.reduce((n, v) => n + countComponentsV2(v), 0);
  if (!value || typeof value !== "object") return 0;
  const self = typeof value.type === "number" ? 1 : 0;
  return self + Object.values(value).reduce((n, v) => n + countComponentsV2(v), 0);
}

// src/schema/message.ts
var import_zod5 = require("zod");

// src/snowflake.ts
var import_zod4 = require("zod");
var snowflakeSchema = import_zod4.z.string().regex(/^\d{17,20}$/, {
  message: "Must be a Discord snowflake id"
});

// src/schema/message.ts
var FORBIDDEN_USERNAME_SUBSTRINGS = ["clyde", "discord"];
var FORBIDDEN_USERNAME_EXACT = ["everyone", "here"];
var usernameSchema = import_zod5.z.string().min(1).max(LIMITS.USERNAME_MAX).superRefine((name, ctx) => {
  const lower = name.toLowerCase();
  if (FORBIDDEN_USERNAME_SUBSTRINGS.some((s) => lower.includes(s))) {
    ctx.addIssue({ code: "custom", message: 'Username cannot contain "clyde" or "discord"' });
  }
  if (FORBIDDEN_USERNAME_EXACT.includes(lower)) {
    ctx.addIssue({ code: "custom", message: 'Username cannot be "everyone" or "here"' });
  }
});
var allowedMentionsSchema = import_zod5.z.object({
  parse: import_zod5.z.array(import_zod5.z.enum(["users", "roles", "everyone"])).optional(),
  users: import_zod5.z.array(snowflakeSchema).max(100).optional(),
  roles: import_zod5.z.array(snowflakeSchema).max(100).optional()
}).superRefine((mentions, ctx) => {
  if (mentions.parse?.includes("users") && (mentions.users?.length ?? 0) > 0) {
    ctx.addIssue({
      code: "custom",
      path: ["parse"],
      message: "parse 'users' cannot be combined with an explicit users list"
    });
  }
  if (mentions.parse?.includes("roles") && (mentions.roles?.length ?? 0) > 0) {
    ctx.addIssue({
      code: "custom",
      path: ["parse"],
      message: "parse 'roles' cannot be combined with an explicit roles list"
    });
  }
});
var messageSchema = import_zod5.z.object({
  content: import_zod5.z.string().max(LIMITS.CONTENT_MAX).optional(),
  tts: import_zod5.z.boolean().optional(),
  /** Webhook mode only — sendMessageRequestSchema rejects these in bot mode. */
  username: usernameSchema.optional(),
  avatar_url: urlSchema.optional(),
  embeds: import_zod5.z.array(embedSchema).max(LIMITS.EMBEDS_MAX).optional(),
  /**
   * V1: action rows (máx. 5). V2: qualquer componente da raiz, com teto de
   * 40 no total da árvore (ver superRefine).
   * Qual dos dois vale é decidido pela flag — ver superRefine abaixo.
   */
  components: import_zod5.z.array(import_zod5.z.union([actionRowSchema, componentV2Schema])).max(LIMITS.V2_COMPONENTS_MAX).optional(),
  /**
   * Bitfield de flags da mensagem. Só `FLAG_COMPONENTS_V2` é significativo
   * aqui; a flag NÃO pode ser alterada por edit (trocar de modo exige
   * apagar e repostar).
   */
  flags: import_zod5.z.number().int().min(0).optional(),
  allowed_mentions: allowedMentionsSchema.optional()
}).superRefine((message, ctx) => {
  const isV2 = ((message.flags ?? 0) & LIMITS.FLAG_COMPONENTS_V2) !== 0;
  const components = message.components ?? [];
  if (isV2) {
    if (message.content) {
      ctx.addIssue({
        code: "custom",
        path: ["content"],
        message: "Components V2 messages cannot have content"
      });
    }
    if ((message.embeds?.length ?? 0) > 0) {
      ctx.addIssue({
        code: "custom",
        path: ["embeds"],
        message: "Components V2 messages cannot have embeds"
      });
    }
    if (components.length === 0) {
      ctx.addIssue({
        code: "custom",
        path: ["components"],
        message: "Components V2 messages need at least one component"
      });
    }
    const total = countComponentsV2(components);
    if (total > LIMITS.V2_TOTAL_COMPONENTS_MAX) {
      ctx.addIssue({
        code: "custom",
        path: ["components"],
        message: `Components V2 messages allow ${LIMITS.V2_TOTAL_COMPONENTS_MAX} components in total, nested ones included (${total})`
      });
    }
    const v2Chars = componentsV2TotalChars(components);
    if (v2Chars > LIMITS.V2_TOTAL_CHARS_MAX) {
      ctx.addIssue({
        code: "custom",
        path: ["components"],
        message: `Components exceed ${LIMITS.V2_TOTAL_CHARS_MAX} total characters (${v2Chars})`
      });
    }
    return;
  }
  components.forEach((component, index) => {
    if (component.type === 1 && component.components.some((c) => c.type === 25)) {
      ctx.addIssue({
        code: "custom",
        path: ["components", index],
        message: "Overflow menus require the components v2 message flag"
      });
    }
    if (isComponentV2(component)) {
      ctx.addIssue({
        code: "custom",
        path: ["components", index],
        message: "Components V2 require the components v2 message flag"
      });
    }
  });
  if (components.length > LIMITS.ACTION_ROWS_MAX) {
    ctx.addIssue({
      code: "custom",
      path: ["components"],
      message: `At most ${LIMITS.ACTION_ROWS_MAX} action rows`
    });
  }
  const hasBody = !!message.content || (message.embeds?.length ?? 0) > 0 || components.length > 0;
  if (!hasBody) {
    ctx.addIssue({
      code: "custom",
      message: "Message needs content, at least one embed or at least one component"
    });
  }
  const totalChars = (message.embeds ?? []).reduce(
    (sum, embed) => sum + embedTotalChars(embed),
    0
  );
  if (totalChars > LIMITS.EMBEDS_TOTAL_CHARS_MAX) {
    ctx.addIssue({
      code: "custom",
      path: ["embeds"],
      message: `Embeds exceed ${LIMITS.EMBEDS_TOTAL_CHARS_MAX} total characters (${totalChars})`
    });
  }
});

// src/wire.ts
var import_zod6 = require("zod");
var ERROR_CODES = [
  "INVALID_PAYLOAD",
  "CHANNEL_NOT_FOUND",
  "MISSING_PERMISSIONS",
  "MESSAGE_DELETED",
  "WEBHOOK_CREATE_FAILED",
  "DISCORD_API_ERROR"
];
var sendErrorSchema = import_zod6.z.object({
  code: import_zod6.z.enum(ERROR_CODES),
  message: import_zod6.z.string(),
  /** Serialized Zod issues when code === 'INVALID_PAYLOAD'. */
  issues: import_zod6.z.array(import_zod6.z.unknown()).optional()
});
var sendMessageRequestSchema = import_zod6.z.object({
  mode: import_zod6.z.enum(["bot", "webhook"]),
  channelId: snowflakeSchema,
  /** Present = edit this already-sent message instead of sending a new one. */
  messageId: snowflakeSchema.optional(),
  /** Required by the bot to edit messages originally sent through a webhook. */
  webhookId: snowflakeSchema.optional(),
  data: messageSchema
}).superRefine((request, ctx) => {
  if (request.mode === "bot") {
    if (request.data.username !== void 0) {
      ctx.addIssue({
        code: "custom",
        path: ["data", "username"],
        message: "username is only allowed in webhook mode"
      });
    }
    if (request.data.avatar_url !== void 0) {
      ctx.addIssue({
        code: "custom",
        path: ["data", "avatar_url"],
        message: "avatar_url is only allowed in webhook mode"
      });
    }
  }
  if (request.mode === "webhook" && request.messageId && !request.webhookId) {
    ctx.addIssue({
      code: "custom",
      path: ["webhookId"],
      message: "webhookId is required to edit a webhook message"
    });
  }
});
var sendMessageResponseSchema = import_zod6.z.discriminatedUnion("ok", [
  import_zod6.z.object({
    ok: import_zod6.z.literal(true),
    messageId: snowflakeSchema,
    channelId: snowflakeSchema,
    /** Returned on webhook-mode sends so the caller can persist it for future edits. */
    webhookId: snowflakeSchema.optional()
  }),
  import_zod6.z.object({
    ok: import_zod6.z.literal(false),
    error: sendErrorSchema
  })
]);

// src/schema/interactive-panels.ts
var import_zod8 = require("zod");

// src/schema/forms.ts
var import_zod7 = require("zod");
var FORM_LIMITS = {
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
  ANSWER_MAX: 4e3,
  /** Bloco de texto de instrução dentro da janela. */
  TEXT_BLOCK_MAX: 1e3,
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
  CONFIRMATION_MAX: 2e3,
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
  FORM_PER_DAY_MAX: 2e3,
  /** Teto total de respostas (opcional). */
  TOTAL_MAX: 1e5,
  /** Cargos que revisam as respostas (0.17.0). */
  REVIEWER_ROLES_MAX: 10,
  /** Ações automáticas por momento (ao enviar, aprovar, recusar). */
  AUTO_ACTIONS_MAX: 5,
  /** Tags aplicadas ao post no fórum de destino. */
  FORUM_TAGS_MAX: 5,
  /** Motivo escrito por quem revisa (modal, parágrafo). */
  REASON_MAX: 1e3
};
var formIdSchema = import_zod7.z.string().min(1).max(32).regex(/^[A-Za-z0-9_-]+$/);
var label = import_zod7.z.string().min(1).max(FORM_LIMITS.LABEL_MAX);
var description = import_zod7.z.string().max(FORM_LIMITS.DESCRIPTION_MAX).optional();
var placeholder = import_zod7.z.string().max(FORM_LIMITS.PLACEHOLDER_MAX).optional();
var formOptionSchema = import_zod7.z.object({
  value: import_zod7.z.string().min(1).max(FORM_LIMITS.OPTION_TEXT_MAX),
  label: import_zod7.z.string().min(1).max(FORM_LIMITS.OPTION_TEXT_MAX),
  description: import_zod7.z.string().max(FORM_LIMITS.OPTION_TEXT_MAX).optional()
});
var base = { id: formIdSchema, label, description };
var pickCount = import_zod7.z.number().int().min(0).max(FORM_LIMITS.PICK_MAX);
var formTextFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("text"),
  style: import_zod7.z.enum(["short", "paragraph"]).default("short"),
  required: import_zod7.z.boolean().default(true),
  minLength: import_zod7.z.number().int().min(0).max(FORM_LIMITS.ANSWER_MAX).optional(),
  /** Ausente = o máximo do Discord (4000). */
  maxLength: import_zod7.z.number().int().min(1).max(FORM_LIMITS.ANSWER_MAX).optional(),
  placeholder
});
var formSelectFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("select"),
  options: import_zod7.z.array(formOptionSchema).min(1).max(FORM_LIMITS.SELECT_OPTIONS_MAX),
  required: import_zod7.z.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder
});
var pickerField = (type) => import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal(type),
  required: import_zod7.z.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder
});
var formUserFieldSchema = pickerField("user");
var formRoleFieldSchema = pickerField("role");
var formMentionableFieldSchema = pickerField("mentionable");
var formChannelFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("channel"),
  required: import_zod7.z.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder,
  /** Tipos de canal do Discord aceitos (ausente = todos). */
  channelTypes: import_zod7.z.array(import_zod7.z.number().int().min(0).max(20)).max(10).optional()
});
var formFileFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("file"),
  required: import_zod7.z.boolean().default(true),
  minFiles: import_zod7.z.number().int().min(0).max(FORM_LIMITS.FILES_MAX).optional(),
  maxFiles: import_zod7.z.number().int().min(1).max(FORM_LIMITS.FILES_MAX).optional(),
  fileTypes: import_zod7.z.array(import_zod7.z.union([import_zod7.z.enum(["image", "video", "audio"]), import_zod7.z.string().regex(/^\.[A-Za-z0-9]{1,10}$/)])).max(FORM_LIMITS.FILE_TYPES_MAX).optional()
});
var formRadioFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("radio"),
  options: import_zod7.z.array(formOptionSchema).min(FORM_LIMITS.RADIO_OPTIONS_MIN).max(FORM_LIMITS.RADIO_OPTIONS_MAX),
  required: import_zod7.z.boolean().default(true)
});
var formCheckboxesFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("checkboxes"),
  options: import_zod7.z.array(formOptionSchema).min(1).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX),
  required: import_zod7.z.boolean().default(true),
  minValues: import_zod7.z.number().int().min(0).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX).optional(),
  maxValues: import_zod7.z.number().int().min(1).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX).optional()
});
var formCheckboxFieldSchema = import_zod7.z.object({
  ...base,
  type: import_zod7.z.literal("checkbox")
});
var formTextBlockSchema = import_zod7.z.object({
  id: formIdSchema,
  type: import_zod7.z.literal("text_block"),
  content: import_zod7.z.string().min(1).max(FORM_LIMITS.TEXT_BLOCK_MAX)
});
var formFieldSchema = import_zod7.z.discriminatedUnion("type", [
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
  formTextBlockSchema
]).superRefine((f, ctx) => {
  const issue = (message, path) => {
    ctx.addIssue({ code: "custom", message, path: [path] });
  };
  if ("options" in f && new Set(f.options.map((o) => o.value)).size !== f.options.length) {
    issue("duas op\xE7\xF5es com o mesmo valor", "options");
  }
  if (f.type === "text" && f.minLength !== void 0 && f.maxLength !== void 0 && f.minLength > f.maxLength) {
    issue("m\xEDnimo maior que o m\xE1ximo", "minLength");
  }
  if ("minValues" in f || "maxValues" in f) {
    const min = f.minValues;
    const max = f.maxValues;
    if (min !== void 0 && max !== void 0 && min > max) issue("m\xEDnimo maior que o m\xE1ximo", "minValues");
    const count = "options" in f ? f.options.length : void 0;
    if (count !== void 0 && max !== void 0 && max > count) issue("m\xE1ximo maior que o n\xFAmero de op\xE7\xF5es", "maxValues");
    if (count !== void 0 && min !== void 0 && min > count) issue("m\xEDnimo maior que o n\xFAmero de op\xE7\xF5es", "minValues");
  }
  if (f.type === "file" && f.minFiles !== void 0 && f.maxFiles !== void 0 && f.minFiles > f.maxFiles) {
    issue("m\xEDnimo maior que o m\xE1ximo", "minFiles");
  }
});
var FORM_INPUT_TYPES = [
  "text",
  "select",
  "user",
  "role",
  "mentionable",
  "channel",
  "file",
  "radio",
  "checkboxes",
  "checkbox"
];
var formDestinationSchema = import_zod7.z.discriminatedUnion("type", [
  import_zod7.z.object({ type: import_zod7.z.literal("channel"), channelId: snowflakeSchema }),
  import_zod7.z.object({
    type: import_zod7.z.literal("forum"),
    channelId: snowflakeSchema,
    tagIds: import_zod7.z.array(snowflakeSchema).max(FORM_LIMITS.FORUM_TAGS_MAX).optional(),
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
    rejectedTagId: snowflakeSchema.optional()
  })
]);
var FORM_DECISION_TAG_KEYS = ["pendingTagId", "approvedTagId", "rejectedTagId"];
var formAutoActionSchema = import_zod7.z.discriminatedUnion("type", [
  import_zod7.z.object({ type: import_zod7.z.literal("add_role"), roleId: snowflakeSchema }),
  import_zod7.z.object({ type: import_zod7.z.literal("remove_role"), roleId: snowflakeSchema }),
  import_zod7.z.object({ type: import_zod7.z.literal("open_ticket"), categoryId: import_zod7.z.string().min(1).max(64) })
]);
var autoActions = import_zod7.z.array(formAutoActionSchema).max(FORM_LIMITS.AUTO_ACTIONS_MAX);
var formReviewSchema = import_zod7.z.object({
  /** Quem pode decidir (basta um destes cargos). Vazio: só quem tem Gerenciar servidor. */
  reviewerRoleIds: import_zod7.z.array(snowflakeSchema).max(FORM_LIMITS.REVIEWER_ROLES_MAX),
  /** Avisa o membro por DM da decisão (DM fechada: segue sem avisar). */
  notifyMember: import_zod7.z.boolean().default(true)
});
var formLimitsSchema = import_zod7.z.object({
  /** Envios por pessoa por dia (ausente = 5). Fixo: 1 envio a cada 60 s por pessoa. */
  perUserPerDay: import_zod7.z.number().int().min(1).max(FORM_LIMITS.PER_DAY_MAX).optional(),
  /** Envios do formulário inteiro por minuto (ausente = 10). */
  perFormPerMinute: import_zod7.z.number().int().min(1).max(FORM_LIMITS.FORM_PER_MINUTE_MAX).optional(),
  /** Envios do formulário inteiro por dia, UTC (ausente = 200). */
  perFormPerDay: import_zod7.z.number().int().min(1).max(FORM_LIMITS.FORM_PER_DAY_MAX).optional()
});
var formAvailabilitySchema = import_zod7.z.object({
  /** Cada pessoa responde uma vez só (conta no Redis com prazo longo). */
  onePerUser: import_zod7.z.boolean().optional(),
  /** Aberto a partir de / até (ISO 8601). */
  opensAt: import_zod7.z.string().datetime({ offset: true }).optional(),
  closesAt: import_zod7.z.string().datetime({ offset: true }).optional(),
  /** Fecha sozinho ao chegar a N respostas. */
  maxResponses: import_zod7.z.number().int().min(1).max(FORM_LIMITS.TOTAL_MAX).optional()
}).refine((a) => !a.opensAt || !a.closesAt || Date.parse(a.opensAt) < Date.parse(a.closesAt), {
  message: "fecha antes de abrir",
  path: ["closesAt"]
});
var formSchema = import_zod7.z.object({
  id: formIdSchema,
  /** Nome interno, só no painel. */
  name: import_zod7.z.string().min(1).max(FORM_LIMITS.NAME_MAX),
  /** Título da janela no Discord. */
  title: import_zod7.z.string().min(1).max(FORM_LIMITS.TITLE_MAX),
  enabled: import_zod7.z.boolean().default(true),
  fields: import_zod7.z.array(formFieldSchema).min(1).max(FORM_LIMITS.FIELDS_MAX),
  destination: formDestinationSchema,
  /** Cargos marcados no destino (no máximo 1 vez a cada 5 min por formulário). */
  mentionRoleIds: import_zod7.z.array(snowflakeSchema).max(FORM_LIMITS.MENTION_ROLES_MAX).optional(),
  /** Resposta só para quem enviou. Ausente = texto padrão do bot. */
  confirmation: import_zod7.z.string().max(FORM_LIMITS.CONFIRMATION_MAX).optional(),
  limits: formLimitsSchema.optional(),
  availability: formAvailabilitySchema.optional(),
  /** Quem pode responder: precisa de pelo menos um destes cargos (ausente = todos). */
  access: import_zod7.z.object({ requiredRoleIds: import_zod7.z.array(snowflakeSchema).min(1).max(FORM_LIMITS.REQUIRED_ROLES_MAX) }).optional(),
  /** Revisão pela equipe (0.17.0). Ausente = as respostas só chegam. */
  review: formReviewSchema.optional(),
  /** Ações ao chegar uma resposta. */
  onSubmit: autoActions.optional(),
  /** Ações ao aprovar e ao recusar (exigem `review`). */
  onApprove: autoActions.optional(),
  onReject: autoActions.optional()
}).superRefine((f, ctx) => {
  const issue = (message, path) => {
    ctx.addIssue({ code: "custom", message, path: [path] });
  };
  if (!f.review) {
    if (f.onApprove?.length) issue("a\xE7\xE3o ao aprovar sem revis\xE3o", "onApprove");
    if (f.onReject?.length) issue("a\xE7\xE3o ao recusar sem revis\xE3o", "onReject");
  }
  if (f.destination.type === "forum") {
    const d = f.destination;
    const tagIssue = (message, key) => {
      ctx.addIssue({ code: "custom", message, path: ["destination", key] });
    };
    const fixed = new Set(d.tagIds ?? []);
    const seen = /* @__PURE__ */ new Set();
    let decisionTags = 0;
    for (const key of FORM_DECISION_TAG_KEYS) {
      const id = d[key];
      if (!id) continue;
      decisionTags++;
      if (!f.review) tagIssue("tag de decis\xE3o sem revis\xE3o", key);
      else if (seen.has(id)) tagIssue("a mesma tag em duas decis\xF5es", key);
      else if (fixed.has(id)) tagIssue("tag de decis\xE3o que tamb\xE9m \xE9 do envio", key);
      seen.add(id);
    }
    if (decisionTags > 0 && fixed.size + 1 > FORM_LIMITS.FORUM_TAGS_MAX) {
      tagIssue("tags do envio mais a de decis\xE3o passam de 5", "tagIds");
    }
  }
  const lists = [
    ["onSubmit", f.onSubmit],
    ["onApprove", f.onApprove],
    ["onReject", f.onReject]
  ];
  for (const [key, list] of lists) {
    if (!list) continue;
    if (list.filter((a) => a.type === "open_ticket").length > 1) issue("mais de um ticket", key);
    const added = new Set(list.flatMap((a) => a.type === "add_role" ? [a.roleId] : []));
    if (list.some((a) => a.type === "remove_role" && added.has(a.roleId))) {
      issue("d\xE1 e tira o mesmo cargo", key);
    }
  }
  const submitTicket = f.onSubmit?.some((a) => a.type === "open_ticket");
  const decisionTicket = [...f.onApprove ?? [], ...f.onReject ?? []].some((a) => a.type === "open_ticket");
  if (submitTicket && decisionTicket) issue("ticket ao enviar e na decis\xE3o", "onSubmit");
  if (new Set(f.fields.map((x) => x.id)).size !== f.fields.length) {
    ctx.addIssue({ code: "custom", message: "dois campos com o mesmo id", path: ["fields"] });
  }
  if (!f.fields.some((x) => x.type !== "text_block")) {
    ctx.addIssue({ code: "custom", message: "o formul\xE1rio precisa de pelo menos uma pergunta", path: ["fields"] });
  }
});
var formsConfigSchema = import_zod7.z.object({
  version: import_zod7.z.literal(1).default(1),
  items: import_zod7.z.array(formSchema).max(FORM_LIMITS.FORMS_MAX).default([])
}).refine((c) => new Set(c.items.map((f) => f.id)).size === c.items.length, {
  message: "dois formul\xE1rios com o mesmo id",
  path: ["items"]
});

// src/schema/interactive-panels.ts
var tagLossDmSchema = import_zod8.z.discriminatedUnion("kind", [
  import_zod8.z.object({ kind: import_zod8.z.literal("text"), text: import_zod8.z.string().min(1).max(2e3) }),
  import_zod8.z.object({ kind: import_zod8.z.literal("saved_message"), savedMessageId: import_zod8.z.string().min(1) })
]);
var panelGateSchema = import_zod8.z.object({
  allowedRoleIds: import_zod8.z.array(snowflakeSchema).default([]),
  requireServerTag: import_zod8.z.boolean().optional(),
  /** DM opcional quando a pessoa tira a tag e perde o cargo da recompensa.
   *  Frequência travada pelo bot (não configurável por servidor). */
  tagLossDm: tagLossDmSchema.optional(),
  denyMessage: import_zod8.z.string().max(2e3).optional()
}).refine((g) => g.allowedRoleIds.length > 0 || g.requireServerTag === true, {
  message: "gate precisa de cargos permitidos ou da tag do servidor",
  path: ["allowedRoleIds"]
});
var replyTextActionSchema = import_zod8.z.object({
  kind: import_zod8.z.literal("reply_text"),
  text: import_zod8.z.string().min(1).max(2e3),
  ephemeral: import_zod8.z.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: import_zod8.z.boolean().optional()
});
var ROLE_ACTION_REMOVE_MAX = 5;
var roleActionSchema = import_zod8.z.object({
  kind: import_zod8.z.literal("role"),
  roleId: snowflakeSchema,
  mode: import_zod8.z.enum(["toggle", "add", "remove"]).default("toggle"),
  /**
   * Só um por vez: ao dar este cargo, o bot tira os outros cargos das ações
   * `exclusive` do mesmo painel (ou da mesma resposta). Ex.: cores do nome.
   */
  exclusive: import_zod8.z.boolean().optional(),
  /** Resposta ao dar o cargo; `{cargo}` vira o nome do cargo. Ausente = padrão do bot. */
  messageOnAdd: import_zod8.z.string().max(2e3).optional(),
  /** Resposta ao tirar o cargo; `{cargo}` vira o nome do cargo. */
  messageOnRemove: import_zod8.z.string().max(2e3).optional(),
  /**
   * Troca (0.15.0): cargos que o bot tira quando DÁ `roleId` (ex.: tira "não
   * verificado" ao dar "membro"). O bot dá primeiro e tira depois. `add` tira
   * mesmo se a pessoa já tinha o cargo; `toggle` tira só ao dar e não devolve
   * ao tirar; em `remove` não se aplica. Ausente = não tira nada.
   */
  removeRoleIds: import_zod8.z.array(snowflakeSchema).max(ROLE_ACTION_REMOVE_MAX).optional()
}).refine((a) => !a.removeRoleIds?.includes(a.roleId), {
  message: "o cargo dado n\xE3o pode estar entre os cargos a tirar",
  path: ["removeRoleIds"]
});
var savedMsgActionSchema = import_zod8.z.object({
  kind: import_zod8.z.literal("saved_msg"),
  customResponseId: import_zod8.z.string().min(1),
  ephemeral: import_zod8.z.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: import_zod8.z.boolean().optional()
});
var savedMessageActionSchema = import_zod8.z.object({
  kind: import_zod8.z.literal("saved_message"),
  savedMessageId: import_zod8.z.string().min(1),
  ephemeral: import_zod8.z.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: import_zod8.z.boolean().optional()
});
var ticketOpenActionSchema = import_zod8.z.object({
  kind: import_zod8.z.literal("ticket_open"),
  categoryId: import_zod8.z.string().min(1).max(40)
});
var formActionSchema = import_zod8.z.object({
  kind: import_zod8.z.literal("form"),
  formId: formIdSchema
});
var panelActionSchema = import_zod8.z.discriminatedUnion("kind", [
  replyTextActionSchema,
  roleActionSchema,
  savedMsgActionSchema,
  savedMessageActionSchema,
  ticketOpenActionSchema,
  formActionSchema
]);
var BUTTON_STYLES = ["primary", "secondary", "success", "danger"];
var panelButtonSchema = import_zod8.z.object({
  id: import_zod8.z.string().min(1),
  type: import_zod8.z.literal("button"),
  label: import_zod8.z.string().min(1).max(80),
  emoji: emojiSchema.optional(),
  style: import_zod8.z.enum(BUTTON_STYLES).default("secondary"),
  gate: panelGateSchema.optional(),
  action: panelActionSchema
});
var panelSelectOptionSchema = import_zod8.z.object({
  id: import_zod8.z.string().min(1),
  label: import_zod8.z.string().min(1).max(100),
  description: import_zod8.z.string().max(100).optional(),
  emoji: emojiSchema.optional(),
  gate: panelGateSchema.optional(),
  action: panelActionSchema
});
var panelSelectSchema = import_zod8.z.object({
  id: import_zod8.z.string().min(1),
  type: import_zod8.z.literal("select"),
  placeholder: import_zod8.z.string().max(150).optional(),
  /**
   * Volta o menu ao placeholder depois de cada escolha. Sem isso o Discord
   * continua mostrando a opção escolhida e escolher a mesma de novo não manda
   * nada (num menu de cargo liga/desliga, não dá para tirar o cargo).
   * Ausente = true: o bot limpa por padrão; `false` mantém a escolha visível.
   */
  clearAfterUse: import_zod8.z.boolean().optional(),
  options: import_zod8.z.array(panelSelectOptionSchema).min(1).max(25)
});
var panelComponentSchema = import_zod8.z.discriminatedUnion("type", [
  panelButtonSchema,
  panelSelectSchema
]);
function countPanelAutomationRows(components) {
  let rows = 0;
  let buttons = 0;
  for (const c of components) {
    if (c.type === "select") {
      rows += Math.ceil(buttons / 5) + 1;
      buttons = 0;
    } else buttons++;
  }
  return rows + Math.ceil(buttons / 5);
}
function countPanelAutomationComponents(components) {
  return countPanelAutomationRows(components) + components.length;
}
var ACTION_SLOT_URL = "https://delfus.app/acao/";
function actionSlotId(node) {
  const n = node;
  const isLink = n?.type === 2 && n.style === 5 || n?.type === 26 && n.style === 3;
  if (!isLink || typeof n.url !== "string" || !n.url.startsWith(ACTION_SLOT_URL)) return null;
  return n.url.slice(ACTION_SLOT_URL.length) || null;
}
function actionSlotIds(tree) {
  const ids = /* @__PURE__ */ new Set();
  visitComponentsV2(tree, (node) => {
    const id = actionSlotId(node);
    if (id) ids.add(id);
  });
  return ids;
}
var interactivePanelSchema = import_zod8.z.object({
  id: import_zod8.z.string().min(1),
  name: import_zod8.z.string().min(1).max(100),
  enabled: import_zod8.z.boolean().default(true),
  /** Ausente = painel que só aparece dentro de outra resposta (ação
   *  `saved_message` apontando para o id dele); nunca foi publicado. */
  channelId: snowflakeSchema.optional(),
  messageId: snowflakeSchema.optional(),
  content: import_zod8.z.string().max(2e3).optional(),
  /** Legado (até 0.9): um embed só. Painéis novos gravam `embeds`; o bot
   *  posta `embeds ?? [embed]`. */
  embed: embedSchema.optional(),
  embeds: import_zod8.z.array(embedSchema).min(1).max(LIMITS.EMBEDS_MAX).optional(),
  /** Corpo em Components V2 (flag 1<<15 derivada pelo bot no deploy — a
   *  flag NÃO é persistida). Exclusivo com `embed`/`content`: o Discord não
   *  aceita content/embeds numa mensagem com a flag V2. */
  componentsV2: import_zod8.z.array(componentV2Schema).min(1).max(LIMITS.V2_COMPONENTS_MAX).optional(),
  components: import_zod8.z.array(panelComponentSchema).min(1).max(40)
}).superRefine((panel, ctx) => {
  if (panel.embeds) {
    if (panel.embed) {
      ctx.addIssue({
        code: "custom",
        path: ["embed"],
        message: "use embeds ou embed, n\xE3o os dois"
      });
    }
    const total2 = panel.embeds.reduce((sum, e) => sum + embedTotalChars(e), 0);
    if (total2 > LIMITS.EMBEDS_TOTAL_CHARS_MAX) {
      ctx.addIssue({
        code: "custom",
        path: ["embeds"],
        message: `os embeds passam do teto de ${LIMITS.EMBEDS_TOTAL_CHARS_MAX} caracteres somados`
      });
    }
  }
  if (!panel.componentsV2) return;
  if (panel.embed || panel.embeds) {
    ctx.addIssue({
      code: "custom",
      path: ["componentsV2"],
      message: "embed e componentsV2 s\xE3o mutuamente exclusivos"
    });
  }
  if (panel.content) {
    ctx.addIssue({
      code: "custom",
      path: ["content"],
      message: "content n\xE3o \xE9 permitido com componentsV2 (flag V2 do Discord)"
    });
  }
  const placed = actionSlotIds(panel.componentsV2);
  const total = countComponentsV2(panel.componentsV2) + countPanelAutomationComponents(panel.components.filter((c) => !placed.has(c.id)));
  if (total > LIMITS.V2_TOTAL_COMPONENTS_MAX) {
    ctx.addIssue({
      code: "custom",
      path: ["componentsV2"],
      message: `blocos + bot\xF5es/menus somam ${total} componentes; o Discord aceita ${LIMITS.V2_TOTAL_COMPONENTS_MAX}`
    });
  }
  const selects = new Set(panel.components.filter((c) => c.type === "select").map((c) => c.id));
  const isSelect = (n) => selects.has(actionSlotId(n) ?? "");
  visitComponentsV2(panel.componentsV2, (node, path) => {
    const kids = node.type === 1 ? node.components : [];
    const sharesRow = kids.some((c) => c.type === 25) && kids.some(isSelect);
    if (sharesRow || node.type === 26 && isSelect(node)) {
      ctx.addIssue({
        code: "custom",
        path: ["componentsV2", ...path],
        message: 'menu de sele\xE7\xE3o n\xE3o cabe no "\u22EF" nem na mesma linha que ele'
      });
    }
  });
  if (componentsV2TotalChars(panel.componentsV2) > LIMITS.V2_TOTAL_CHARS_MAX) {
    ctx.addIssue({
      code: "custom",
      path: ["componentsV2"],
      message: `componentsV2 passa do teto de ${LIMITS.V2_TOTAL_CHARS_MAX} caracteres da mensagem V2`
    });
  }
});
var interactivePanelsConfigSchema = import_zod8.z.object({
  enabled: import_zod8.z.boolean().default(false),
  panels: import_zod8.z.array(interactivePanelSchema).default([])
});

// src/schema/event-drops.ts
var import_zod9 = require("zod");
var MECHANICS = ["botao_sorteio", "escolha", "escolha_fixa", "digitar", "quiz"];
var OUTCOMES = ["candy", "trick", "empty"];
var RARITIES = ["comum", "incomum", "raro"];
var snowflake = import_zod9.z.string().regex(/^\d{17,20}$/);
var dropOptionSchema = import_zod9.z.object({
  key: import_zod9.z.string().min(1).max(50),
  // vira sufixo de customId: só [a-z0-9-]
  label: import_zod9.z.string().min(1).max(80),
  emoji: import_zod9.z.string().optional(),
  outcome: import_zod9.z.enum(OUTCOMES).optional()
  // escolha_fixa: obrigatório; escolha: ignorado
});
var dropSchema = import_zod9.z.object({
  key: import_zod9.z.string().regex(/^[a-z0-9-]+$/).max(50),
  mechanic: import_zod9.z.enum(MECHANICS),
  rarity: import_zod9.z.enum(RARITIES).default("comum"),
  embed: import_zod9.z.object({
    title: import_zod9.z.string().max(256),
    description: import_zod9.z.string().max(2e3),
    image: import_zod9.z.string().url().optional(),
    color: import_zod9.z.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    footer: import_zod9.z.string().max(200).optional()
  }),
  duration_seconds: import_zod9.z.number().int().min(15).max(3600).default(120),
  slots: import_zod9.z.number().int().min(1).max(100).default(5),
  // vencedores (candy) até fechar
  trick_chance: import_zod9.z.number().min(0).max(1).optional(),
  // override do evento
  empty_chance: import_zod9.z.number().min(0).max(1).default(0),
  points: import_zod9.z.object({ first: import_zod9.z.number().int(), repeat: import_zod9.z.number().int() }).partial().optional(),
  in_activity: import_zod9.z.boolean().default(true),
  // false = só horário fixo ou manual
  max_per_day: import_zod9.z.number().int().min(1).optional(),
  // abóbora gigante 1/dia
  button_label: import_zod9.z.string().max(80).optional(),
  // botao_sorteio
  options: import_zod9.z.array(dropOptionSchema).min(2).max(25).optional(),
  // escolha | escolha_fixa | quiz
  distribution: import_zod9.z.object({
    candy: import_zod9.z.number().int().min(0),
    trick: import_zod9.z.number().int().min(0),
    empty: import_zod9.z.number().int().min(0)
  }).optional(),
  // escolha: sorteado no spawn; soma == options.length
  answers: import_zod9.z.array(import_zod9.z.string().min(1)).min(1).optional(),
  // digitar | quiz (texto aceito, case/acento-insensível)
  messages: import_zod9.z.object({
    candy: import_zod9.z.string().max(1e3).optional(),
    trick: import_zod9.z.string().max(1e3).optional(),
    empty: import_zod9.z.string().max(1e3).optional(),
    late: import_zod9.z.string().max(1e3).optional()
  }).prefault({})
}).superRefine((d, ctx) => {
  if ((d.mechanic === "escolha" || d.mechanic === "escolha_fixa" || d.mechanic === "quiz") && !d.options)
    ctx.addIssue({ code: "custom", path: ["options"], message: `${d.key}: options obrigat\xF3rio` });
  if (d.mechanic === "escolha_fixa" && d.options?.some((o) => !o.outcome))
    ctx.addIssue({
      code: "custom",
      path: ["options"],
      message: `${d.key}: outcome por op\xE7\xE3o obrigat\xF3rio`
    });
  if (d.mechanic === "escolha" && (!d.distribution || d.distribution.candy + d.distribution.trick + d.distribution.empty !== d.options?.length))
    ctx.addIssue({
      code: "custom",
      path: ["distribution"],
      message: `${d.key}: distribution deve somar options.length`
    });
  if ((d.mechanic === "digitar" || d.mechanic === "quiz") && !d.answers)
    ctx.addIssue({ code: "custom", path: ["answers"], message: `${d.key}: answers obrigat\xF3rio` });
});
var eventDropsConfigSchema = import_zod9.z.object({
  version: import_zod9.z.literal(1),
  timezone: import_zod9.z.string().default("America/Cuiaba"),
  role_id: snowflake,
  /** Canal da staff para avisos (ex.: falha de hierarquia). Ausente = só log. */
  staff_channel_id: snowflake.optional(),
  event_role_duration: import_zod9.z.enum(["forever", "event_end"]).default("forever"),
  points: import_zod9.z.object({ first: import_zod9.z.number().int().default(10), repeat: import_zod9.z.number().int().default(1) }).prefault({}),
  trick_chance: import_zod9.z.number().min(0).max(1).default(0.3),
  trick: import_zod9.z.object({ role_id: snowflake, duration_minutes: import_zod9.z.number().int().min(1) }).optional(),
  // Halloween não preenche
  anti_abuse: import_zod9.z.object({
    min_member_age_days: import_zod9.z.number().min(0).default(3),
    excluded_role_ids: import_zod9.z.array(snowflake).default([]),
    max_candies_per_user_per_day: import_zod9.z.number().int().min(1).nullable().default(null)
  }).prefault({}),
  activity: import_zod9.z.object({
    enabled: import_zod9.z.boolean().default(true),
    channel_ids: import_zod9.z.array(snowflake).min(1),
    window_seconds: import_zod9.z.number().int().default(300),
    threshold: import_zod9.z.number().int().default(15),
    chance: import_zod9.z.number().min(0).max(1).default(0.08),
    channel_cooldown_minutes: import_zod9.z.number().int().default(20),
    global_cooldown_minutes: import_zod9.z.number().int().default(0),
    min_message_length: import_zod9.z.number().int().default(3),
    per_user_seconds: import_zod9.z.number().int().default(20),
    rarity_weights: import_zod9.z.object({
      comum: import_zod9.z.number().default(60),
      incomum: import_zod9.z.number().default(30),
      raro: import_zod9.z.number().default(10)
    }).prefault({})
  }).optional(),
  schedule: import_zod9.z.array(
    import_zod9.z.object({
      at: import_zod9.z.string().datetime({ offset: true }),
      drop_key: import_zod9.z.string(),
      channel_id: snowflake
    })
  ).default([]),
  drops: import_zod9.z.array(dropSchema).min(1),
  thread: import_zod9.z.object({
    forum_ids: import_zod9.z.array(snowflake).min(1),
    allowed_tag_ids: import_zod9.z.array(snowflake).optional(),
    allow_preexisting: import_zod9.z.boolean().default(false),
    min_replies: import_zod9.z.number().int().default(5),
    min_distinct_users: import_zod9.z.number().int().default(3),
    min_chars: import_zod9.z.number().int().default(3),
    reaction_emoji: import_zod9.z.string().default("\u{1F383}"),
    max_rewards_per_user: import_zod9.z.number().int().min(1).default(1),
    reply_message: import_zod9.z.string().max(1e3).optional(),
    points: import_zod9.z.object({ first: import_zod9.z.number().int(), repeat: import_zod9.z.number().int() }).partial().optional()
  }).optional()
}).superRefine((c, ctx) => {
  const keys = new Set(c.drops.map((d) => d.key));
  if (keys.size !== c.drops.length) {
    const seen = /* @__PURE__ */ new Set();
    const i = c.drops.findIndex((d) => seen.size === seen.add(d.key).size);
    ctx.addIssue({ code: "custom", path: ["drops", i, "key"], message: "drop.key duplicado" });
  }
  c.schedule.forEach((s, i) => {
    if (!keys.has(s.drop_key))
      ctx.addIssue({
        code: "custom",
        path: ["schedule", i, "drop_key"],
        message: `schedule: drop_key ${s.drop_key} inexistente`
      });
  });
});

// src/plan-features.ts
var PLAN_FEATURES = {
  customBotProfile: {
    type: "flag",
    default: false,
    label: "Avatar e banner do bot",
    description: "Trocar a foto e o banner do bot no servidor. Apelido e bio continuam livres."
  },
  voiceGenerators: { type: "limit", default: 1, label: "Geradores de voz din\xE2mica" },
  forms: { type: "limit", default: 5, label: "Formul\xE1rios" },
  autoReplies: { type: "limit", default: 15, label: "Respostas autom\xE1ticas" },
  channelAutomations: { type: "limit", default: 5, label: "Automa\xE7\xF5es de canal" },
  vipTiers: { type: "limit", default: 3, label: "Planos de VIP" },
  summaryPerUserDaily: { type: "limit", default: 4, label: "/resumo por pessoa por dia" },
  summaryPerGuildDaily: { type: "limit", default: 10, label: "/resumo no servidor por dia" },
  summarySchedules: { type: "limit", default: 0, label: "Canais com resumo autom\xE1tico" },
  transcriptionMinutesDaily: { type: "limit", default: 5, label: "Minutos de transcri\xE7\xE3o por dia" },
  backupsPerDay: {
    type: "limit",
    default: 1,
    label: "Backups autom\xE1ticos por dia",
    description: "2 libera a cada 12 horas, 3 a cada 8 e 6 a cada 4."
  },
  autoBackupsKept: { type: "limit", default: 10, label: "Backups autom\xE1ticos guardados" },
  serverNetworks: {
    type: "limit",
    default: 1,
    label: "Redes de servidores",
    description: "Conta por dono: basta um servidor dele ter o plano."
  },
  aiWithoutCredits: {
    type: "flag",
    default: false,
    label: "IA sem gastar cr\xE9ditos do /vote"
  }
};
var PREMIUM_SEED = {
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
  aiWithoutCredits: true
};
var isPlanFeatureKey = (k) => Object.prototype.hasOwnProperty.call(PLAN_FEATURES, k);
function valido(key, v) {
  if (PLAN_FEATURES[key].type === "flag") return typeof v === "boolean";
  return v === null || typeof v === "number" && Number.isInteger(v) && v >= 0;
}
function resolvePlanFeatures(input) {
  const now = input.now ?? /* @__PURE__ */ new Date();
  const r = {};
  for (const [k, d] of Object.entries(PLAN_FEATURES)) r[k] = d.default;
  for (const camada of [input.free, input.plan]) {
    for (const [k, v] of Object.entries(camada ?? {})) if (isPlanFeatureKey(k) && valido(k, v)) r[k] = v;
  }
  for (const o of input.overrides ?? []) {
    if (o.expiresAt && new Date(o.expiresAt) <= now) continue;
    if (isPlanFeatureKey(o.feature) && valido(o.feature, o.value)) r[o.feature] = o.value;
  }
  return r;
}
var canAddMore = (limit, count) => limit === null || count < limit;
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ACTION_SLOT_URL,
  ERROR_CODES,
  FORM_DECISION_TAG_KEYS,
  FORM_INPUT_TYPES,
  FORM_LIMITS,
  LIMITS,
  MECHANICS,
  OUTCOMES,
  PLACEHOLDERS,
  PLACEHOLDER_PATTERN,
  PLAN_FEATURES,
  PREMIUM_SEED,
  RARITIES,
  ROLE_ACTION_REMOVE_MAX,
  actionButtonSchema,
  actionRowSchema,
  actionRowV2Schema,
  actionSlotId,
  actionSlotIds,
  allowedMentionsSchema,
  canAddMore,
  clickableUrlsV2,
  collapsibleItemSchema,
  collapsibleSchema,
  collapsibleSubComponentSchema,
  componentSchema,
  componentV2Schema,
  componentsV2TotalChars,
  containerSchema,
  containerSubComponentSchema,
  containsPlaceholder,
  countComponentsV2,
  countPanelAutomationComponents,
  countPanelAutomationRows,
  discordTimestamp,
  dropOptionSchema,
  dropSchema,
  embedFieldSchema,
  embedSchema,
  embedTotalChars,
  emojiSchema,
  eventDropsConfigSchema,
  formActionSchema,
  formAutoActionSchema,
  formAvailabilitySchema,
  formChannelFieldSchema,
  formCheckboxFieldSchema,
  formCheckboxesFieldSchema,
  formDestinationSchema,
  formFieldSchema,
  formFileFieldSchema,
  formIdSchema,
  formLimitsSchema,
  formMentionableFieldSchema,
  formOptionSchema,
  formRadioFieldSchema,
  formReviewSchema,
  formRoleFieldSchema,
  formSchema,
  formSelectFieldSchema,
  formTextBlockSchema,
  formTextFieldSchema,
  formUserFieldSchema,
  formsConfigSchema,
  interactivePanelSchema,
  interactivePanelsConfigSchema,
  isComponentV2,
  isPlanFeatureKey,
  linkButtonSchema,
  mediaGallerySchema,
  mediaItemSchema,
  menuActionItemSchema,
  messageSchema,
  overflowMenuSchema,
  panelActionSchema,
  panelButtonSchema,
  panelComponentSchema,
  panelGateSchema,
  panelSelectOptionSchema,
  panelSelectSchema,
  resolvePlaceholders,
  resolvePlanFeatures,
  sectionSchema,
  selectMenuSchema,
  selectOptionSchema,
  sendErrorSchema,
  sendMessageRequestSchema,
  sendMessageResponseSchema,
  separatorSchema,
  snowflakeSchema,
  tagLossDmSchema,
  textDisplaySchema,
  thumbnailSchema,
  timePlaceholderValues,
  urlSchema,
  usernameSchema,
  visitComponentsV2
});
//# sourceMappingURL=index.cjs.map