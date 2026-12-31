/**
 * Discord Components V2 (message flag 1 << 15).
 *
 * Modela os tipos que o bot já emite hoje em código (painel /familia, painel
 * /backup, ranking ao vivo) para que virem DADO editável no painel web.
 *
 * Regras do Discord que o contrato carrega:
 *  - mensagem com a flag V2 NÃO aceita `content` nem `embeds`;
 *  - a flag é IMUTÁVEL depois de enviada: trocar de V1 para V2 (ou o inverso)
 *    exige apagar a mensagem e repostar, não dá para editar;
 *  - container não aninha container (um nível só).
 *
 * Não há recursão aqui de propósito: o Discord permite um nível de container e um
 * de bloco que abre e fecha, então uniões simples resolvem sem `z.lazy`. O caminho
 * mais fundo é cartão → bloco → item → conteúdo. Para percorrer, `visitComponentsV2`.
 */
import { z } from 'zod';
import { LIMITS } from '../limits';
import { urlSchema } from './embed';
import { componentSchema, emojiSchema, linkButtonSchema } from './components';
import { visitComponentsV2 } from './visit-v2';

/** `unfurled media item` da API — só a URL importa no nosso uso. */
export const mediaItemSchema = z.object({ url: urlSchema });

/** type 10 — bloco de texto markdown. O conteúdo real das mensagens V2. */
export const textDisplaySchema = z.object({
  type: z.literal(10),
  content: z.string().min(1).max(LIMITS.V2_TEXT_DISPLAY_MAX),
});

/** type 11 — imagem pequena, só como acessório de uma section. */
export const thumbnailSchema = z.object({
  type: z.literal(11),
  media: mediaItemSchema,
  description: z.string().max(1024).optional(),
  spoiler: z.boolean().optional(),
  /** 0 a 4 (`ThumbnailSize` da API). Ausente = o tamanho de sempre. */
  size: z.number().int().min(0).max(4).optional(),
});

/** type 14 — espaçador, com ou sem linha divisória. */
export const separatorSchema = z.object({
  type: z.literal(14),
  divider: z.boolean().optional(),
  /** 1 = pequeno, 2 = grande. */
  spacing: z.union([z.literal(1), z.literal(2)]).optional(),
});

/** type 12 — grade de imagens. */
export const mediaGallerySchema = z.object({
  type: z.literal(12),
  items: z
    .array(
      z.object({
        media: mediaItemSchema,
        description: z.string().max(1024).optional(),
        spoiler: z.boolean().optional(),
      }),
    )
    .min(1)
    .max(LIMITS.V2_GALLERY_ITEMS_MAX),
});

/**
 * type 26 — item do menu "⋯". Só link: ação usa o link reservado (`ACTION_SLOT_URL` + id do
 * componente), que o bot troca ao enviar. `custom_id` é recusado, e não só descartado, para
 * nenhum identificador de outra parte do bot entrar por uma mensagem montada no painel.
 */
export const menuActionItemSchema = z.object({
  type: z.literal(26),
  style: z.literal(3),
  label: z.string().min(1).max(LIMITS.V2_MENU_ITEM_LABEL_MAX),
  url: urlSchema.max(LIMITS.V2_MENU_ITEM_URL_MAX),
  description: z.string().min(1).max(LIMITS.V2_MENU_ITEM_DESCRIPTION_MAX).optional(),
  emoji: emojiSchema.optional(),
  disabled: z.boolean().optional(),
  custom_id: z.never().optional(),
});

/** type 25 — menu "⋯": ações e links atrás de um botão, em grupos. */
export const overflowMenuSchema = z
  .object({
    type: z.literal(25),
    groups: z
      .array(
        z.object({
          label: z.string().min(1).max(LIMITS.V2_MENU_GROUP_LABEL_MAX).optional(),
          components: z.array(menuActionItemSchema).min(1).max(LIMITS.V2_MENU_ITEMS_MAX),
        }),
      )
      .min(1)
      .max(LIMITS.V2_MENU_GROUPS_MAX),
  })
  .superRefine((menu, ctx) => {
    const total = menu.groups.reduce((n, g) => n + g.components.length, 0);
    if (total > LIMITS.V2_MENU_ITEMS_MAX) {
      ctx.addIssue({
        code: 'custom',
        path: ['groups'],
        message: `o "⋯" aceita ${LIMITS.V2_MENU_ITEMS_MAX} itens somando os grupos (${total})`,
      });
    }
  });

/**
 * type 1 numa mensagem em blocos: os botões de link de sempre e, ocupando uma das 5 vagas,
 * o "⋯". A linha da mensagem clássica (`actionRowSchema`) não aceita o "⋯".
 */
export const actionRowV2Schema = z
  .object({
    type: z.literal(1),
    components: z
      .array(z.union([...componentSchema.options, overflowMenuSchema]))
      .min(1)
      .max(LIMITS.ROW_COMPONENTS_MAX),
  })
  .superRefine((row, ctx) => {
    row.components.forEach((component, index) => {
      if (component.type === 25) return;
      if (component.type === 2 && component.style === 5) return;
      ctx.addIssue({
        code: 'custom',
        path: ['components', index],
        message: 'Only link buttons and overflow menus are supported',
      });
    });
  });

/** type 9 — texto com um acessório à direita (thumbnail, botão ou "⋯"). */
export const sectionSchema = z.object({
  type: z.literal(9),
  components: z
    .array(textDisplaySchema)
    .min(1)
    .max(LIMITS.V2_SECTION_TEXTS_MAX),
  accessory: z.union([thumbnailSchema, linkButtonSchema, overflowMenuSchema]),
});

