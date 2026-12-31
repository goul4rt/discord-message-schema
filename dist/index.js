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
import { z } from "zod";
var BARE_PLACEHOLDER = /^\{\{\s*[a-zA-Z][a-zA-Z0-9]*\s*\}\}$/;
var urlSchema = z.string().max(LIMITS.URL_MAX).refine((v) => /^https?:\/\/\S+$/.test(v) || BARE_PLACEHOLDER.test(v), {
  message: "Must be an http(s) URL or a single placeholder token"
});
var embedFieldSchema = z.object({
  name: z.string().min(1).max(LIMITS.EMBED_FIELD_NAME_MAX),
  value: z.string().min(1).max(LIMITS.EMBED_FIELD_VALUE_MAX),
  inline: z.boolean().optional()
});
var embedObjectSchema = z.object({
  title: z.string().min(1).max(LIMITS.EMBED_TITLE_MAX).optional(),
  description: z.string().min(1).max(LIMITS.EMBED_DESCRIPTION_MAX).optional(),
  url: urlSchema.optional(),
  timestamp: z.iso.datetime({ offset: true }).optional(),
  color: z.number().int().min(0).max(LIMITS.EMBED_COLOR_MAX).optional(),
  footer: z.object({
    text: z.string().min(1).max(LIMITS.EMBED_FOOTER_TEXT_MAX),
    icon_url: urlSchema.optional()
  }).optional(),
  author: z.object({
    name: z.string().min(1).max(LIMITS.EMBED_AUTHOR_NAME_MAX),
    url: urlSchema.optional(),
    icon_url: urlSchema.optional()
  }).optional(),
  image: z.object({ url: urlSchema }).optional(),
  thumbnail: z.object({ url: urlSchema }).optional(),
  fields: z.array(embedFieldSchema).max(LIMITS.EMBED_FIELDS_MAX).optional()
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
import { z as z2 } from "zod";
var emojiSchema = z2.object({
  id: z2.string().optional(),
  name: z2.string().optional(),
  animated: z2.boolean().optional()
}).refine((e) => !!e.id || !!e.name, {
  message: "Emoji must have a name (unicode) or an id (custom)"
});
var buttonBase = {
  type: z2.literal(2),
  label: z2.string().max(LIMITS.BUTTON_LABEL_MAX).optional(),
  emoji: emojiSchema.optional(),
  disabled: z2.boolean().optional()
};
var requireLabelOrEmoji = (button, ctx) => {
  if (!button.label && !button.emoji) {
    ctx.addIssue({ code: "custom", message: "Button needs a label or an emoji" });
  }
};
var linkButtonSchema = z2.object({ ...buttonBase, style: z2.literal(5), url: urlSchema }).superRefine(requireLabelOrEmoji);
var actionButtonSchema = z2.object({
  ...buttonBase,
  style: z2.union([z2.literal(1), z2.literal(2), z2.literal(3), z2.literal(4)]),
  custom_id: z2.string().min(1).max(100)
}).superRefine(requireLabelOrEmoji);
var selectOptionSchema = z2.object({
  label: z2.string().min(1).max(100),
  value: z2.string().min(1).max(100),
  description: z2.string().max(100).optional(),
  emoji: emojiSchema.optional(),
  default: z2.boolean().optional()
});
var selectMenuSchema = z2.object({
  type: z2.literal(3),
  custom_id: z2.string().min(1).max(100),
  placeholder: z2.string().max(LIMITS.SELECT_PLACEHOLDER_MAX).optional(),
  min_values: z2.number().int().min(0).max(LIMITS.SELECT_OPTIONS_MAX).optional(),
  max_values: z2.number().int().min(1).max(LIMITS.SELECT_OPTIONS_MAX).optional(),
  options: z2.array(selectOptionSchema).min(1).max(LIMITS.SELECT_OPTIONS_MAX)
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
var componentSchema = z2.union([
  linkButtonSchema,
  actionButtonSchema,
  selectMenuSchema
]);
var actionRowSchema = z2.object({
  type: z2.literal(1),
  components: z2.array(componentSchema).min(1).max(LIMITS.ROW_COMPONENTS_MAX)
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
import { z as z3 } from "zod";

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
var mediaItemSchema = z3.object({ url: urlSchema });
var textDisplaySchema = z3.object({
  type: z3.literal(10),
  content: z3.string().min(1).max(LIMITS.V2_TEXT_DISPLAY_MAX)
});
var thumbnailSchema = z3.object({
  type: z3.literal(11),
  media: mediaItemSchema,
  description: z3.string().max(1024).optional(),
  spoiler: z3.boolean().optional(),
  /** 0 a 4 (`ThumbnailSize` da API). Ausente = o tamanho de sempre. */
  size: z3.number().int().min(0).max(4).optional()
});
var separatorSchema = z3.object({
  type: z3.literal(14),
  divider: z3.boolean().optional(),
  /** 1 = pequeno, 2 = grande. */
  spacing: z3.union([z3.literal(1), z3.literal(2)]).optional()
});
var mediaGallerySchema = z3.object({
  type: z3.literal(12),
  items: z3.array(
    z3.object({
      media: mediaItemSchema,
      description: z3.string().max(1024).optional(),
      spoiler: z3.boolean().optional()
    })
  ).min(1).max(LIMITS.V2_GALLERY_ITEMS_MAX)
});
var menuActionItemSchema = z3.object({
  type: z3.literal(26),
  style: z3.literal(3),
  label: z3.string().min(1).max(LIMITS.V2_MENU_ITEM_LABEL_MAX),
  url: urlSchema.max(LIMITS.V2_MENU_ITEM_URL_MAX),
  description: z3.string().min(1).max(LIMITS.V2_MENU_ITEM_DESCRIPTION_MAX).optional(),
  emoji: emojiSchema.optional(),
  disabled: z3.boolean().optional(),
  custom_id: z3.never().optional()
});
var overflowMenuSchema = z3.object({
  type: z3.literal(25),
  groups: z3.array(
    z3.object({
      label: z3.string().min(1).max(LIMITS.V2_MENU_GROUP_LABEL_MAX).optional(),
      components: z3.array(menuActionItemSchema).min(1).max(LIMITS.V2_MENU_ITEMS_MAX)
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
var actionRowV2Schema = z3.object({
  type: z3.literal(1),
  components: z3.array(z3.union([...componentSchema.options, overflowMenuSchema])).min(1).max(LIMITS.ROW_COMPONENTS_MAX)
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
var sectionSchema = z3.object({
  type: z3.literal(9),
  components: z3.array(textDisplaySchema).min(1).max(LIMITS.V2_SECTION_TEXTS_MAX),
  accessory: z3.union([thumbnailSchema, linkButtonSchema, overflowMenuSchema])
});
var collapsibleSubComponentSchema = z3.union([
  textDisplaySchema,
  sectionSchema,
  separatorSchema,
  mediaGallerySchema,
  actionRowV2Schema
]);
var collapsibleItemSchema = z3.object({
  label: z3.string().min(1).max(LIMITS.V2_COLLAPSIBLE_LABEL_MAX),
  description: z3.string().min(1).max(LIMITS.V2_COLLAPSIBLE_DESCRIPTION_MAX).optional(),
  /** Já vem aberto. Ausente = fechado. */
  expanded: z3.boolean().optional(),
  /** O teto real é o total de 40 da mensagem. */
  components: z3.array(collapsibleSubComponentSchema).min(1).max(LIMITS.V2_TOTAL_COMPONENTS_MAX)
});
var collapsibleSchema = z3.object({
  type: z3.literal(24),
  items: z3.array(collapsibleItemSchema).min(1).max(LIMITS.V2_COLLAPSIBLE_ITEMS_MAX)
});
var containerSubComponentSchema = z3.union([
  ...collapsibleSubComponentSchema.options,
  collapsibleSchema
]);
var containerSchema = z3.object({
  type: z3.literal(17),
  components: z3.array(containerSubComponentSchema).min(1).max(LIMITS.V2_CONTAINER_CHILDREN_MAX),
  accent_color: z3.number().int().min(0).max(LIMITS.EMBED_COLOR_MAX).optional(),
  spoiler: z3.boolean().optional()
});
var componentV2Schema = z3.union([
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
import { z as z5 } from "zod";

// src/snowflake.ts
import { z as z4 } from "zod";
var snowflakeSchema = z4.string().regex(/^\d{17,20}$/, {
  message: "Must be a Discord snowflake id"
});

// src/schema/message.ts
var FORBIDDEN_USERNAME_SUBSTRINGS = ["clyde", "discord"];
var FORBIDDEN_USERNAME_EXACT = ["everyone", "here"];
var usernameSchema = z5.string().min(1).max(LIMITS.USERNAME_MAX).superRefine((name, ctx) => {
  const lower = name.toLowerCase();
  if (FORBIDDEN_USERNAME_SUBSTRINGS.some((s) => lower.includes(s))) {
    ctx.addIssue({ code: "custom", message: 'Username cannot contain "clyde" or "discord"' });
  }
  if (FORBIDDEN_USERNAME_EXACT.includes(lower)) {
    ctx.addIssue({ code: "custom", message: 'Username cannot be "everyone" or "here"' });
  }
});
var allowedMentionsSchema = z5.object({
  parse: z5.array(z5.enum(["users", "roles", "everyone"])).optional(),
  users: z5.array(snowflakeSchema).max(100).optional(),
  roles: z5.array(snowflakeSchema).max(100).optional()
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
var messageSchema = z5.object({
  content: z5.string().max(LIMITS.CONTENT_MAX).optional(),
  tts: z5.boolean().optional(),
  /** Webhook mode only — sendMessageRequestSchema rejects these in bot mode. */
  username: usernameSchema.optional(),
  avatar_url: urlSchema.optional(),
  embeds: z5.array(embedSchema).max(LIMITS.EMBEDS_MAX).optional(),
  /**
   * V1: action rows (máx. 5). V2: qualquer componente da raiz, com teto de
   * 40 no total da árvore (ver superRefine).
   * Qual dos dois vale é decidido pela flag — ver superRefine abaixo.
   */
  components: z5.array(z5.union([actionRowSchema, componentV2Schema])).max(LIMITS.V2_COMPONENTS_MAX).optional(),
  /**
   * Bitfield de flags da mensagem. Só `FLAG_COMPONENTS_V2` é significativo
   * aqui; a flag NÃO pode ser alterada por edit (trocar de modo exige
   * apagar e repostar).
   */
  flags: z5.number().int().min(0).optional(),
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
import { z as z6 } from "zod";
var ERROR_CODES = [
  "INVALID_PAYLOAD",
  "CHANNEL_NOT_FOUND",
  "MISSING_PERMISSIONS",
  "MESSAGE_DELETED",
  "WEBHOOK_CREATE_FAILED",
  "DISCORD_API_ERROR"
];
var sendErrorSchema = z6.object({
  code: z6.enum(ERROR_CODES),
  message: z6.string(),
  /** Serialized Zod issues when code === 'INVALID_PAYLOAD'. */
  issues: z6.array(z6.unknown()).optional()
});
var sendMessageRequestSchema = z6.object({
  mode: z6.enum(["bot", "webhook"]),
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
var sendMessageResponseSchema = z6.discriminatedUnion("ok", [
  z6.object({
    ok: z6.literal(true),
    messageId: snowflakeSchema,
    channelId: snowflakeSchema,
    /** Returned on webhook-mode sends so the caller can persist it for future edits. */
    webhookId: snowflakeSchema.optional()
  }),
  z6.object({
    ok: z6.literal(false),
    error: sendErrorSchema
  })
]);

// src/schema/interactive-panels.ts
import { z as z8 } from "zod";

// src/schema/forms.ts
import { z as z7 } from "zod";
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
var formIdSchema = z7.string().min(1).max(32).regex(/^[A-Za-z0-9_-]+$/);
var label = z7.string().min(1).max(FORM_LIMITS.LABEL_MAX);
var description = z7.string().max(FORM_LIMITS.DESCRIPTION_MAX).optional();
var placeholder = z7.string().max(FORM_LIMITS.PLACEHOLDER_MAX).optional();
var formOptionSchema = z7.object({
  value: z7.string().min(1).max(FORM_LIMITS.OPTION_TEXT_MAX),
  label: z7.string().min(1).max(FORM_LIMITS.OPTION_TEXT_MAX),
  description: z7.string().max(FORM_LIMITS.OPTION_TEXT_MAX).optional()
});
var base = { id: formIdSchema, label, description };
var pickCount = z7.number().int().min(0).max(FORM_LIMITS.PICK_MAX);
var formTextFieldSchema = z7.object({
  ...base,
  type: z7.literal("text"),
  style: z7.enum(["short", "paragraph"]).default("short"),
  required: z7.boolean().default(true),
  minLength: z7.number().int().min(0).max(FORM_LIMITS.ANSWER_MAX).optional(),
  /** Ausente = o máximo do Discord (4000). */
  maxLength: z7.number().int().min(1).max(FORM_LIMITS.ANSWER_MAX).optional(),
  placeholder
});
var formSelectFieldSchema = z7.object({
  ...base,
  type: z7.literal("select"),
  options: z7.array(formOptionSchema).min(1).max(FORM_LIMITS.SELECT_OPTIONS_MAX),
  required: z7.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder
});
var pickerField = (type) => z7.object({
  ...base,
  type: z7.literal(type),
  required: z7.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder
});
var formUserFieldSchema = pickerField("user");
var formRoleFieldSchema = pickerField("role");
var formMentionableFieldSchema = pickerField("mentionable");
var formChannelFieldSchema = z7.object({
  ...base,
  type: z7.literal("channel"),
  required: z7.boolean().default(true),
  minValues: pickCount.optional(),
  maxValues: pickCount.min(1).optional(),
  placeholder,
  /** Tipos de canal do Discord aceitos (ausente = todos). */
  channelTypes: z7.array(z7.number().int().min(0).max(20)).max(10).optional()
});
var formFileFieldSchema = z7.object({
  ...base,
  type: z7.literal("file"),
  required: z7.boolean().default(true),
  minFiles: z7.number().int().min(0).max(FORM_LIMITS.FILES_MAX).optional(),
  maxFiles: z7.number().int().min(1).max(FORM_LIMITS.FILES_MAX).optional(),
  fileTypes: z7.array(z7.union([z7.enum(["image", "video", "audio"]), z7.string().regex(/^\.[A-Za-z0-9]{1,10}$/)])).max(FORM_LIMITS.FILE_TYPES_MAX).optional()
});
var formRadioFieldSchema = z7.object({
  ...base,
  type: z7.literal("radio"),
  options: z7.array(formOptionSchema).min(FORM_LIMITS.RADIO_OPTIONS_MIN).max(FORM_LIMITS.RADIO_OPTIONS_MAX),
  required: z7.boolean().default(true)
});
var formCheckboxesFieldSchema = z7.object({
  ...base,
  type: z7.literal("checkboxes"),
  options: z7.array(formOptionSchema).min(1).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX),
  required: z7.boolean().default(true),
  minValues: z7.number().int().min(0).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX).optional(),
  maxValues: z7.number().int().min(1).max(FORM_LIMITS.CHECKBOX_OPTIONS_MAX).optional()
});
var formCheckboxFieldSchema = z7.object({
  ...base,
  type: z7.literal("checkbox")
});
var formTextBlockSchema = z7.object({
  id: formIdSchema,
  type: z7.literal("text_block"),
  content: z7.string().min(1).max(FORM_LIMITS.TEXT_BLOCK_MAX)
});
var formFieldSchema = z7.discriminatedUnion("type", [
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
var formDestinationSchema = z7.discriminatedUnion("type", [
  z7.object({ type: z7.literal("channel"), channelId: snowflakeSchema }),
  z7.object({
    type: z7.literal("forum"),
    channelId: snowflakeSchema,
    tagIds: z7.array(snowflakeSchema).max(FORM_LIMITS.FORUM_TAGS_MAX).optional(),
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
var formAutoActionSchema = z7.discriminatedUnion("type", [
  z7.object({ type: z7.literal("add_role"), roleId: snowflakeSchema }),
  z7.object({ type: z7.literal("remove_role"), roleId: snowflakeSchema }),
  z7.object({ type: z7.literal("open_ticket"), categoryId: z7.string().min(1).max(64) })
]);
var autoActions = z7.array(formAutoActionSchema).max(FORM_LIMITS.AUTO_ACTIONS_MAX);
var formReviewSchema = z7.object({
  /** Quem pode decidir (basta um destes cargos). Vazio: só quem tem Gerenciar servidor. */
  reviewerRoleIds: z7.array(snowflakeSchema).max(FORM_LIMITS.REVIEWER_ROLES_MAX),
  /** Avisa o membro por DM da decisão (DM fechada: segue sem avisar). */
  notifyMember: z7.boolean().default(true)
});
var formLimitsSchema = z7.object({
  /** Envios por pessoa por dia (ausente = 5). Fixo: 1 envio a cada 60 s por pessoa. */
  perUserPerDay: z7.number().int().min(1).max(FORM_LIMITS.PER_DAY_MAX).optional(),
  /** Envios do formulário inteiro por minuto (ausente = 10). */
  perFormPerMinute: z7.number().int().min(1).max(FORM_LIMITS.FORM_PER_MINUTE_MAX).optional(),
  /** Envios do formulário inteiro por dia, UTC (ausente = 200). */
  perFormPerDay: z7.number().int().min(1).max(FORM_LIMITS.FORM_PER_DAY_MAX).optional()
});
var formAvailabilitySchema = z7.object({
  /** Cada pessoa responde uma vez só (conta no Redis com prazo longo). */
  onePerUser: z7.boolean().optional(),
  /** Aberto a partir de / até (ISO 8601). */
  opensAt: z7.string().datetime({ offset: true }).optional(),
  closesAt: z7.string().datetime({ offset: true }).optional(),
  /** Fecha sozinho ao chegar a N respostas. */
  maxResponses: z7.number().int().min(1).max(FORM_LIMITS.TOTAL_MAX).optional()
}).refine((a) => !a.opensAt || !a.closesAt || Date.parse(a.opensAt) < Date.parse(a.closesAt), {
  message: "fecha antes de abrir",
  path: ["closesAt"]
});
var formSchema = z7.object({
  id: formIdSchema,
  /** Nome interno, só no painel. */
  name: z7.string().min(1).max(FORM_LIMITS.NAME_MAX),
  /** Título da janela no Discord. */
  title: z7.string().min(1).max(FORM_LIMITS.TITLE_MAX),
  enabled: z7.boolean().default(true),
  fields: z7.array(formFieldSchema).min(1).max(FORM_LIMITS.FIELDS_MAX),
  destination: formDestinationSchema,
  /** Cargos marcados no destino (no máximo 1 vez a cada 5 min por formulário). */
  mentionRoleIds: z7.array(snowflakeSchema).max(FORM_LIMITS.MENTION_ROLES_MAX).optional(),
  /** Resposta só para quem enviou. Ausente = texto padrão do bot. */
  confirmation: z7.string().max(FORM_LIMITS.CONFIRMATION_MAX).optional(),
  limits: formLimitsSchema.optional(),
  availability: formAvailabilitySchema.optional(),
  /** Quem pode responder: precisa de pelo menos um destes cargos (ausente = todos). */
  access: z7.object({ requiredRoleIds: z7.array(snowflakeSchema).min(1).max(FORM_LIMITS.REQUIRED_ROLES_MAX) }).optional(),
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
var formsConfigSchema = z7.object({
  version: z7.literal(1).default(1),
  items: z7.array(formSchema).max(FORM_LIMITS.FORMS_MAX).default([])
}).refine((c) => new Set(c.items.map((f) => f.id)).size === c.items.length, {
  message: "dois formul\xE1rios com o mesmo id",
  path: ["items"]
});

// src/schema/interactive-panels.ts
var tagLossDmSchema = z8.discriminatedUnion("kind", [
  z8.object({ kind: z8.literal("text"), text: z8.string().min(1).max(2e3) }),
  z8.object({ kind: z8.literal("saved_message"), savedMessageId: z8.string().min(1) })
]);
var panelGateSchema = z8.object({
  allowedRoleIds: z8.array(snowflakeSchema).default([]),
  requireServerTag: z8.boolean().optional(),
  /** DM opcional quando a pessoa tira a tag e perde o cargo da recompensa.
   *  Frequência travada pelo bot (não configurável por servidor). */
  tagLossDm: tagLossDmSchema.optional(),
  denyMessage: z8.string().max(2e3).optional()
}).refine((g) => g.allowedRoleIds.length > 0 || g.requireServerTag === true, {
  message: "gate precisa de cargos permitidos ou da tag do servidor",
  path: ["allowedRoleIds"]
});
var replyTextActionSchema = z8.object({
  kind: z8.literal("reply_text"),
  text: z8.string().min(1).max(2e3),
  ephemeral: z8.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: z8.boolean().optional()
});
var ROLE_ACTION_REMOVE_MAX = 5;
var roleActionSchema = z8.object({
  kind: z8.literal("role"),
  roleId: snowflakeSchema,
  mode: z8.enum(["toggle", "add", "remove"]).default("toggle"),
  /**
   * Só um por vez: ao dar este cargo, o bot tira os outros cargos das ações
   * `exclusive` do mesmo painel (ou da mesma resposta). Ex.: cores do nome.
   */
  exclusive: z8.boolean().optional(),
  /** Resposta ao dar o cargo; `{cargo}` vira o nome do cargo. Ausente = padrão do bot. */
  messageOnAdd: z8.string().max(2e3).optional(),
  /** Resposta ao tirar o cargo; `{cargo}` vira o nome do cargo. */
  messageOnRemove: z8.string().max(2e3).optional(),
  /**
   * Troca (0.15.0): cargos que o bot tira quando DÁ `roleId` (ex.: tira "não
   * verificado" ao dar "membro"). O bot dá primeiro e tira depois. `add` tira
   * mesmo se a pessoa já tinha o cargo; `toggle` tira só ao dar e não devolve
   * ao tirar; em `remove` não se aplica. Ausente = não tira nada.
   */
  removeRoleIds: z8.array(snowflakeSchema).max(ROLE_ACTION_REMOVE_MAX).optional()
}).refine((a) => !a.removeRoleIds?.includes(a.roleId), {
  message: "o cargo dado n\xE3o pode estar entre os cargos a tirar",
  path: ["removeRoleIds"]
});
var savedMsgActionSchema = z8.object({
  kind: z8.literal("saved_msg"),
  customResponseId: z8.string().min(1),
  ephemeral: z8.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: z8.boolean().optional()
});
var savedMessageActionSchema = z8.object({
  kind: z8.literal("saved_message"),
  savedMessageId: z8.string().min(1),
  ephemeral: z8.boolean().default(true),
  /**
   * Manda a resposta na DM de quem clicou, com o nome do servidor (0.15.0).
   * DM fechada, limite de DMs ou resposta com botões/menus com ação: o bot
   * responde só para quem clicou, no servidor, e diz por quê. Ausente = false.
   */
  dm: z8.boolean().optional()
});
var ticketOpenActionSchema = z8.object({
  kind: z8.literal("ticket_open"),
  categoryId: z8.string().min(1).max(40)
});
var formActionSchema = z8.object({
  kind: z8.literal("form"),
  formId: formIdSchema
});
var panelActionSchema = z8.discriminatedUnion("kind", [
  replyTextActionSchema,
  roleActionSchema,
  savedMsgActionSchema,
  savedMessageActionSchema,
  ticketOpenActionSchema,
  formActionSchema
]);
var BUTTON_STYLES = ["primary", "secondary", "success", "danger"];
var panelButtonSchema = z8.object({
  id: z8.string().min(1),
  type: z8.literal("button"),
  label: z8.string().min(1).max(80),
  emoji: emojiSchema.optional(),
  style: z8.enum(BUTTON_STYLES).default("secondary"),
  gate: panelGateSchema.optional(),
  action: panelActionSchema
});
var panelSelectOptionSchema = z8.object({
  id: z8.string().min(1),
  label: z8.string().min(1).max(100),
  description: z8.string().max(100).optional(),
  emoji: emojiSchema.optional(),
  gate: panelGateSchema.optional(),
  action: panelActionSchema
});
var panelSelectSchema = z8.object({
  id: z8.string().min(1),
  type: z8.literal("select"),
  placeholder: z8.string().max(150).optional(),
  /**
   * Volta o menu ao placeholder depois de cada escolha. Sem isso o Discord
   * continua mostrando a opção escolhida e escolher a mesma de novo não manda
   * nada (num menu de cargo liga/desliga, não dá para tirar o cargo).
   * Ausente = true: o bot limpa por padrão; `false` mantém a escolha visível.
   */
  clearAfterUse: z8.boolean().optional(),
  options: z8.array(panelSelectOptionSchema).min(1).max(25)
});
var panelComponentSchema = z8.discriminatedUnion("type", [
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
var interactivePanelSchema = z8.object({
  id: z8.string().min(1),
  name: z8.string().min(1).max(100),
  enabled: z8.boolean().default(true),
  /** Ausente = painel que só aparece dentro de outra resposta (ação
   *  `saved_message` apontando para o id dele); nunca foi publicado. */
  channelId: snowflakeSchema.optional(),
  messageId: snowflakeSchema.optional(),
  content: z8.string().max(2e3).optional(),
  /** Legado (até 0.9): um embed só. Painéis novos gravam `embeds`; o bot
   *  posta `embeds ?? [embed]`. */
  embed: embedSchema.optional(),
  embeds: z8.array(embedSchema).min(1).max(LIMITS.EMBEDS_MAX).optional(),
  /** Corpo em Components V2 (flag 1<<15 derivada pelo bot no deploy — a
   *  flag NÃO é persistida). Exclusivo com `embed`/`content`: o Discord não
   *  aceita content/embeds numa mensagem com a flag V2. */
  componentsV2: z8.array(componentV2Schema).min(1).max(LIMITS.V2_COMPONENTS_MAX).optional(),
  components: z8.array(panelComponentSchema).min(1).max(40)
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
var interactivePanelsConfigSchema = z8.object({
  enabled: z8.boolean().default(false),
  panels: z8.array(interactivePanelSchema).default([])
});

// src/schema/event-drops.ts
import { z as z9 } from "zod";
var MECHANICS = ["botao_sorteio", "escolha", "escolha_fixa", "digitar", "quiz"];
var OUTCOMES = ["candy", "trick", "empty"];
var RARITIES = ["comum", "incomum", "raro"];
var snowflake = z9.string().regex(/^\d{17,20}$/);
var dropOptionSchema = z9.object({
  key: z9.string().min(1).max(50),
  // vira sufixo de customId: só [a-z0-9-]
  label: z9.string().min(1).max(80),
  emoji: z9.string().optional(),
  outcome: z9.enum(OUTCOMES).optional()
  // escolha_fixa: obrigatório; escolha: ignorado
});
var dropSchema = z9.object({
  key: z9.string().regex(/^[a-z0-9-]+$/).max(50),
  mechanic: z9.enum(MECHANICS),
  rarity: z9.enum(RARITIES).default("comum"),
  embed: z9.object({
    title: z9.string().max(256),
    description: z9.string().max(2e3),
    image: z9.string().url().optional(),
    color: z9.string().regex(/^#[0-9a-fA-F]{6}$/).optional(),
    footer: z9.string().max(200).optional()
  }),
  duration_seconds: z9.number().int().min(15).max(3600).default(120),
  slots: z9.number().int().min(1).max(100).default(5),
  // vencedores (candy) até fechar
  trick_chance: z9.number().min(0).max(1).optional(),
  // override do evento
  empty_chance: z9.number().min(0).max(1).default(0),
  points: z9.object({ first: z9.number().int(), repeat: z9.number().int() }).partial().optional(),
  in_activity: z9.boolean().default(true),
  // false = só horário fixo ou manual
  max_per_day: z9.number().int().min(1).optional(),
  // abóbora gigante 1/dia
  button_label: z9.string().max(80).optional(),
  // botao_sorteio
  options: z9.array(dropOptionSchema).min(2).max(25).optional(),
  // escolha | escolha_fixa | quiz
  distribution: z9.object({
    candy: z9.number().int().min(0),
    trick: z9.number().int().min(0),
    empty: z9.number().int().min(0)
  }).optional(),
  // escolha: sorteado no spawn; soma == options.length
  answers: z9.array(z9.string().min(1)).min(1).optional(),
  // digitar | quiz (texto aceito, case/acento-insensível)
  messages: z9.object({
    candy: z9.string().max(1e3).optional(),
    trick: z9.string().max(1e3).optional(),
    empty: z9.string().max(1e3).optional(),
    late: z9.string().max(1e3).optional()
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
var eventDropsConfigSchema = z9.object({
  version: z9.literal(1),
  timezone: z9.string().default("America/Cuiaba"),
  role_id: snowflake,
  /** Canal da staff para avisos (ex.: falha de hierarquia). Ausente = só log. */
  staff_channel_id: snowflake.optional(),
  event_role_duration: z9.enum(["forever", "event_end"]).default("forever"),
  points: z9.object({ first: z9.number().int().default(10), repeat: z9.number().int().default(1) }).prefault({}),
  trick_chance: z9.number().min(0).max(1).default(0.3),
  trick: z9.object({ role_id: snowflake, duration_minutes: z9.number().int().min(1) }).optional(),
  // Halloween não preenche
  anti_abuse: z9.object({
    min_member_age_days: z9.number().min(0).default(3),
    excluded_role_ids: z9.array(snowflake).default([]),
    max_candies_per_user_per_day: z9.number().int().min(1).nullable().default(null)
  }).prefault({}),
  activity: z9.object({
    enabled: z9.boolean().default(true),
    channel_ids: z9.array(snowflake).min(1),
    window_seconds: z9.number().int().default(300),
    threshold: z9.number().int().default(15),
    chance: z9.number().min(0).max(1).default(0.08),
    channel_cooldown_minutes: z9.number().int().default(20),
    global_cooldown_minutes: z9.number().int().default(0),
    min_message_length: z9.number().int().default(3),
    per_user_seconds: z9.number().int().default(20),
    rarity_weights: z9.object({
      comum: z9.number().default(60),
      incomum: z9.number().default(30),
      raro: z9.number().default(10)
    }).prefault({})
  }).optional(),
  schedule: z9.array(
    z9.object({
      at: z9.string().datetime({ offset: true }),
      drop_key: z9.string(),
      channel_id: snowflake
    })
  ).default([]),
  drops: z9.array(dropSchema).min(1),
  thread: z9.object({
    forum_ids: z9.array(snowflake).min(1),
    allowed_tag_ids: z9.array(snowflake).optional(),
    allow_preexisting: z9.boolean().default(false),
    min_replies: z9.number().int().default(5),
    min_distinct_users: z9.number().int().default(3),
    min_chars: z9.number().int().default(3),
    reaction_emoji: z9.string().default("\u{1F383}"),
    max_rewards_per_user: z9.number().int().min(1).default(1),
    reply_message: z9.string().max(1e3).optional(),
    points: z9.object({ first: z9.number().int(), repeat: z9.number().int() }).partial().optional()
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
export {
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
};
//# sourceMappingURL=index.js.map