/** O que cabe dentro de um item do bloco que abre e fecha: nem cartão, nem outro bloco desses. */
export const collapsibleSubComponentSchema = z.union([
  textDisplaySchema,
  sectionSchema,
  separatorSchema,
  mediaGallerySchema,
  actionRowV2Schema,
]);

export const collapsibleItemSchema = z.object({
  label: z.string().min(1).max(LIMITS.V2_COLLAPSIBLE_LABEL_MAX),
  description: z.string().min(1).max(LIMITS.V2_COLLAPSIBLE_DESCRIPTION_MAX).optional(),
  /** Já vem aberto. Ausente = fechado. */
  expanded: z.boolean().optional(),
  /** O teto real é o total de 40 da mensagem. */
  components: z
    .array(collapsibleSubComponentSchema)
    .min(1)
    .max(LIMITS.V2_TOTAL_COMPONENTS_MAX),
});

/** type 24 — bloco que abre e fecha. Na raiz ou no cartão. */
export const collapsibleSchema = z.object({
  type: z.literal(24),
  items: z.array(collapsibleItemSchema).min(1).max(LIMITS.V2_COLLAPSIBLE_ITEMS_MAX),
});

/** Tudo que pode viver dentro de um container (type 17). */
export const containerSubComponentSchema = z.union([
  ...collapsibleSubComponentSchema.options,
  collapsibleSchema,
]);

/** type 17 — cartão com barra colorida à esquerda. O "embed" do V2. */
export const containerSchema = z.object({
  type: z.literal(17),
  components: z
    .array(containerSubComponentSchema)
    .min(1)
    .max(LIMITS.V2_CONTAINER_CHILDREN_MAX),
  accent_color: z.number().int().min(0).max(LIMITS.EMBED_COLOR_MAX).optional(),
  spoiler: z.boolean().optional(),
});

/** Componentes aceitos na raiz de uma mensagem V2. */
export const componentV2Schema = z.union([
  containerSchema,
  ...containerSubComponentSchema.options,
]);

export type MediaItem = z.infer<typeof mediaItemSchema>;
export type TextDisplay = z.infer<typeof textDisplaySchema>;
export type Thumbnail = z.infer<typeof thumbnailSchema>;
export type Separator = z.infer<typeof separatorSchema>;
export type MediaGallery = z.infer<typeof mediaGallerySchema>;
export type Section = z.infer<typeof sectionSchema>;
export type MenuActionItem = z.infer<typeof menuActionItemSchema>;
export type OverflowMenu = z.infer<typeof overflowMenuSchema>;
export type ActionRowV2 = z.infer<typeof actionRowV2Schema>;
export type CollapsibleItem = z.infer<typeof collapsibleItemSchema>;
export type Collapsible = z.infer<typeof collapsibleSchema>;
export type Container = z.infer<typeof containerSchema>;
export type ComponentV2 = z.infer<typeof componentV2Schema>;

/** `true` se o componente é V2 (qualquer coisa que não seja action row). */
export function isComponentV2(component: { type: number }): boolean {
  return component.type !== 1;
}

/**
 * Soma dos caracteres de todo text display da árvore — o Discord tem um teto
 * agregado para mensagens V2, análogo aos 6000 chars dos embeds.
 */
export function componentsV2TotalChars(components: readonly ComponentV2[]): number {
  let total = 0;
  visitComponentsV2(components, (node) => {
    if (node.type === 10 && typeof node.content === 'string') total += node.content.length;
  });
  return total;
}

/**
 * Toda URL que a pessoa pode clicar: botões, itens do "⋯" e links no texto
 * (markdown ou soltos), inclusive em item fechado. É a lista do filtro de link sem login, por
 * isso o título e a descrição do item entram também: não foi medido se o Discord os
 * transforma em link, e aqui o erro seguro é listar demais.
 */
export function clickableUrlsV2(components: readonly unknown[]): string[] {
  const urls: string[] = [];
  const fromText = (text: unknown) => {
    if (typeof text === 'string') urls.push(...(text.match(/https?:\/\/[^\s<>()\]]+/gi) ?? []));
  };
  visitComponentsV2(components, (node) => {
    if (node.type === 24 && Array.isArray(node.items)) {
      for (const item of node.items as ({ label?: unknown; description?: unknown } | null)[]) {
        fromText(item?.label);
        fromText(item?.description);
      }
    }
    if (node.type === 10) fromText(node.content);
    if ((node.type === 2 || node.type === 26) && typeof node.url === 'string') urls.push(node.url);
  });
  return urls;
}

/**
 * Componentes como o Discord conta para o teto de 40: todo nó com `type`
 * numérico, aninhados e acessórios incluídos. Itens de galeria, itens do bloco que
 * abre e fecha, grupos do "⋯" e emojis não têm `type`, então ficam de fora — igual à
 * API. O "⋯" conta 1 e cada item dele também (documentação; medido só que 40 passa).
 */
export function countComponentsV2(value: unknown): number {
  if (Array.isArray(value)) return value.reduce<number>((n, v) => n + countComponentsV2(v), 0);
  if (!value || typeof value !== 'object') return 0;
  const self = typeof (value as { type?: unknown }).type === 'number' ? 1 : 0;
  return self + Object.values(value).reduce<number>((n, v) => n + countComponentsV2(v), 0);
}
