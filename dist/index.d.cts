import { z } from 'zod';
export { D as DropConfig, a as DropOption, E as EventDropsConfig, M as MECHANICS, b as Mechanic, O as OUTCOMES, c as Outcome, R as RARITIES, d as Rarity, e as dropOptionSchema, f as dropSchema, g as eventDropsConfigSchema } from './event-drops-mF98E2bI.cjs';

/**
 * Discord hard limits for messages, embeds and components.
 * Derived from embed-generator (merlinfuchs/embed-generator, MIT)
 * and the Discord API docs.
 */
declare const LIMITS: {
    readonly CONTENT_MAX: 2000;
    /** Webhook username override limit (not the regular account username). */
    readonly USERNAME_MAX: 80;
    readonly EMBEDS_MAX: 10;
    readonly EMBED_TITLE_MAX: 256;
    readonly EMBED_DESCRIPTION_MAX: 4096;
    readonly EMBED_FIELDS_MAX: 25;
    readonly EMBED_FIELD_NAME_MAX: 256;
    readonly EMBED_FIELD_VALUE_MAX: 1024;
    readonly EMBED_FOOTER_TEXT_MAX: 2048;
    readonly EMBED_AUTHOR_NAME_MAX: 256;
    readonly EMBED_COLOR_MAX: 16777215;
    /** Sum of title + description + footer.text + author.name + field names/values across ALL embeds. */
    readonly EMBEDS_TOTAL_CHARS_MAX: 6000;
    readonly ACTION_ROWS_MAX: 5;
    readonly ROW_COMPONENTS_MAX: 5;
    readonly BUTTON_LABEL_MAX: 80;
    readonly SELECT_OPTIONS_MAX: 25;
    readonly SELECT_PLACEHOLDER_MAX: 150;
    readonly URL_MAX: 2048;
    /** Message flag `IsComponentsV2` (1 << 15). Imutável depois de enviada. */
    readonly FLAG_COMPONENTS_V2: 32768;
    /** Componentes na raiz de uma mensagem V2 (o teto real é o total abaixo). */
    readonly V2_COMPONENTS_MAX: 40;
    /** Filhos de um container: o próprio container já conta 1 dos 40. */
    readonly V2_CONTAINER_CHILDREN_MAX: 39;
    /** A API recusa section com mais de 3 textos ("between 1 and 3"). */
    readonly V2_SECTION_TEXTS_MAX: 3;
    /**
     * Total de componentes de uma mensagem V2, aninhados e acessórios incluídos
     * (itens de galeria não contam). Conferido na API em 11/11/2026:
     * 41 → COMPONENT_MAX_TOTAL_COMPONENTS_EXCEEDED.
     */
    readonly V2_TOTAL_COMPONENTS_MAX: 40;
    readonly V2_GALLERY_ITEMS_MAX: 10;
    readonly V2_TEXT_DISPLAY_MAX: 4000;
    /** Soma dos text displays de toda a árvore — análogo aos 6000 dos embeds. */
    readonly V2_TOTAL_CHARS_MAX: 4000;
    /** Bloco que abre e fecha (type 24). Conferido na API em 31/12/2026. */
    readonly V2_COLLAPSIBLE_ITEMS_MAX: 10;
    readonly V2_COLLAPSIBLE_LABEL_MAX: 100;
    readonly V2_COLLAPSIBLE_DESCRIPTION_MAX: 100;
    /** Menu "⋯" (type 25): 8 itens somando os grupos; o 9º a API recusa. */
    readonly V2_MENU_ITEMS_MAX: 8;
    readonly V2_MENU_GROUPS_MAX: 8;
    readonly V2_MENU_GROUP_LABEL_MAX: 80;
    readonly V2_MENU_ITEM_LABEL_MAX: 80;
    readonly V2_MENU_ITEM_DESCRIPTION_MAX: 100;
    readonly V2_MENU_ITEM_URL_MAX: 512;
};
type Limits = typeof LIMITS;

/** Variables resolved by the bot at send time and previewed with example values in the editor. */
declare const PLACEHOLDERS: readonly [{
    readonly key: "server";
    readonly token: "{{server}}";
    readonly description: "Nome do servidor";
    readonly example: "Delfus Community";
}, {
    readonly key: "memberCount";
    readonly token: "{{memberCount}}";
    readonly description: "Quantidade de membros do servidor";
    readonly example: "1234";
}, {
    readonly key: "serverIcon";
    readonly token: "{{serverIcon}}";
    readonly description: "URL do ícone do servidor";
    readonly example: "https://cdn.discordapp.com/embed/avatars/0.png";
}, {
    readonly key: "now";
    readonly token: "{{now}}";
    readonly description: "Data e hora do envio";
    readonly example: "<t:1794407400:f>";
}, {
    readonly key: "nowDate";
    readonly token: "{{nowDate}}";
    readonly description: "Data do envio";
    readonly example: "<t:1794407400:D>";
}, {
    readonly key: "nowTime";
    readonly token: "{{nowTime}}";
    readonly description: "Hora do envio";
    readonly example: "<t:1794407400:t>";
}, {
    readonly key: "nowRelative";
    readonly token: "{{nowRelative}}";
    readonly description: "Há quanto tempo foi enviado (ex.: \"há 5 minutos\")";
    readonly example: "<t:1794407400:R>";
}];
/** Estilos de timestamp do Discord (`<t:segundos:estilo>`). */
type TimestampStyle = 't' | 'T' | 'd' | 'D' | 'f' | 'F' | 'R';
/** `<t:segundos:estilo>` — o Discord mostra no fuso e idioma de quem lê. */
declare function discordTimestamp(date: Date | number, style?: TimestampStyle): string;
/** Valores de `{{now}}`, `{{nowDate}}`, `{{nowTime}}` e `{{nowRelative}}` para `date`. */
declare function timePlaceholderValues(date: Date): Record<string, string>;
type PlaceholderKey = (typeof PLACEHOLDERS)[number]['key'];
/** Non-global on purpose: `.test()` with the `g` flag is stateful. */
declare const PLACEHOLDER_PATTERN: RegExp;
declare function containsPlaceholder(text: string): boolean;
/**
 * Deep-resolves placeholders in any JSON-like value. Returns a new value; never mutates.
 * Only plain JSON types are traversed (string, number, boolean, null, plain object, array);
 * class instances (Date, Map, ...) are passed through unchanged.
 * `values` is intentionally open (Record<string, string>): the bot may resolve
 * context-specific placeholders beyond the published PLACEHOLDERS spec.
 */
declare function resolvePlaceholders<T>(value: T, values: Record<string, string>): T;

/**
 * Ported and adapted from embed-generator
 * (https://github.com/merlinfuchs/embed-generator, MIT, Copyright 2023 Merlin Fuchs).
 */

declare const urlSchema: z.ZodString;
declare const embedFieldSchema: z.ZodObject<{
    name: z.ZodString;
    value: z.ZodString;
    inline: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
type EmbedField = z.infer<typeof embedFieldSchema>;
declare const embedSchema: z.ZodObject<{
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    url: z.ZodOptional<z.ZodString>;
    timestamp: z.ZodOptional<z.ZodISODateTime>;
    color: z.ZodOptional<z.ZodNumber>;
    footer: z.ZodOptional<z.ZodObject<{
        text: z.ZodString;
        icon_url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    author: z.ZodOptional<z.ZodObject<{
        name: z.ZodString;
        url: z.ZodOptional<z.ZodString>;
        icon_url: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    image: z.ZodOptional<z.ZodObject<{
        url: z.ZodString;
    }, z.core.$strip>>;
    thumbnail: z.ZodOptional<z.ZodObject<{
        url: z.ZodString;
    }, z.core.$strip>>;
    fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        value: z.ZodString;
        inline: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type Embed = z.infer<typeof embedSchema>;
/** Chars counted by Discord toward the 6000-char total across all embeds. */
declare function embedTotalChars(embed: Embed): number;

/**
 * Ported and adapted from embed-generator
 * (https://github.com/merlinfuchs/embed-generator, MIT, Copyright 2023 Merlin Fuchs).
 *
 * v1 contract: only link buttons (style 5) are accepted inside action rows.
 * Action buttons (styles 1-4) and select menus are fully described here so the
 * shape is stable for the future "actions" feature, but messageSchema rejects them.
 */

declare const emojiSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    name: z.ZodOptional<z.ZodString>;
    animated: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
type Emoji = z.infer<typeof emojiSchema>;
/** The only interactive component enabled in v1. */
declare const linkButtonSchema: z.ZodObject<{
    style: z.ZodLiteral<5>;
    url: z.ZodString;
    type: z.ZodLiteral<2>;
    label: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
type LinkButton = z.infer<typeof linkButtonSchema>;
/** Reserved for the future actions feature — rejected by actionRowSchema in v1. */
declare const actionButtonSchema: z.ZodObject<{
    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
    custom_id: z.ZodString;
    type: z.ZodLiteral<2>;
    label: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
declare const selectOptionSchema: z.ZodObject<{
    label: z.ZodString;
    value: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    default: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/** Reserved for the future actions feature — rejected by actionRowSchema in v1. */
declare const selectMenuSchema: z.ZodObject<{
    type: z.ZodLiteral<3>;
    custom_id: z.ZodString;
    placeholder: z.ZodOptional<z.ZodString>;
    min_values: z.ZodOptional<z.ZodNumber>;
    max_values: z.ZodOptional<z.ZodNumber>;
    options: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        value: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        default: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
declare const componentSchema: z.ZodUnion<readonly [z.ZodObject<{
    style: z.ZodLiteral<5>;
    url: z.ZodString;
    type: z.ZodLiteral<2>;
    label: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
    custom_id: z.ZodString;
    type: z.ZodLiteral<2>;
    label: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<3>;
    custom_id: z.ZodString;
    placeholder: z.ZodOptional<z.ZodString>;
    min_values: z.ZodOptional<z.ZodNumber>;
    max_values: z.ZodOptional<z.ZodNumber>;
    options: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        value: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        default: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>]>;
type MessageComponent = z.infer<typeof componentSchema>;
declare const actionRowSchema: z.ZodObject<{
    type: z.ZodLiteral<1>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
        custom_id: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<3>;
        custom_id: z.ZodString;
        placeholder: z.ZodOptional<z.ZodString>;
        min_values: z.ZodOptional<z.ZodNumber>;
        max_values: z.ZodOptional<z.ZodNumber>;
        options: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            default: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>;
type ActionRow = z.infer<typeof actionRowSchema>;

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

/** `unfurled media item` da API — só a URL importa no nosso uso. */
declare const mediaItemSchema: z.ZodObject<{
    url: z.ZodString;
}, z.core.$strip>;
/** type 10 — bloco de texto markdown. O conteúdo real das mensagens V2. */
declare const textDisplaySchema: z.ZodObject<{
    type: z.ZodLiteral<10>;
    content: z.ZodString;
}, z.core.$strip>;
/** type 11 — imagem pequena, só como acessório de uma section. */
declare const thumbnailSchema: z.ZodObject<{
    type: z.ZodLiteral<11>;
    media: z.ZodObject<{
        url: z.ZodString;
    }, z.core.$strip>;
    description: z.ZodOptional<z.ZodString>;
    spoiler: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
/** type 14 — espaçador, com ou sem linha divisória. */
declare const separatorSchema: z.ZodObject<{
    type: z.ZodLiteral<14>;
    divider: z.ZodOptional<z.ZodBoolean>;
    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
}, z.core.$strip>;
/** type 12 — grade de imagens. */
declare const mediaGallerySchema: z.ZodObject<{
    type: z.ZodLiteral<12>;
    items: z.ZodArray<z.ZodObject<{
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * type 26 — item do menu "⋯". Só link: ação usa o link reservado (`ACTION_SLOT_URL` + id do
 * componente), que o bot troca ao enviar. `custom_id` é recusado, e não só descartado, para
 * nenhum identificador de outra parte do bot entrar por uma mensagem montada no painel.
 */
declare const menuActionItemSchema: z.ZodObject<{
    type: z.ZodLiteral<26>;
    style: z.ZodLiteral<3>;
    label: z.ZodString;
    url: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    custom_id: z.ZodOptional<z.ZodNever>;
}, z.core.$strip>;
/** type 25 — menu "⋯": ações e links atrás de um botão, em grupos. */
declare const overflowMenuSchema: z.ZodObject<{
    type: z.ZodLiteral<25>;
    groups: z.ZodArray<z.ZodObject<{
        label: z.ZodOptional<z.ZodString>;
        components: z.ZodArray<z.ZodObject<{
            type: z.ZodLiteral<26>;
            style: z.ZodLiteral<3>;
            label: z.ZodString;
            url: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
            custom_id: z.ZodOptional<z.ZodNever>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/**
 * type 1 numa mensagem em blocos: os botões de link de sempre e, ocupando uma das 5 vagas,
 * o "⋯". A linha da mensagem clássica (`actionRowSchema`) não aceita o "⋯".
 */
declare const actionRowV2Schema: z.ZodObject<{
    type: z.ZodLiteral<1>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
        custom_id: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<3>;
        custom_id: z.ZodString;
        placeholder: z.ZodOptional<z.ZodString>;
        min_values: z.ZodOptional<z.ZodNumber>;
        max_values: z.ZodOptional<z.ZodNumber>;
        options: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            default: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>;
/** type 9 — texto com um acessório à direita (thumbnail, botão ou "⋯"). */
declare const sectionSchema: z.ZodObject<{
    type: z.ZodLiteral<9>;
    components: z.ZodArray<z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>>;
    accessory: z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<11>;
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
        size: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>;
}, z.core.$strip>;
/** O que cabe dentro de um item do bloco que abre e fecha: nem cartão, nem outro bloco desses. */
declare const collapsibleSubComponentSchema: z.ZodUnion<readonly [z.ZodObject<{
    type: z.ZodLiteral<10>;
    content: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<9>;
    components: z.ZodArray<z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>>;
    accessory: z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<11>;
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
        size: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<14>;
    divider: z.ZodOptional<z.ZodBoolean>;
    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<12>;
    items: z.ZodArray<z.ZodObject<{
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<1>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
        custom_id: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<3>;
        custom_id: z.ZodString;
        placeholder: z.ZodOptional<z.ZodString>;
        min_values: z.ZodOptional<z.ZodNumber>;
        max_values: z.ZodOptional<z.ZodNumber>;
        options: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            default: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>]>;
declare const collapsibleItemSchema: z.ZodObject<{
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    expanded: z.ZodOptional<z.ZodBoolean>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<9>;
        components: z.ZodArray<z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>>;
        accessory: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<11>;
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<14>;
        divider: z.ZodOptional<z.ZodBoolean>;
        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<12>;
        items: z.ZodArray<z.ZodObject<{
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<1>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
            custom_id: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<3>;
            custom_id: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            min_values: z.ZodOptional<z.ZodNumber>;
            max_values: z.ZodOptional<z.ZodNumber>;
            options: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                default: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>;
/** type 24 — bloco que abre e fecha. Na raiz ou no cartão. */
declare const collapsibleSchema: z.ZodObject<{
    type: z.ZodLiteral<24>;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        expanded: z.ZodOptional<z.ZodBoolean>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
/** Tudo que pode viver dentro de um container (type 17). */
declare const containerSubComponentSchema: z.ZodUnion<readonly [z.ZodObject<{
    type: z.ZodLiteral<10>;
    content: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<9>;
    components: z.ZodArray<z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>>;
    accessory: z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<11>;
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
        size: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<14>;
    divider: z.ZodOptional<z.ZodBoolean>;
    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<12>;
    items: z.ZodArray<z.ZodObject<{
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<1>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
        custom_id: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<3>;
        custom_id: z.ZodString;
        placeholder: z.ZodOptional<z.ZodString>;
        min_values: z.ZodOptional<z.ZodNumber>;
        max_values: z.ZodOptional<z.ZodNumber>;
        options: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            default: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<24>;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        expanded: z.ZodOptional<z.ZodBoolean>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>>;
}, z.core.$strip>]>;
/** type 17 — cartão com barra colorida à esquerda. O "embed" do V2. */
declare const containerSchema: z.ZodObject<{
    type: z.ZodLiteral<17>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<9>;
        components: z.ZodArray<z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>>;
        accessory: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<11>;
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<14>;
        divider: z.ZodOptional<z.ZodBoolean>;
        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<12>;
        items: z.ZodArray<z.ZodObject<{
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<1>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
            custom_id: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<3>;
            custom_id: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            min_values: z.ZodOptional<z.ZodNumber>;
            max_values: z.ZodOptional<z.ZodNumber>;
            options: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                default: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<24>;
        items: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            expanded: z.ZodOptional<z.ZodBoolean>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<9>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>>;
                accessory: z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<11>;
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                    size: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<14>;
                divider: z.ZodOptional<z.ZodBoolean>;
                spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<12>;
                items: z.ZodArray<z.ZodObject<{
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<1>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                    custom_id: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<3>;
                    custom_id: z.ZodString;
                    placeholder: z.ZodOptional<z.ZodString>;
                    min_values: z.ZodOptional<z.ZodNumber>;
                    max_values: z.ZodOptional<z.ZodNumber>;
                    options: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        value: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        default: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
    accent_color: z.ZodOptional<z.ZodNumber>;
    spoiler: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
/** Componentes aceitos na raiz de uma mensagem V2. */
declare const componentV2Schema: z.ZodUnion<readonly [z.ZodObject<{
    type: z.ZodLiteral<17>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<9>;
        components: z.ZodArray<z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>>;
        accessory: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<11>;
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<14>;
        divider: z.ZodOptional<z.ZodBoolean>;
        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<12>;
        items: z.ZodArray<z.ZodObject<{
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<1>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
            custom_id: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<3>;
            custom_id: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            min_values: z.ZodOptional<z.ZodNumber>;
            max_values: z.ZodOptional<z.ZodNumber>;
            options: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                default: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<24>;
        items: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            expanded: z.ZodOptional<z.ZodBoolean>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<9>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>>;
                accessory: z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<11>;
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                    size: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<14>;
                divider: z.ZodOptional<z.ZodBoolean>;
                spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<12>;
                items: z.ZodArray<z.ZodObject<{
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<1>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                    custom_id: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<3>;
                    custom_id: z.ZodString;
                    placeholder: z.ZodOptional<z.ZodString>;
                    min_values: z.ZodOptional<z.ZodNumber>;
                    max_values: z.ZodOptional<z.ZodNumber>;
                    options: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        value: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        default: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
    accent_color: z.ZodOptional<z.ZodNumber>;
    spoiler: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<10>;
    content: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<9>;
    components: z.ZodArray<z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>>;
    accessory: z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<11>;
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
        size: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<14>;
    divider: z.ZodOptional<z.ZodBoolean>;
    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<12>;
    items: z.ZodArray<z.ZodObject<{
        media: z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>;
        description: z.ZodOptional<z.ZodString>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<1>;
    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        style: z.ZodLiteral<5>;
        url: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
        custom_id: z.ZodString;
        type: z.ZodLiteral<2>;
        label: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<3>;
        custom_id: z.ZodString;
        placeholder: z.ZodOptional<z.ZodString>;
        min_values: z.ZodOptional<z.ZodNumber>;
        max_values: z.ZodOptional<z.ZodNumber>;
        options: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            value: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            default: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<25>;
        groups: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<26>;
                style: z.ZodLiteral<3>;
                label: z.ZodString;
                url: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
                custom_id: z.ZodOptional<z.ZodNever>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<24>;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        expanded: z.ZodOptional<z.ZodBoolean>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>>;
}, z.core.$strip>]>;
type MediaItem = z.infer<typeof mediaItemSchema>;
type TextDisplay = z.infer<typeof textDisplaySchema>;
type Thumbnail = z.infer<typeof thumbnailSchema>;
type Separator = z.infer<typeof separatorSchema>;
type MediaGallery = z.infer<typeof mediaGallerySchema>;
type Section = z.infer<typeof sectionSchema>;
type MenuActionItem = z.infer<typeof menuActionItemSchema>;
type OverflowMenu = z.infer<typeof overflowMenuSchema>;
type ActionRowV2 = z.infer<typeof actionRowV2Schema>;
type CollapsibleItem = z.infer<typeof collapsibleItemSchema>;
type Collapsible = z.infer<typeof collapsibleSchema>;
type Container = z.infer<typeof containerSchema>;
type ComponentV2 = z.infer<typeof componentV2Schema>;
/** `true` se o componente é V2 (qualquer coisa que não seja action row). */
declare function isComponentV2(component: {
    type: number;
}): boolean;
/**
 * Soma dos caracteres de todo text display da árvore — o Discord tem um teto
 * agregado para mensagens V2, análogo aos 6000 chars dos embeds.
 */
declare function componentsV2TotalChars(components: readonly ComponentV2[]): number;
/**
 * Toda URL que a pessoa pode clicar: botões, itens do "⋯" e links no texto
 * (markdown ou soltos), inclusive em item fechado. É a lista do filtro de link sem login, por
 * isso o título e a descrição do item entram também: não foi medido se o Discord os
 * transforma em link, e aqui o erro seguro é listar demais.
 */
declare function clickableUrlsV2(components: readonly unknown[]): string[];
/**
 * Componentes como o Discord conta para o teto de 40: todo nó com `type`
 * numérico, aninhados e acessórios incluídos. Itens de galeria, itens do bloco que
 * abre e fecha, grupos do "⋯" e emojis não têm `type`, então ficam de fora — igual à
 * API. O "⋯" conta 1 e cada item dele também (documentação; medido só que 40 passa).
 */
declare function countComponentsV2(value: unknown): number;

/**
 * O percurso único da árvore de blocos (0.22.0). Tudo que lê ou troca nó passa por aqui:
 * soma de caracteres, links clicáveis, lugares de ação e a troca de lugares no bot. Quem
 * percorre à mão não enxerga os itens do bloco que abre e fecha nem os grupos do "⋯".
 */
/** Um nó da árvore: qualquer objeto com `type` numérico, validado ou não. */
interface ComponentNodeV2 {
    readonly type: number;
    readonly [key: string]: unknown;
}
/** Caminho do nó na árvore original, no formato do `path` do zod. */
type ComponentPathV2 = readonly (string | number)[];
/**
 * Nada = mantém o nó e segue para os filhos. Uma lista = fica no lugar do nó (`[]` apaga);
 * o que entra não é visitado, nem os filhos do que saiu.
 */
type ComponentVisitorV2 = (node: ComponentNodeV2, path: ComponentPathV2) => readonly unknown[] | undefined | void;
/**
 * Visita todos os nós na ordem da tela (o pai antes dos filhos) e devolve a árvore com as
 * trocas; a original não muda. Quem só lê ignora o retorno.
 *
 * O que fica sem filho some junto, porque o Discord recusa: linha, cartão, item, bloco,
 * grupo e "⋯". Texto que perde o item ao lado vira só os textos dele.
 */
declare function visitComponentsV2(nodes: readonly unknown[], visit: ComponentVisitorV2, path?: ComponentPathV2): unknown[];

/**
 * Ported and adapted from embed-generator
 * (https://github.com/merlinfuchs/embed-generator, MIT, Copyright 2023 Merlin Fuchs).
 */

declare const usernameSchema: z.ZodString;
declare const allowedMentionsSchema: z.ZodObject<{
    parse: z.ZodOptional<z.ZodArray<z.ZodEnum<{
        everyone: "everyone";
        users: "users";
        roles: "roles";
    }>>>;
    users: z.ZodOptional<z.ZodArray<z.ZodString>>;
    roles: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
type AllowedMentions = z.infer<typeof allowedMentionsSchema>;
declare const messageSchema: z.ZodObject<{
    content: z.ZodOptional<z.ZodString>;
    tts: z.ZodOptional<z.ZodBoolean>;
    username: z.ZodOptional<z.ZodString>;
    avatar_url: z.ZodOptional<z.ZodString>;
    embeds: z.ZodOptional<z.ZodArray<z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
        timestamp: z.ZodOptional<z.ZodISODateTime>;
        color: z.ZodOptional<z.ZodNumber>;
        footer: z.ZodOptional<z.ZodObject<{
            text: z.ZodString;
            icon_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        author: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            icon_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        image: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>>;
        thumbnail: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>>;
        fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            inline: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    components: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<1>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
            custom_id: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<3>;
            custom_id: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            min_values: z.ZodOptional<z.ZodNumber>;
            max_values: z.ZodOptional<z.ZodNumber>;
            options: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                default: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>, z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<17>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<24>;
            items: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                expanded: z.ZodOptional<z.ZodBoolean>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<9>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<10>;
                        content: z.ZodString;
                    }, z.core.$strip>>;
                    accessory: z.ZodUnion<readonly [z.ZodObject<{
                        type: z.ZodLiteral<11>;
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                        size: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<14>;
                    divider: z.ZodOptional<z.ZodBoolean>;
                    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<12>;
                    items: z.ZodArray<z.ZodObject<{
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<1>;
                    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                        custom_id: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<3>;
                        custom_id: z.ZodString;
                        placeholder: z.ZodOptional<z.ZodString>;
                        min_values: z.ZodOptional<z.ZodNumber>;
                        max_values: z.ZodOptional<z.ZodNumber>;
                        options: z.ZodArray<z.ZodObject<{
                            label: z.ZodString;
                            value: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            default: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
        accent_color: z.ZodOptional<z.ZodNumber>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<9>;
        components: z.ZodArray<z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>>;
        accessory: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<11>;
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<14>;
        divider: z.ZodOptional<z.ZodBoolean>;
        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<12>;
        items: z.ZodArray<z.ZodObject<{
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<1>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
            custom_id: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<3>;
            custom_id: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            min_values: z.ZodOptional<z.ZodNumber>;
            max_values: z.ZodOptional<z.ZodNumber>;
            options: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                default: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<24>;
        items: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            expanded: z.ZodOptional<z.ZodBoolean>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<9>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>>;
                accessory: z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<11>;
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                    size: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<14>;
                divider: z.ZodOptional<z.ZodBoolean>;
                spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<12>;
                items: z.ZodArray<z.ZodObject<{
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<1>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                    custom_id: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<3>;
                    custom_id: z.ZodString;
                    placeholder: z.ZodOptional<z.ZodString>;
                    min_values: z.ZodOptional<z.ZodNumber>;
                    max_values: z.ZodOptional<z.ZodNumber>;
                    options: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        value: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        default: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>]>>>;
    flags: z.ZodOptional<z.ZodNumber>;
    allowed_mentions: z.ZodOptional<z.ZodObject<{
        parse: z.ZodOptional<z.ZodArray<z.ZodEnum<{
            everyone: "everyone";
            users: "users";
            roles: "roles";
        }>>>;
        users: z.ZodOptional<z.ZodArray<z.ZodString>>;
        roles: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
type Message = z.infer<typeof messageSchema>;

declare const snowflakeSchema: z.ZodString;

declare const ERROR_CODES: readonly ["INVALID_PAYLOAD", "CHANNEL_NOT_FOUND", "MISSING_PERMISSIONS", "MESSAGE_DELETED", "WEBHOOK_CREATE_FAILED", "DISCORD_API_ERROR"];
type SendErrorCode = (typeof ERROR_CODES)[number];
declare const sendErrorSchema: z.ZodObject<{
    code: z.ZodEnum<{
        INVALID_PAYLOAD: "INVALID_PAYLOAD";
        CHANNEL_NOT_FOUND: "CHANNEL_NOT_FOUND";
        MISSING_PERMISSIONS: "MISSING_PERMISSIONS";
        MESSAGE_DELETED: "MESSAGE_DELETED";
        WEBHOOK_CREATE_FAILED: "WEBHOOK_CREATE_FAILED";
        DISCORD_API_ERROR: "DISCORD_API_ERROR";
    }>;
    message: z.ZodString;
    issues: z.ZodOptional<z.ZodArray<z.ZodUnknown>>;
}, z.core.$strip>;
declare const sendMessageRequestSchema: z.ZodObject<{
    mode: z.ZodEnum<{
        bot: "bot";
        webhook: "webhook";
    }>;
    channelId: z.ZodString;
    messageId: z.ZodOptional<z.ZodString>;
    webhookId: z.ZodOptional<z.ZodString>;
    data: z.ZodObject<{
        content: z.ZodOptional<z.ZodString>;
        tts: z.ZodOptional<z.ZodBoolean>;
        username: z.ZodOptional<z.ZodString>;
        avatar_url: z.ZodOptional<z.ZodString>;
        embeds: z.ZodOptional<z.ZodArray<z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodISODateTime>;
            color: z.ZodOptional<z.ZodNumber>;
            footer: z.ZodOptional<z.ZodObject<{
                text: z.ZodString;
                icon_url: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            author: z.ZodOptional<z.ZodObject<{
                name: z.ZodString;
                url: z.ZodOptional<z.ZodString>;
                icon_url: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            image: z.ZodOptional<z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>>;
            thumbnail: z.ZodOptional<z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>>;
            fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
                inline: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        components: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>, z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<17>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<9>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>>;
                accessory: z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<11>;
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                    size: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<14>;
                divider: z.ZodOptional<z.ZodBoolean>;
                spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<12>;
                items: z.ZodArray<z.ZodObject<{
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<1>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                    custom_id: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<3>;
                    custom_id: z.ZodString;
                    placeholder: z.ZodOptional<z.ZodString>;
                    min_values: z.ZodOptional<z.ZodNumber>;
                    max_values: z.ZodOptional<z.ZodNumber>;
                    options: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        value: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        default: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<24>;
                items: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    expanded: z.ZodOptional<z.ZodBoolean>;
                    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        type: z.ZodLiteral<10>;
                        content: z.ZodString;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<9>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<10>;
                            content: z.ZodString;
                        }, z.core.$strip>>;
                        accessory: z.ZodUnion<readonly [z.ZodObject<{
                            type: z.ZodLiteral<11>;
                            media: z.ZodObject<{
                                url: z.ZodString;
                            }, z.core.$strip>;
                            description: z.ZodOptional<z.ZodString>;
                            spoiler: z.ZodOptional<z.ZodBoolean>;
                            size: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strip>, z.ZodObject<{
                            style: z.ZodLiteral<5>;
                            url: z.ZodString;
                            type: z.ZodLiteral<2>;
                            label: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>, z.ZodObject<{
                            type: z.ZodLiteral<25>;
                            groups: z.ZodArray<z.ZodObject<{
                                label: z.ZodOptional<z.ZodString>;
                                components: z.ZodArray<z.ZodObject<{
                                    type: z.ZodLiteral<26>;
                                    style: z.ZodLiteral<3>;
                                    label: z.ZodString;
                                    url: z.ZodString;
                                    description: z.ZodOptional<z.ZodString>;
                                    emoji: z.ZodOptional<z.ZodObject<{
                                        id: z.ZodOptional<z.ZodString>;
                                        name: z.ZodOptional<z.ZodString>;
                                        animated: z.ZodOptional<z.ZodBoolean>;
                                    }, z.core.$strip>>;
                                    disabled: z.ZodOptional<z.ZodBoolean>;
                                    custom_id: z.ZodOptional<z.ZodNever>;
                                }, z.core.$strip>>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>]>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<14>;
                        divider: z.ZodOptional<z.ZodBoolean>;
                        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<12>;
                        items: z.ZodArray<z.ZodObject<{
                            media: z.ZodObject<{
                                url: z.ZodString;
                            }, z.core.$strip>;
                            description: z.ZodOptional<z.ZodString>;
                            spoiler: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<1>;
                        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            style: z.ZodLiteral<5>;
                            url: z.ZodString;
                            type: z.ZodLiteral<2>;
                            label: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>, z.ZodObject<{
                            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                            custom_id: z.ZodString;
                            type: z.ZodLiteral<2>;
                            label: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>, z.ZodObject<{
                            type: z.ZodLiteral<3>;
                            custom_id: z.ZodString;
                            placeholder: z.ZodOptional<z.ZodString>;
                            min_values: z.ZodOptional<z.ZodNumber>;
                            max_values: z.ZodOptional<z.ZodNumber>;
                            options: z.ZodArray<z.ZodObject<{
                                label: z.ZodString;
                                value: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                default: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>, z.ZodObject<{
                            type: z.ZodLiteral<25>;
                            groups: z.ZodArray<z.ZodObject<{
                                label: z.ZodOptional<z.ZodString>;
                                components: z.ZodArray<z.ZodObject<{
                                    type: z.ZodLiteral<26>;
                                    style: z.ZodLiteral<3>;
                                    label: z.ZodString;
                                    url: z.ZodString;
                                    description: z.ZodOptional<z.ZodString>;
                                    emoji: z.ZodOptional<z.ZodObject<{
                                        id: z.ZodOptional<z.ZodString>;
                                        name: z.ZodOptional<z.ZodString>;
                                        animated: z.ZodOptional<z.ZodBoolean>;
                                    }, z.core.$strip>>;
                                    disabled: z.ZodOptional<z.ZodBoolean>;
                                    custom_id: z.ZodOptional<z.ZodNever>;
                                }, z.core.$strip>>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
            accent_color: z.ZodOptional<z.ZodNumber>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<24>;
            items: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                expanded: z.ZodOptional<z.ZodBoolean>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<9>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<10>;
                        content: z.ZodString;
                    }, z.core.$strip>>;
                    accessory: z.ZodUnion<readonly [z.ZodObject<{
                        type: z.ZodLiteral<11>;
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                        size: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<14>;
                    divider: z.ZodOptional<z.ZodBoolean>;
                    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<12>;
                    items: z.ZodArray<z.ZodObject<{
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<1>;
                    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                        custom_id: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<3>;
                        custom_id: z.ZodString;
                        placeholder: z.ZodOptional<z.ZodString>;
                        min_values: z.ZodOptional<z.ZodNumber>;
                        max_values: z.ZodOptional<z.ZodNumber>;
                        options: z.ZodArray<z.ZodObject<{
                            label: z.ZodString;
                            value: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            default: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>]>>>;
        flags: z.ZodOptional<z.ZodNumber>;
        allowed_mentions: z.ZodOptional<z.ZodObject<{
            parse: z.ZodOptional<z.ZodArray<z.ZodEnum<{
                everyone: "everyone";
                users: "users";
                roles: "roles";
            }>>>;
            users: z.ZodOptional<z.ZodArray<z.ZodString>>;
            roles: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
}, z.core.$strip>;
type SendMessageRequest = z.infer<typeof sendMessageRequestSchema>;
declare const sendMessageResponseSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    ok: z.ZodLiteral<true>;
    messageId: z.ZodString;
    channelId: z.ZodString;
    webhookId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    ok: z.ZodLiteral<false>;
    error: z.ZodObject<{
        code: z.ZodEnum<{
            INVALID_PAYLOAD: "INVALID_PAYLOAD";
            CHANNEL_NOT_FOUND: "CHANNEL_NOT_FOUND";
            MISSING_PERMISSIONS: "MISSING_PERMISSIONS";
            MESSAGE_DELETED: "MESSAGE_DELETED";
            WEBHOOK_CREATE_FAILED: "WEBHOOK_CREATE_FAILED";
            DISCORD_API_ERROR: "DISCORD_API_ERROR";
        }>;
        message: z.ZodString;
        issues: z.ZodOptional<z.ZodArray<z.ZodUnknown>>;
    }, z.core.$strip>;
}, z.core.$strip>], "ok">;
type SendMessageResponse = z.infer<typeof sendMessageResponseSchema>;

/**
 * Painéis interativos (SP2). Config persistida em `GuildConfig.interactivePanels`
 * (Json): o bot lê e executa, o painel web escreve. Cada componente carrega UMA
 * ação + um gate de permissão opcional (sem action-sets — ver spec SP2).
 */

/** Mensagem enviada por DM ao perder a tag: texto ou mensagem do criador (embed). */
declare const tagLossDmSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"text">;
    text: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"saved_message">;
    savedMessageId: z.ZodString;
}, z.core.$strip>], "kind">;
/**
 * Quem pode usar o componente. Condições somam (E): cargos permitidos e/ou
 * exigir a tag do servidor ativa no perfil (primary guild do Discord).
 * Precisa de pelo menos uma condição.
 */
declare const panelGateSchema: z.ZodObject<{
    allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
    requireServerTag: z.ZodOptional<z.ZodBoolean>;
    tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"text">;
        text: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_message">;
        savedMessageId: z.ZodString;
    }, z.core.$strip>], "kind">>;
    denyMessage: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Teto de cargos que uma ação de cargo tira ao dar (troca: dá A, tira B). */
declare const ROLE_ACTION_REMOVE_MAX = 5;
/**
 * Abre um formulário (0.16.0). O formulário é entidade própria em
 * `settings.forms` (ver `schema/forms.ts`); o botão ou a opção só aponta para ele.
 */
declare const formActionSchema: z.ZodObject<{
    kind: z.ZodLiteral<"form">;
    formId: z.ZodString;
}, z.core.$strip>;
declare const panelActionSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    kind: z.ZodLiteral<"reply_text">;
    text: z.ZodString;
    ephemeral: z.ZodDefault<z.ZodBoolean>;
    dm: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"role">;
    roleId: z.ZodString;
    mode: z.ZodDefault<z.ZodEnum<{
        toggle: "toggle";
        add: "add";
        remove: "remove";
    }>>;
    exclusive: z.ZodOptional<z.ZodBoolean>;
    messageOnAdd: z.ZodOptional<z.ZodString>;
    messageOnRemove: z.ZodOptional<z.ZodString>;
    removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"saved_msg">;
    customResponseId: z.ZodString;
    ephemeral: z.ZodDefault<z.ZodBoolean>;
    dm: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"saved_message">;
    savedMessageId: z.ZodString;
    ephemeral: z.ZodDefault<z.ZodBoolean>;
    dm: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"ticket_open">;
    categoryId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    kind: z.ZodLiteral<"form">;
    formId: z.ZodString;
}, z.core.$strip>], "kind">;
declare const panelButtonSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"button">;
    label: z.ZodString;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    style: z.ZodDefault<z.ZodEnum<{
        success: "success";
        primary: "primary";
        secondary: "secondary";
        danger: "danger";
    }>>;
    gate: z.ZodOptional<z.ZodObject<{
        allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
        requireServerTag: z.ZodOptional<z.ZodBoolean>;
        tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"text">;
            text: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_message">;
            savedMessageId: z.ZodString;
        }, z.core.$strip>], "kind">>;
        denyMessage: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    action: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"reply_text">;
        text: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"role">;
        roleId: z.ZodString;
        mode: z.ZodDefault<z.ZodEnum<{
            toggle: "toggle";
            add: "add";
            remove: "remove";
        }>>;
        exclusive: z.ZodOptional<z.ZodBoolean>;
        messageOnAdd: z.ZodOptional<z.ZodString>;
        messageOnRemove: z.ZodOptional<z.ZodString>;
        removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_msg">;
        customResponseId: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_message">;
        savedMessageId: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"ticket_open">;
        categoryId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"form">;
        formId: z.ZodString;
    }, z.core.$strip>], "kind">;
}, z.core.$strip>;
declare const panelSelectOptionSchema: z.ZodObject<{
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    gate: z.ZodOptional<z.ZodObject<{
        allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
        requireServerTag: z.ZodOptional<z.ZodBoolean>;
        tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"text">;
            text: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_message">;
            savedMessageId: z.ZodString;
        }, z.core.$strip>], "kind">>;
        denyMessage: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    action: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"reply_text">;
        text: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"role">;
        roleId: z.ZodString;
        mode: z.ZodDefault<z.ZodEnum<{
            toggle: "toggle";
            add: "add";
            remove: "remove";
        }>>;
        exclusive: z.ZodOptional<z.ZodBoolean>;
        messageOnAdd: z.ZodOptional<z.ZodString>;
        messageOnRemove: z.ZodOptional<z.ZodString>;
        removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_msg">;
        customResponseId: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_message">;
        savedMessageId: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"ticket_open">;
        categoryId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"form">;
        formId: z.ZodString;
    }, z.core.$strip>], "kind">;
}, z.core.$strip>;
declare const panelSelectSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"select">;
    placeholder: z.ZodOptional<z.ZodString>;
    clearAfterUse: z.ZodOptional<z.ZodBoolean>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        gate: z.ZodOptional<z.ZodObject<{
            allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
            requireServerTag: z.ZodOptional<z.ZodBoolean>;
            tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"text">;
                text: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_message">;
                savedMessageId: z.ZodString;
            }, z.core.$strip>], "kind">>;
            denyMessage: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        action: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"reply_text">;
            text: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"role">;
            roleId: z.ZodString;
            mode: z.ZodDefault<z.ZodEnum<{
                toggle: "toggle";
                add: "add";
                remove: "remove";
            }>>;
            exclusive: z.ZodOptional<z.ZodBoolean>;
            messageOnAdd: z.ZodOptional<z.ZodString>;
            messageOnRemove: z.ZodOptional<z.ZodString>;
            removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_msg">;
            customResponseId: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_message">;
            savedMessageId: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"ticket_open">;
            categoryId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"form">;
            formId: z.ZodString;
        }, z.core.$strip>], "kind">;
    }, z.core.$strip>>;
}, z.core.$strip>;
declare const panelComponentSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"button">;
    label: z.ZodString;
    emoji: z.ZodOptional<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        name: z.ZodOptional<z.ZodString>;
        animated: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    style: z.ZodDefault<z.ZodEnum<{
        success: "success";
        primary: "primary";
        secondary: "secondary";
        danger: "danger";
    }>>;
    gate: z.ZodOptional<z.ZodObject<{
        allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
        requireServerTag: z.ZodOptional<z.ZodBoolean>;
        tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"text">;
            text: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_message">;
            savedMessageId: z.ZodString;
        }, z.core.$strip>], "kind">>;
        denyMessage: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    action: z.ZodDiscriminatedUnion<[z.ZodObject<{
        kind: z.ZodLiteral<"reply_text">;
        text: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"role">;
        roleId: z.ZodString;
        mode: z.ZodDefault<z.ZodEnum<{
            toggle: "toggle";
            add: "add";
            remove: "remove";
        }>>;
        exclusive: z.ZodOptional<z.ZodBoolean>;
        messageOnAdd: z.ZodOptional<z.ZodString>;
        messageOnRemove: z.ZodOptional<z.ZodString>;
        removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_msg">;
        customResponseId: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"saved_message">;
        savedMessageId: z.ZodString;
        ephemeral: z.ZodDefault<z.ZodBoolean>;
        dm: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"ticket_open">;
        categoryId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        kind: z.ZodLiteral<"form">;
        formId: z.ZodString;
    }, z.core.$strip>], "kind">;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"select">;
    placeholder: z.ZodOptional<z.ZodString>;
    clearAfterUse: z.ZodOptional<z.ZodBoolean>;
    options: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        gate: z.ZodOptional<z.ZodObject<{
            allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
            requireServerTag: z.ZodOptional<z.ZodBoolean>;
            tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"text">;
                text: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_message">;
                savedMessageId: z.ZodString;
            }, z.core.$strip>], "kind">>;
            denyMessage: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        action: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"reply_text">;
            text: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"role">;
            roleId: z.ZodString;
            mode: z.ZodDefault<z.ZodEnum<{
                toggle: "toggle";
                add: "add";
                remove: "remove";
            }>>;
            exclusive: z.ZodOptional<z.ZodBoolean>;
            messageOnAdd: z.ZodOptional<z.ZodString>;
            messageOnRemove: z.ZodOptional<z.ZodString>;
            removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_msg">;
            customResponseId: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_message">;
            savedMessageId: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"ticket_open">;
            categoryId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"form">;
            formId: z.ZodString;
        }, z.core.$strip>], "kind">;
    }, z.core.$strip>>;
}, z.core.$strip>], "type">;
/**
 * Quantas linhas as automações ocupam no deploy — espelha o bot: botões
 * seguidos agrupam de 5 em 5 e cada menu ocupa a sua linha (e fecha o grupo
 * de botões anterior, então a ordem importa).
 */
declare function countPanelAutomationRows(components: {
    type: 'button' | 'select';
}[]): number;
/** Componentes que as automações somam no teto de 40: linhas + cada botão/menu. */
declare function countPanelAutomationComponents(components: {
    type: 'button' | 'select';
}[]): number;
/**
 * Lugar de um botão/menu com ação dentro dos blocos: link para este endereço
 * com o id do componente (o bot troca pelo de verdade no envio).
 */
declare const ACTION_SLOT_URL = "https://delfus.app/acao/";
/** Id do componente se o nó for um lugar (botão de link ou item do "⋯"); senão null. */
declare function actionSlotId(node: unknown): string | null;
/** Ids dos componentes que já têm lugar na árvore V2, em qualquer nível e na ordem da tela. */
declare function actionSlotIds(tree: readonly unknown[]): Set<string>;
declare const interactivePanelSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    enabled: z.ZodDefault<z.ZodBoolean>;
    channelId: z.ZodOptional<z.ZodString>;
    messageId: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodString>;
    embed: z.ZodOptional<z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
        timestamp: z.ZodOptional<z.ZodISODateTime>;
        color: z.ZodOptional<z.ZodNumber>;
        footer: z.ZodOptional<z.ZodObject<{
            text: z.ZodString;
            icon_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        author: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            icon_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        image: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>>;
        thumbnail: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>>;
        fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            inline: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    embeds: z.ZodOptional<z.ZodArray<z.ZodObject<{
        title: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        url: z.ZodOptional<z.ZodString>;
        timestamp: z.ZodOptional<z.ZodISODateTime>;
        color: z.ZodOptional<z.ZodNumber>;
        footer: z.ZodOptional<z.ZodObject<{
            text: z.ZodString;
            icon_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        author: z.ZodOptional<z.ZodObject<{
            name: z.ZodString;
            url: z.ZodOptional<z.ZodString>;
            icon_url: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        image: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>>;
        thumbnail: z.ZodOptional<z.ZodObject<{
            url: z.ZodString;
        }, z.core.$strip>>;
        fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
            name: z.ZodString;
            value: z.ZodString;
            inline: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>>;
    componentsV2: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
        type: z.ZodLiteral<17>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<24>;
            items: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                expanded: z.ZodOptional<z.ZodBoolean>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<9>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<10>;
                        content: z.ZodString;
                    }, z.core.$strip>>;
                    accessory: z.ZodUnion<readonly [z.ZodObject<{
                        type: z.ZodLiteral<11>;
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                        size: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<14>;
                    divider: z.ZodOptional<z.ZodBoolean>;
                    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<12>;
                    items: z.ZodArray<z.ZodObject<{
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<1>;
                    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                        custom_id: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<3>;
                        custom_id: z.ZodString;
                        placeholder: z.ZodOptional<z.ZodString>;
                        min_values: z.ZodOptional<z.ZodNumber>;
                        max_values: z.ZodOptional<z.ZodNumber>;
                        options: z.ZodArray<z.ZodObject<{
                            label: z.ZodString;
                            value: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            default: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
        accent_color: z.ZodOptional<z.ZodNumber>;
        spoiler: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<10>;
        content: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<9>;
        components: z.ZodArray<z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>>;
        accessory: z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<11>;
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
            size: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<14>;
        divider: z.ZodOptional<z.ZodBoolean>;
        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<12>;
        items: z.ZodArray<z.ZodObject<{
            media: z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>;
            description: z.ZodOptional<z.ZodString>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<1>;
        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            style: z.ZodLiteral<5>;
            url: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
            custom_id: z.ZodString;
            type: z.ZodLiteral<2>;
            label: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<3>;
            custom_id: z.ZodString;
            placeholder: z.ZodOptional<z.ZodString>;
            min_values: z.ZodOptional<z.ZodNumber>;
            max_values: z.ZodOptional<z.ZodNumber>;
            options: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                value: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                default: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<25>;
            groups: z.ZodArray<z.ZodObject<{
                label: z.ZodOptional<z.ZodString>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<26>;
                    style: z.ZodLiteral<3>;
                    label: z.ZodString;
                    url: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                    custom_id: z.ZodOptional<z.ZodNever>;
                }, z.core.$strip>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<24>;
        items: z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            expanded: z.ZodOptional<z.ZodBoolean>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<9>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>>;
                accessory: z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<11>;
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                    size: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<14>;
                divider: z.ZodOptional<z.ZodBoolean>;
                spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<12>;
                items: z.ZodArray<z.ZodObject<{
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<1>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                    custom_id: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<3>;
                    custom_id: z.ZodString;
                    placeholder: z.ZodOptional<z.ZodString>;
                    min_values: z.ZodOptional<z.ZodNumber>;
                    max_values: z.ZodOptional<z.ZodNumber>;
                    options: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        value: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        default: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>>;
    }, z.core.$strip>]>>>;
    components: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        id: z.ZodString;
        type: z.ZodLiteral<"button">;
        label: z.ZodString;
        emoji: z.ZodOptional<z.ZodObject<{
            id: z.ZodOptional<z.ZodString>;
            name: z.ZodOptional<z.ZodString>;
            animated: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>;
        style: z.ZodDefault<z.ZodEnum<{
            success: "success";
            primary: "primary";
            secondary: "secondary";
            danger: "danger";
        }>>;
        gate: z.ZodOptional<z.ZodObject<{
            allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
            requireServerTag: z.ZodOptional<z.ZodBoolean>;
            tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"text">;
                text: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_message">;
                savedMessageId: z.ZodString;
            }, z.core.$strip>], "kind">>;
            denyMessage: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        action: z.ZodDiscriminatedUnion<[z.ZodObject<{
            kind: z.ZodLiteral<"reply_text">;
            text: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"role">;
            roleId: z.ZodString;
            mode: z.ZodDefault<z.ZodEnum<{
                toggle: "toggle";
                add: "add";
                remove: "remove";
            }>>;
            exclusive: z.ZodOptional<z.ZodBoolean>;
            messageOnAdd: z.ZodOptional<z.ZodString>;
            messageOnRemove: z.ZodOptional<z.ZodString>;
            removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_msg">;
            customResponseId: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"saved_message">;
            savedMessageId: z.ZodString;
            ephemeral: z.ZodDefault<z.ZodBoolean>;
            dm: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"ticket_open">;
            categoryId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            kind: z.ZodLiteral<"form">;
            formId: z.ZodString;
        }, z.core.$strip>], "kind">;
    }, z.core.$strip>, z.ZodObject<{
        id: z.ZodString;
        type: z.ZodLiteral<"select">;
        placeholder: z.ZodOptional<z.ZodString>;
        clearAfterUse: z.ZodOptional<z.ZodBoolean>;
        options: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            gate: z.ZodOptional<z.ZodObject<{
                allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
                requireServerTag: z.ZodOptional<z.ZodBoolean>;
                tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                    kind: z.ZodLiteral<"text">;
                    text: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"saved_message">;
                    savedMessageId: z.ZodString;
                }, z.core.$strip>], "kind">>;
                denyMessage: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            action: z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"reply_text">;
                text: z.ZodString;
                ephemeral: z.ZodDefault<z.ZodBoolean>;
                dm: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"role">;
                roleId: z.ZodString;
                mode: z.ZodDefault<z.ZodEnum<{
                    toggle: "toggle";
                    add: "add";
                    remove: "remove";
                }>>;
                exclusive: z.ZodOptional<z.ZodBoolean>;
                messageOnAdd: z.ZodOptional<z.ZodString>;
                messageOnRemove: z.ZodOptional<z.ZodString>;
                removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_msg">;
                customResponseId: z.ZodString;
                ephemeral: z.ZodDefault<z.ZodBoolean>;
                dm: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_message">;
                savedMessageId: z.ZodString;
                ephemeral: z.ZodDefault<z.ZodBoolean>;
                dm: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"ticket_open">;
                categoryId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"form">;
                formId: z.ZodString;
            }, z.core.$strip>], "kind">;
        }, z.core.$strip>>;
    }, z.core.$strip>], "type">>;
}, z.core.$strip>;
declare const interactivePanelsConfigSchema: z.ZodObject<{
    enabled: z.ZodDefault<z.ZodBoolean>;
    panels: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        enabled: z.ZodDefault<z.ZodBoolean>;
        channelId: z.ZodOptional<z.ZodString>;
        messageId: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodString>;
        embed: z.ZodOptional<z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodISODateTime>;
            color: z.ZodOptional<z.ZodNumber>;
            footer: z.ZodOptional<z.ZodObject<{
                text: z.ZodString;
                icon_url: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            author: z.ZodOptional<z.ZodObject<{
                name: z.ZodString;
                url: z.ZodOptional<z.ZodString>;
                icon_url: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            image: z.ZodOptional<z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>>;
            thumbnail: z.ZodOptional<z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>>;
            fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
                inline: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>;
        embeds: z.ZodOptional<z.ZodArray<z.ZodObject<{
            title: z.ZodOptional<z.ZodString>;
            description: z.ZodOptional<z.ZodString>;
            url: z.ZodOptional<z.ZodString>;
            timestamp: z.ZodOptional<z.ZodISODateTime>;
            color: z.ZodOptional<z.ZodNumber>;
            footer: z.ZodOptional<z.ZodObject<{
                text: z.ZodString;
                icon_url: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            author: z.ZodOptional<z.ZodObject<{
                name: z.ZodString;
                url: z.ZodOptional<z.ZodString>;
                icon_url: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            image: z.ZodOptional<z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>>;
            thumbnail: z.ZodOptional<z.ZodObject<{
                url: z.ZodString;
            }, z.core.$strip>>;
            fields: z.ZodOptional<z.ZodArray<z.ZodObject<{
                name: z.ZodString;
                value: z.ZodString;
                inline: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>>;
        }, z.core.$strip>>>;
        componentsV2: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
            type: z.ZodLiteral<17>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<9>;
                components: z.ZodArray<z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>>;
                accessory: z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<11>;
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                    size: z.ZodOptional<z.ZodNumber>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<14>;
                divider: z.ZodOptional<z.ZodBoolean>;
                spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<12>;
                items: z.ZodArray<z.ZodObject<{
                    media: z.ZodObject<{
                        url: z.ZodString;
                    }, z.core.$strip>;
                    description: z.ZodOptional<z.ZodString>;
                    spoiler: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<1>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    style: z.ZodLiteral<5>;
                    url: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                    custom_id: z.ZodString;
                    type: z.ZodLiteral<2>;
                    label: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    disabled: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<3>;
                    custom_id: z.ZodString;
                    placeholder: z.ZodOptional<z.ZodString>;
                    min_values: z.ZodOptional<z.ZodNumber>;
                    max_values: z.ZodOptional<z.ZodNumber>;
                    options: z.ZodArray<z.ZodObject<{
                        label: z.ZodString;
                        value: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        default: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<25>;
                    groups: z.ZodArray<z.ZodObject<{
                        label: z.ZodOptional<z.ZodString>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<26>;
                            style: z.ZodLiteral<3>;
                            label: z.ZodString;
                            url: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                            custom_id: z.ZodOptional<z.ZodNever>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<24>;
                items: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    expanded: z.ZodOptional<z.ZodBoolean>;
                    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        type: z.ZodLiteral<10>;
                        content: z.ZodString;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<9>;
                        components: z.ZodArray<z.ZodObject<{
                            type: z.ZodLiteral<10>;
                            content: z.ZodString;
                        }, z.core.$strip>>;
                        accessory: z.ZodUnion<readonly [z.ZodObject<{
                            type: z.ZodLiteral<11>;
                            media: z.ZodObject<{
                                url: z.ZodString;
                            }, z.core.$strip>;
                            description: z.ZodOptional<z.ZodString>;
                            spoiler: z.ZodOptional<z.ZodBoolean>;
                            size: z.ZodOptional<z.ZodNumber>;
                        }, z.core.$strip>, z.ZodObject<{
                            style: z.ZodLiteral<5>;
                            url: z.ZodString;
                            type: z.ZodLiteral<2>;
                            label: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>, z.ZodObject<{
                            type: z.ZodLiteral<25>;
                            groups: z.ZodArray<z.ZodObject<{
                                label: z.ZodOptional<z.ZodString>;
                                components: z.ZodArray<z.ZodObject<{
                                    type: z.ZodLiteral<26>;
                                    style: z.ZodLiteral<3>;
                                    label: z.ZodString;
                                    url: z.ZodString;
                                    description: z.ZodOptional<z.ZodString>;
                                    emoji: z.ZodOptional<z.ZodObject<{
                                        id: z.ZodOptional<z.ZodString>;
                                        name: z.ZodOptional<z.ZodString>;
                                        animated: z.ZodOptional<z.ZodBoolean>;
                                    }, z.core.$strip>>;
                                    disabled: z.ZodOptional<z.ZodBoolean>;
                                    custom_id: z.ZodOptional<z.ZodNever>;
                                }, z.core.$strip>>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>]>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<14>;
                        divider: z.ZodOptional<z.ZodBoolean>;
                        spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<12>;
                        items: z.ZodArray<z.ZodObject<{
                            media: z.ZodObject<{
                                url: z.ZodString;
                            }, z.core.$strip>;
                            description: z.ZodOptional<z.ZodString>;
                            spoiler: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<1>;
                        components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                            style: z.ZodLiteral<5>;
                            url: z.ZodString;
                            type: z.ZodLiteral<2>;
                            label: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>, z.ZodObject<{
                            style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                            custom_id: z.ZodString;
                            type: z.ZodLiteral<2>;
                            label: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            disabled: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>, z.ZodObject<{
                            type: z.ZodLiteral<3>;
                            custom_id: z.ZodString;
                            placeholder: z.ZodOptional<z.ZodString>;
                            min_values: z.ZodOptional<z.ZodNumber>;
                            max_values: z.ZodOptional<z.ZodNumber>;
                            options: z.ZodArray<z.ZodObject<{
                                label: z.ZodString;
                                value: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                default: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>, z.ZodObject<{
                            type: z.ZodLiteral<25>;
                            groups: z.ZodArray<z.ZodObject<{
                                label: z.ZodOptional<z.ZodString>;
                                components: z.ZodArray<z.ZodObject<{
                                    type: z.ZodLiteral<26>;
                                    style: z.ZodLiteral<3>;
                                    label: z.ZodString;
                                    url: z.ZodString;
                                    description: z.ZodOptional<z.ZodString>;
                                    emoji: z.ZodOptional<z.ZodObject<{
                                        id: z.ZodOptional<z.ZodString>;
                                        name: z.ZodOptional<z.ZodString>;
                                        animated: z.ZodOptional<z.ZodBoolean>;
                                    }, z.core.$strip>>;
                                    disabled: z.ZodOptional<z.ZodBoolean>;
                                    custom_id: z.ZodOptional<z.ZodNever>;
                                }, z.core.$strip>>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>]>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
            accent_color: z.ZodOptional<z.ZodNumber>;
            spoiler: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<10>;
            content: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<9>;
            components: z.ZodArray<z.ZodObject<{
                type: z.ZodLiteral<10>;
                content: z.ZodString;
            }, z.core.$strip>>;
            accessory: z.ZodUnion<readonly [z.ZodObject<{
                type: z.ZodLiteral<11>;
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
                size: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<14>;
            divider: z.ZodOptional<z.ZodBoolean>;
            spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<12>;
            items: z.ZodArray<z.ZodObject<{
                media: z.ZodObject<{
                    url: z.ZodString;
                }, z.core.$strip>;
                description: z.ZodOptional<z.ZodString>;
                spoiler: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<1>;
            components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                style: z.ZodLiteral<5>;
                url: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                custom_id: z.ZodString;
                type: z.ZodLiteral<2>;
                label: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                disabled: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<3>;
                custom_id: z.ZodString;
                placeholder: z.ZodOptional<z.ZodString>;
                min_values: z.ZodOptional<z.ZodNumber>;
                max_values: z.ZodOptional<z.ZodNumber>;
                options: z.ZodArray<z.ZodObject<{
                    label: z.ZodString;
                    value: z.ZodString;
                    description: z.ZodOptional<z.ZodString>;
                    emoji: z.ZodOptional<z.ZodObject<{
                        id: z.ZodOptional<z.ZodString>;
                        name: z.ZodOptional<z.ZodString>;
                        animated: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                    default: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
            }, z.core.$strip>, z.ZodObject<{
                type: z.ZodLiteral<25>;
                groups: z.ZodArray<z.ZodObject<{
                    label: z.ZodOptional<z.ZodString>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<26>;
                        style: z.ZodLiteral<3>;
                        label: z.ZodString;
                        url: z.ZodString;
                        description: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                        custom_id: z.ZodOptional<z.ZodNever>;
                    }, z.core.$strip>>;
                }, z.core.$strip>>;
            }, z.core.$strip>]>>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<24>;
            items: z.ZodArray<z.ZodObject<{
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                expanded: z.ZodOptional<z.ZodBoolean>;
                components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                    type: z.ZodLiteral<10>;
                    content: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<9>;
                    components: z.ZodArray<z.ZodObject<{
                        type: z.ZodLiteral<10>;
                        content: z.ZodString;
                    }, z.core.$strip>>;
                    accessory: z.ZodUnion<readonly [z.ZodObject<{
                        type: z.ZodLiteral<11>;
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                        size: z.ZodOptional<z.ZodNumber>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<14>;
                    divider: z.ZodOptional<z.ZodBoolean>;
                    spacing: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>]>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<12>;
                    items: z.ZodArray<z.ZodObject<{
                        media: z.ZodObject<{
                            url: z.ZodString;
                        }, z.core.$strip>;
                        description: z.ZodOptional<z.ZodString>;
                        spoiler: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>>;
                }, z.core.$strip>, z.ZodObject<{
                    type: z.ZodLiteral<1>;
                    components: z.ZodArray<z.ZodUnion<readonly [z.ZodObject<{
                        style: z.ZodLiteral<5>;
                        url: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        style: z.ZodUnion<readonly [z.ZodLiteral<1>, z.ZodLiteral<2>, z.ZodLiteral<3>, z.ZodLiteral<4>]>;
                        custom_id: z.ZodString;
                        type: z.ZodLiteral<2>;
                        label: z.ZodOptional<z.ZodString>;
                        emoji: z.ZodOptional<z.ZodObject<{
                            id: z.ZodOptional<z.ZodString>;
                            name: z.ZodOptional<z.ZodString>;
                            animated: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                        disabled: z.ZodOptional<z.ZodBoolean>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<3>;
                        custom_id: z.ZodString;
                        placeholder: z.ZodOptional<z.ZodString>;
                        min_values: z.ZodOptional<z.ZodNumber>;
                        max_values: z.ZodOptional<z.ZodNumber>;
                        options: z.ZodArray<z.ZodObject<{
                            label: z.ZodString;
                            value: z.ZodString;
                            description: z.ZodOptional<z.ZodString>;
                            emoji: z.ZodOptional<z.ZodObject<{
                                id: z.ZodOptional<z.ZodString>;
                                name: z.ZodOptional<z.ZodString>;
                                animated: z.ZodOptional<z.ZodBoolean>;
                            }, z.core.$strip>>;
                            default: z.ZodOptional<z.ZodBoolean>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>, z.ZodObject<{
                        type: z.ZodLiteral<25>;
                        groups: z.ZodArray<z.ZodObject<{
                            label: z.ZodOptional<z.ZodString>;
                            components: z.ZodArray<z.ZodObject<{
                                type: z.ZodLiteral<26>;
                                style: z.ZodLiteral<3>;
                                label: z.ZodString;
                                url: z.ZodString;
                                description: z.ZodOptional<z.ZodString>;
                                emoji: z.ZodOptional<z.ZodObject<{
                                    id: z.ZodOptional<z.ZodString>;
                                    name: z.ZodOptional<z.ZodString>;
                                    animated: z.ZodOptional<z.ZodBoolean>;
                                }, z.core.$strip>>;
                                disabled: z.ZodOptional<z.ZodBoolean>;
                                custom_id: z.ZodOptional<z.ZodNever>;
                            }, z.core.$strip>>;
                        }, z.core.$strip>>;
                    }, z.core.$strip>]>>;
                }, z.core.$strip>]>>;
            }, z.core.$strip>>;
        }, z.core.$strip>]>>>;
        components: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            id: z.ZodString;
            type: z.ZodLiteral<"button">;
            label: z.ZodString;
            emoji: z.ZodOptional<z.ZodObject<{
                id: z.ZodOptional<z.ZodString>;
                name: z.ZodOptional<z.ZodString>;
                animated: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>>;
            style: z.ZodDefault<z.ZodEnum<{
                success: "success";
                primary: "primary";
                secondary: "secondary";
                danger: "danger";
            }>>;
            gate: z.ZodOptional<z.ZodObject<{
                allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
                requireServerTag: z.ZodOptional<z.ZodBoolean>;
                tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                    kind: z.ZodLiteral<"text">;
                    text: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"saved_message">;
                    savedMessageId: z.ZodString;
                }, z.core.$strip>], "kind">>;
                denyMessage: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            action: z.ZodDiscriminatedUnion<[z.ZodObject<{
                kind: z.ZodLiteral<"reply_text">;
                text: z.ZodString;
                ephemeral: z.ZodDefault<z.ZodBoolean>;
                dm: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"role">;
                roleId: z.ZodString;
                mode: z.ZodDefault<z.ZodEnum<{
                    toggle: "toggle";
                    add: "add";
                    remove: "remove";
                }>>;
                exclusive: z.ZodOptional<z.ZodBoolean>;
                messageOnAdd: z.ZodOptional<z.ZodString>;
                messageOnRemove: z.ZodOptional<z.ZodString>;
                removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_msg">;
                customResponseId: z.ZodString;
                ephemeral: z.ZodDefault<z.ZodBoolean>;
                dm: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"saved_message">;
                savedMessageId: z.ZodString;
                ephemeral: z.ZodDefault<z.ZodBoolean>;
                dm: z.ZodOptional<z.ZodBoolean>;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"ticket_open">;
                categoryId: z.ZodString;
            }, z.core.$strip>, z.ZodObject<{
                kind: z.ZodLiteral<"form">;
                formId: z.ZodString;
            }, z.core.$strip>], "kind">;
        }, z.core.$strip>, z.ZodObject<{
            id: z.ZodString;
            type: z.ZodLiteral<"select">;
            placeholder: z.ZodOptional<z.ZodString>;
            clearAfterUse: z.ZodOptional<z.ZodBoolean>;
            options: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
                emoji: z.ZodOptional<z.ZodObject<{
                    id: z.ZodOptional<z.ZodString>;
                    name: z.ZodOptional<z.ZodString>;
                    animated: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>>;
                gate: z.ZodOptional<z.ZodObject<{
                    allowedRoleIds: z.ZodDefault<z.ZodArray<z.ZodString>>;
                    requireServerTag: z.ZodOptional<z.ZodBoolean>;
                    tagLossDm: z.ZodOptional<z.ZodDiscriminatedUnion<[z.ZodObject<{
                        kind: z.ZodLiteral<"text">;
                        text: z.ZodString;
                    }, z.core.$strip>, z.ZodObject<{
                        kind: z.ZodLiteral<"saved_message">;
                        savedMessageId: z.ZodString;
                    }, z.core.$strip>], "kind">>;
                    denyMessage: z.ZodOptional<z.ZodString>;
                }, z.core.$strip>>;
                action: z.ZodDiscriminatedUnion<[z.ZodObject<{
                    kind: z.ZodLiteral<"reply_text">;
                    text: z.ZodString;
                    ephemeral: z.ZodDefault<z.ZodBoolean>;
                    dm: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"role">;
                    roleId: z.ZodString;
                    mode: z.ZodDefault<z.ZodEnum<{
                        toggle: "toggle";
                        add: "add";
                        remove: "remove";
                    }>>;
                    exclusive: z.ZodOptional<z.ZodBoolean>;
                    messageOnAdd: z.ZodOptional<z.ZodString>;
                    messageOnRemove: z.ZodOptional<z.ZodString>;
                    removeRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"saved_msg">;
                    customResponseId: z.ZodString;
                    ephemeral: z.ZodDefault<z.ZodBoolean>;
                    dm: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"saved_message">;
                    savedMessageId: z.ZodString;
                    ephemeral: z.ZodDefault<z.ZodBoolean>;
                    dm: z.ZodOptional<z.ZodBoolean>;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"ticket_open">;
                    categoryId: z.ZodString;
                }, z.core.$strip>, z.ZodObject<{
                    kind: z.ZodLiteral<"form">;
                    formId: z.ZodString;
                }, z.core.$strip>], "kind">;
            }, z.core.$strip>>;
        }, z.core.$strip>], "type">>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type PanelGate = z.infer<typeof panelGateSchema>;
type TagLossDm = z.infer<typeof tagLossDmSchema>;
type PanelAction = z.infer<typeof panelActionSchema>;
type FormAction = z.infer<typeof formActionSchema>;
type PanelButton = z.infer<typeof panelButtonSchema>;
type PanelComponent = z.infer<typeof panelComponentSchema>;
type PanelSelect = z.infer<typeof panelSelectSchema>;
type InteractivePanel = z.infer<typeof interactivePanelSchema>;
type InteractivePanelsConfig = z.infer<typeof interactivePanelsConfigSchema>;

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

/** Limites do formulário, os mesmos que o Discord impõe ao modal (discord-api-types 0.38). */
declare const FORM_LIMITS: {
    /** Formulários por servidor. */
    readonly FORMS_MAX: 25;
    /** Componentes de topo do modal (campos + blocos de texto). */
    readonly FIELDS_MAX: 5;
    /** Nome interno do formulário (só no painel). */
    readonly NAME_MAX: 100;
    /** Título da janela (modal). */
    readonly TITLE_MAX: 45;
    /** Rótulo de cada campo (Label.label). */
    readonly LABEL_MAX: 45;
    /** Descrição embaixo do rótulo (Label.description). */
    readonly DESCRIPTION_MAX: 100;
    /** Texto de exemplo (placeholder) de texto e listas. */
    readonly PLACEHOLDER_MAX: 100;
    /** Tamanho máximo de uma resposta de texto. */
    readonly ANSWER_MAX: 4000;
    /** Bloco de texto de instrução dentro da janela. */
    readonly TEXT_BLOCK_MAX: 1000;
    /** Opções de uma lista (StringSelect). */
    readonly SELECT_OPTIONS_MAX: 25;
    /** Opções de escolha única (RadioGroup): de 2 a 10. */
    readonly RADIO_OPTIONS_MIN: 2;
    readonly RADIO_OPTIONS_MAX: 10;
    /** Opções de caixas de seleção (CheckboxGroup). */
    readonly CHECKBOX_OPTIONS_MAX: 10;
    /** Texto, valor e descrição de cada opção. */
    readonly OPTION_TEXT_MAX: 100;
    /** Usuários, cargos ou canais escolhidos num seletor. */
    readonly PICK_MAX: 25;
    /** Arquivos num envio de arquivo. */
    readonly FILES_MAX: 10;
    /** Tipos de arquivo aceitos. */
    readonly FILE_TYPES_MAX: 10;
    /** Cargos marcados no destino. */
    readonly MENTION_ROLES_MAX: 5;
    /** Mensagem de confirmação para quem enviou. */
    readonly CONFIRMATION_MAX: 2000;
    /** Cargos exigidos para responder. */
    readonly REQUIRED_ROLES_MAX: 10;
    /** Envios por pessoa por dia: padrão e teto. */
    readonly PER_DAY_DEFAULT: 5;
    readonly PER_DAY_MAX: 50;
    /** Envios do formulário inteiro (todo mundo somado) por minuto: padrão e teto. */
    readonly FORM_PER_MINUTE_DEFAULT: 10;
    readonly FORM_PER_MINUTE_MAX: 60;
    /** Envios do formulário inteiro por dia: padrão e teto. */
    readonly FORM_PER_DAY_DEFAULT: 200;
    readonly FORM_PER_DAY_MAX: 2000;
    /** Teto total de respostas (opcional). */
    readonly TOTAL_MAX: 100000;
    /** Cargos que revisam as respostas (0.17.0). */
    readonly REVIEWER_ROLES_MAX: 10;
    /** Ações automáticas por momento (ao enviar, aprovar, recusar). */
    readonly AUTO_ACTIONS_MAX: 5;
    /** Tags aplicadas ao post no fórum de destino. */
    readonly FORUM_TAGS_MAX: 5;
    /** Motivo escrito por quem revisa (modal, parágrafo). */
    readonly REASON_MAX: 1000;
};
/** Id estável (custom_id do campo, chave no Redis): curto e sem separadores do bot. */
declare const formIdSchema: z.ZodString;
/** Uma opção de lista, escolha única ou caixas. `value` é estável; `label` pode mudar. */
declare const formOptionSchema: z.ZodObject<{
    value: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Texto curto ou parágrafo (TextInput). */
declare const formTextFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"text">;
    style: z.ZodDefault<z.ZodEnum<{
        short: "short";
        paragraph: "paragraph";
    }>>;
    required: z.ZodDefault<z.ZodBoolean>;
    minLength: z.ZodOptional<z.ZodNumber>;
    maxLength: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Lista de opções escritas pelo dono (StringSelect). */
declare const formSelectFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"select">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const formUserFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"user">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const formRoleFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"role">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const formMentionableFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"mentionable">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
declare const formChannelFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"channel">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    channelTypes: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Envio de arquivos (FileUpload). `fileTypes`: 'image' | 'video' | 'audio' | '.ext'. */
declare const formFileFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"file">;
    required: z.ZodDefault<z.ZodBoolean>;
    minFiles: z.ZodOptional<z.ZodNumber>;
    maxFiles: z.ZodOptional<z.ZodNumber>;
    fileTypes: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        image: "image";
        video: "video";
        audio: "audio";
    }>, z.ZodString]>>>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Escolha única (RadioGroup), 2 a 10 opções. */
declare const formRadioFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"radio">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    required: z.ZodDefault<z.ZodBoolean>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Várias caixas (CheckboxGroup), até 10 opções. */
declare const formCheckboxesFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"checkboxes">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Uma caixa só, sim ou não (Checkbox). Não tem "obrigatória" no Discord. */
declare const formCheckboxFieldSchema: z.ZodObject<{
    type: z.ZodLiteral<"checkbox">;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
/** Texto de instrução dentro da janela (TextDisplay no topo do modal); não é pergunta. */
declare const formTextBlockSchema: z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"text_block">;
    content: z.ZodString;
}, z.core.$strip>;
declare const formFieldSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"text">;
    style: z.ZodDefault<z.ZodEnum<{
        short: "short";
        paragraph: "paragraph";
    }>>;
    required: z.ZodDefault<z.ZodBoolean>;
    minLength: z.ZodOptional<z.ZodNumber>;
    maxLength: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"select">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"user">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"role">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"mentionable">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"channel">;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    placeholder: z.ZodOptional<z.ZodString>;
    channelTypes: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"file">;
    required: z.ZodDefault<z.ZodBoolean>;
    minFiles: z.ZodOptional<z.ZodNumber>;
    maxFiles: z.ZodOptional<z.ZodNumber>;
    fileTypes: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
        image: "image";
        video: "video";
        audio: "audio";
    }>, z.ZodString]>>>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"radio">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    required: z.ZodDefault<z.ZodBoolean>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"checkboxes">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    required: z.ZodDefault<z.ZodBoolean>;
    minValues: z.ZodOptional<z.ZodNumber>;
    maxValues: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"checkbox">;
    id: z.ZodString;
    label: z.ZodString;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>, z.ZodObject<{
    id: z.ZodString;
    type: z.ZodLiteral<"text_block">;
    content: z.ZodString;
}, z.core.$strip>], "type">;
/** Tipos de campo que recebem resposta (todos menos o bloco de texto). */
declare const FORM_INPUT_TYPES: readonly ["text", "select", "user", "role", "mentionable", "channel", "file", "radio", "checkboxes", "checkbox"];
/**
 * Para onde vão as respostas. União por tipo: `channel` (mensagem no canal) e,
 * desde a 0.17.0, `forum` (um post por resposta, com tags opcionais). Um bot
 * antigo recusa só o formulário que usar um tipo que ele não conhece.
 */
declare const formDestinationSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"channel">;
    channelId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"forum">;
    channelId: z.ZodString;
    tagIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    pendingTagId: z.ZodOptional<z.ZodString>;
    approvedTagId: z.ZodOptional<z.ZodString>;
    rejectedTagId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>], "type">;
/** Campos de `destination` (fórum) com as tags de decisão, na ordem em que aparecem. */
declare const FORM_DECISION_TAG_KEYS: readonly ["pendingTagId", "approvedTagId", "rejectedTagId"];
/**
 * Ação automática (0.17.0) sobre quem enviou: dar ou tirar um cargo (com a
 * hierarquia conferida pelo bot e por quem configura), ou abrir um ticket na
 * categoria com as respostas como primeira mensagem.
 */
declare const formAutoActionSchema: z.ZodDiscriminatedUnion<[z.ZodObject<{
    type: z.ZodLiteral<"add_role">;
    roleId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"remove_role">;
    roleId: z.ZodString;
}, z.core.$strip>, z.ZodObject<{
    type: z.ZodLiteral<"open_ticket">;
    categoryId: z.ZodString;
}, z.core.$strip>], "type">;
/** Revisão pela equipe na própria mensagem: Aprovar, Recusar, Pedir mais informações. */
declare const formReviewSchema: z.ZodObject<{
    reviewerRoleIds: z.ZodArray<z.ZodString>;
    notifyMember: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
declare const formLimitsSchema: z.ZodObject<{
    perUserPerDay: z.ZodOptional<z.ZodNumber>;
    perFormPerMinute: z.ZodOptional<z.ZodNumber>;
    perFormPerDay: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const formAvailabilitySchema: z.ZodObject<{
    onePerUser: z.ZodOptional<z.ZodBoolean>;
    opensAt: z.ZodOptional<z.ZodString>;
    closesAt: z.ZodOptional<z.ZodString>;
    maxResponses: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
declare const formSchema: z.ZodObject<{
    id: z.ZodString;
    name: z.ZodString;
    title: z.ZodString;
    enabled: z.ZodDefault<z.ZodBoolean>;
    fields: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"text">;
        style: z.ZodDefault<z.ZodEnum<{
            short: "short";
            paragraph: "paragraph";
        }>>;
        required: z.ZodDefault<z.ZodBoolean>;
        minLength: z.ZodOptional<z.ZodNumber>;
        maxLength: z.ZodOptional<z.ZodNumber>;
        placeholder: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"select">;
        options: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        required: z.ZodDefault<z.ZodBoolean>;
        minValues: z.ZodOptional<z.ZodNumber>;
        maxValues: z.ZodOptional<z.ZodNumber>;
        placeholder: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"user">;
        required: z.ZodDefault<z.ZodBoolean>;
        minValues: z.ZodOptional<z.ZodNumber>;
        maxValues: z.ZodOptional<z.ZodNumber>;
        placeholder: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"role">;
        required: z.ZodDefault<z.ZodBoolean>;
        minValues: z.ZodOptional<z.ZodNumber>;
        maxValues: z.ZodOptional<z.ZodNumber>;
        placeholder: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"mentionable">;
        required: z.ZodDefault<z.ZodBoolean>;
        minValues: z.ZodOptional<z.ZodNumber>;
        maxValues: z.ZodOptional<z.ZodNumber>;
        placeholder: z.ZodOptional<z.ZodString>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"channel">;
        required: z.ZodDefault<z.ZodBoolean>;
        minValues: z.ZodOptional<z.ZodNumber>;
        maxValues: z.ZodOptional<z.ZodNumber>;
        placeholder: z.ZodOptional<z.ZodString>;
        channelTypes: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"file">;
        required: z.ZodDefault<z.ZodBoolean>;
        minFiles: z.ZodOptional<z.ZodNumber>;
        maxFiles: z.ZodOptional<z.ZodNumber>;
        fileTypes: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
            image: "image";
            video: "video";
            audio: "audio";
        }>, z.ZodString]>>>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"radio">;
        options: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        required: z.ZodDefault<z.ZodBoolean>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"checkboxes">;
        options: z.ZodArray<z.ZodObject<{
            value: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>;
        required: z.ZodDefault<z.ZodBoolean>;
        minValues: z.ZodOptional<z.ZodNumber>;
        maxValues: z.ZodOptional<z.ZodNumber>;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"checkbox">;
        id: z.ZodString;
        label: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>, z.ZodObject<{
        id: z.ZodString;
        type: z.ZodLiteral<"text_block">;
        content: z.ZodString;
    }, z.core.$strip>], "type">>;
    destination: z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"channel">;
        channelId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"forum">;
        channelId: z.ZodString;
        tagIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        pendingTagId: z.ZodOptional<z.ZodString>;
        approvedTagId: z.ZodOptional<z.ZodString>;
        rejectedTagId: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>], "type">;
    mentionRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
    confirmation: z.ZodOptional<z.ZodString>;
    limits: z.ZodOptional<z.ZodObject<{
        perUserPerDay: z.ZodOptional<z.ZodNumber>;
        perFormPerMinute: z.ZodOptional<z.ZodNumber>;
        perFormPerDay: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    availability: z.ZodOptional<z.ZodObject<{
        onePerUser: z.ZodOptional<z.ZodBoolean>;
        opensAt: z.ZodOptional<z.ZodString>;
        closesAt: z.ZodOptional<z.ZodString>;
        maxResponses: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>;
    access: z.ZodOptional<z.ZodObject<{
        requiredRoleIds: z.ZodArray<z.ZodString>;
    }, z.core.$strip>>;
    review: z.ZodOptional<z.ZodObject<{
        reviewerRoleIds: z.ZodArray<z.ZodString>;
        notifyMember: z.ZodDefault<z.ZodBoolean>;
    }, z.core.$strip>>;
    onSubmit: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"add_role">;
        roleId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"remove_role">;
        roleId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"open_ticket">;
        categoryId: z.ZodString;
    }, z.core.$strip>], "type">>>;
    onApprove: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"add_role">;
        roleId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"remove_role">;
        roleId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"open_ticket">;
        categoryId: z.ZodString;
    }, z.core.$strip>], "type">>>;
    onReject: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
        type: z.ZodLiteral<"add_role">;
        roleId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"remove_role">;
        roleId: z.ZodString;
    }, z.core.$strip>, z.ZodObject<{
        type: z.ZodLiteral<"open_ticket">;
        categoryId: z.ZodString;
    }, z.core.$strip>], "type">>>;
}, z.core.$strip>;
/** `settings.forms`: lista de formulários do servidor. */
declare const formsConfigSchema: z.ZodObject<{
    version: z.ZodDefault<z.ZodLiteral<1>>;
    items: z.ZodDefault<z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        name: z.ZodString;
        title: z.ZodString;
        enabled: z.ZodDefault<z.ZodBoolean>;
        fields: z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"text">;
            style: z.ZodDefault<z.ZodEnum<{
                short: "short";
                paragraph: "paragraph";
            }>>;
            required: z.ZodDefault<z.ZodBoolean>;
            minLength: z.ZodOptional<z.ZodNumber>;
            maxLength: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"select">;
            options: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            required: z.ZodDefault<z.ZodBoolean>;
            minValues: z.ZodOptional<z.ZodNumber>;
            maxValues: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"user">;
            required: z.ZodDefault<z.ZodBoolean>;
            minValues: z.ZodOptional<z.ZodNumber>;
            maxValues: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"role">;
            required: z.ZodDefault<z.ZodBoolean>;
            minValues: z.ZodOptional<z.ZodNumber>;
            maxValues: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"mentionable">;
            required: z.ZodDefault<z.ZodBoolean>;
            minValues: z.ZodOptional<z.ZodNumber>;
            maxValues: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"channel">;
            required: z.ZodDefault<z.ZodBoolean>;
            minValues: z.ZodOptional<z.ZodNumber>;
            maxValues: z.ZodOptional<z.ZodNumber>;
            placeholder: z.ZodOptional<z.ZodString>;
            channelTypes: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"file">;
            required: z.ZodDefault<z.ZodBoolean>;
            minFiles: z.ZodOptional<z.ZodNumber>;
            maxFiles: z.ZodOptional<z.ZodNumber>;
            fileTypes: z.ZodOptional<z.ZodArray<z.ZodUnion<readonly [z.ZodEnum<{
                image: "image";
                video: "video";
                audio: "audio";
            }>, z.ZodString]>>>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"radio">;
            options: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            required: z.ZodDefault<z.ZodBoolean>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"checkboxes">;
            options: z.ZodArray<z.ZodObject<{
                value: z.ZodString;
                label: z.ZodString;
                description: z.ZodOptional<z.ZodString>;
            }, z.core.$strip>>;
            required: z.ZodDefault<z.ZodBoolean>;
            minValues: z.ZodOptional<z.ZodNumber>;
            maxValues: z.ZodOptional<z.ZodNumber>;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"checkbox">;
            id: z.ZodString;
            label: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>, z.ZodObject<{
            id: z.ZodString;
            type: z.ZodLiteral<"text_block">;
            content: z.ZodString;
        }, z.core.$strip>], "type">>;
        destination: z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"channel">;
            channelId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"forum">;
            channelId: z.ZodString;
            tagIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
            pendingTagId: z.ZodOptional<z.ZodString>;
            approvedTagId: z.ZodOptional<z.ZodString>;
            rejectedTagId: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>], "type">;
        mentionRoleIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
        confirmation: z.ZodOptional<z.ZodString>;
        limits: z.ZodOptional<z.ZodObject<{
            perUserPerDay: z.ZodOptional<z.ZodNumber>;
            perFormPerMinute: z.ZodOptional<z.ZodNumber>;
            perFormPerDay: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        availability: z.ZodOptional<z.ZodObject<{
            onePerUser: z.ZodOptional<z.ZodBoolean>;
            opensAt: z.ZodOptional<z.ZodString>;
            closesAt: z.ZodOptional<z.ZodString>;
            maxResponses: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
        access: z.ZodOptional<z.ZodObject<{
            requiredRoleIds: z.ZodArray<z.ZodString>;
        }, z.core.$strip>>;
        review: z.ZodOptional<z.ZodObject<{
            reviewerRoleIds: z.ZodArray<z.ZodString>;
            notifyMember: z.ZodDefault<z.ZodBoolean>;
        }, z.core.$strip>>;
        onSubmit: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"add_role">;
            roleId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"remove_role">;
            roleId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"open_ticket">;
            categoryId: z.ZodString;
        }, z.core.$strip>], "type">>>;
        onApprove: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"add_role">;
            roleId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"remove_role">;
            roleId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"open_ticket">;
            categoryId: z.ZodString;
        }, z.core.$strip>], "type">>>;
        onReject: z.ZodOptional<z.ZodArray<z.ZodDiscriminatedUnion<[z.ZodObject<{
            type: z.ZodLiteral<"add_role">;
            roleId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"remove_role">;
            roleId: z.ZodString;
        }, z.core.$strip>, z.ZodObject<{
            type: z.ZodLiteral<"open_ticket">;
            categoryId: z.ZodString;
        }, z.core.$strip>], "type">>>;
    }, z.core.$strip>>>;
}, z.core.$strip>;
type FormField = z.infer<typeof formFieldSchema>;
type FormFieldType = FormField['type'];
type FormInputField = Exclude<FormField, {
    type: 'text_block';
}>;
type FormOption = z.infer<typeof formOptionSchema>;
type FormDestination = z.infer<typeof formDestinationSchema>;
type Form = z.infer<typeof formSchema>;
type FormsConfig = z.infer<typeof formsConfigSchema>;
type FormAutoAction = z.infer<typeof formAutoActionSchema>;
type FormReview = z.infer<typeof formReviewSchema>;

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
type PlanFeatureDef = {
    type: 'flag';
    default: boolean;
    label: string;
    description?: string;
} | {
    type: 'limit';
    default: number | null;
    label: string;
    description?: string;
};
declare const PLAN_FEATURES: {
    readonly customBotProfile: {
        readonly type: "flag";
        readonly default: false;
        readonly label: "Avatar e banner do bot";
        readonly description: "Trocar a foto e o banner do bot no servidor. Apelido e bio continuam livres.";
    };
    readonly voiceGenerators: {
        readonly type: "limit";
        readonly default: 1;
        readonly label: "Geradores de voz dinâmica";
    };
    readonly forms: {
        readonly type: "limit";
        readonly default: 5;
        readonly label: "Formulários";
    };
    readonly autoReplies: {
        readonly type: "limit";
        readonly default: 15;
        readonly label: "Respostas automáticas";
    };
    readonly channelAutomations: {
        readonly type: "limit";
        readonly default: 5;
        readonly label: "Automações de canal";
    };
    readonly vipTiers: {
        readonly type: "limit";
        readonly default: 3;
        readonly label: "Planos de VIP";
    };
    readonly summaryPerUserDaily: {
        readonly type: "limit";
        readonly default: 4;
        readonly label: "/resumo por pessoa por dia";
    };
    readonly summaryPerGuildDaily: {
        readonly type: "limit";
        readonly default: 10;
        readonly label: "/resumo no servidor por dia";
    };
    readonly summarySchedules: {
        readonly type: "limit";
        readonly default: 0;
        readonly label: "Canais com resumo automático";
    };
    readonly transcriptionMinutesDaily: {
        readonly type: "limit";
        readonly default: 5;
        readonly label: "Minutos de transcrição por dia";
    };
    readonly backupsPerDay: {
        readonly type: "limit";
        readonly default: 1;
        readonly label: "Backups automáticos por dia";
        readonly description: "2 libera a cada 12 horas, 3 a cada 8 e 6 a cada 4.";
    };
    readonly autoBackupsKept: {
        readonly type: "limit";
        readonly default: 10;
        readonly label: "Backups automáticos guardados";
    };
    readonly serverNetworks: {
        readonly type: "limit";
        readonly default: 1;
        readonly label: "Redes de servidores";
        readonly description: "Conta por dono: basta um servidor dele ter o plano.";
    };
    readonly aiWithoutCredits: {
        readonly type: "flag";
        readonly default: false;
        readonly label: "IA sem gastar créditos do /vote";
    };
};
type PlanFeatureKey = keyof typeof PLAN_FEATURES;
type PlanFeatureValue = boolean | number | null;
type PlanFeatures = {
    [K in PlanFeatureKey]: (typeof PLAN_FEATURES)[K]['type'] extends 'flag' ? boolean : number | null;
};
/**
 * Valores de partida do Premium (semente da tela de admin; depois vale o que estiver no banco).
 * Formulários, geradores de voz e níveis de VIP ficam no teto técnico (FORMS_MAX, 1 + MAX_EXTRA_HUBS, VIP_LIMITS):
 * prometer mais do que isso no plano é vender o que o sistema recusa.
 */
declare const PREMIUM_SEED: PlanFeatures;
declare const isPlanFeatureKey: (k: string) => k is PlanFeatureKey;
type PlanFeatureOverride = {
    feature: string;
    value: unknown;
    expiresAt: Date | string | null;
};
/**
 * Gates resolvidos de um servidor. `free` e `plan` são o JSON `features` das linhas de `billing.plans`
 * (o plano `free` e o pago em vigor, se houver). Chave desconhecida ou valor inválido é ignorado.
 */
declare function resolvePlanFeatures(input: {
    free?: Record<string, unknown> | null;
    plan?: Record<string, unknown> | null;
    overrides?: PlanFeatureOverride[];
    now?: Date;
}): PlanFeatures;
/** Cabe mais um? `null` = sem limite. Quem já tem `count` acima do limite mantém, mas não cria. */
declare const canAddMore: (limit: number | null, count: number) => boolean;

export { ACTION_SLOT_URL, type ActionRow, type ActionRowV2, type AllowedMentions, type Collapsible, type CollapsibleItem, type ComponentNodeV2, type ComponentPathV2, type ComponentV2, type ComponentVisitorV2, type Container, ERROR_CODES, type Embed, type EmbedField, type Emoji, FORM_DECISION_TAG_KEYS, FORM_INPUT_TYPES, FORM_LIMITS, type Form, type FormAction, type FormAutoAction, type FormDestination, type FormField, type FormFieldType, type FormInputField, type FormOption, type FormReview, type FormsConfig, type InteractivePanel, type InteractivePanelsConfig, LIMITS, type Limits, type LinkButton, type MediaGallery, type MediaItem, type MenuActionItem, type Message, type MessageComponent, type OverflowMenu, PLACEHOLDERS, PLACEHOLDER_PATTERN, PLAN_FEATURES, PREMIUM_SEED, type PanelAction, type PanelButton, type PanelComponent, type PanelGate, type PanelSelect, type PlaceholderKey, type PlanFeatureDef, type PlanFeatureKey, type PlanFeatureOverride, type PlanFeatureValue, type PlanFeatures, ROLE_ACTION_REMOVE_MAX, type Section, type SendErrorCode, type SendMessageRequest, type SendMessageResponse, type Separator, type TagLossDm, type TextDisplay, type Thumbnail, type TimestampStyle, actionButtonSchema, actionRowSchema, actionRowV2Schema, actionSlotId, actionSlotIds, allowedMentionsSchema, canAddMore, clickableUrlsV2, collapsibleItemSchema, collapsibleSchema, collapsibleSubComponentSchema, componentSchema, componentV2Schema, componentsV2TotalChars, containerSchema, containerSubComponentSchema, containsPlaceholder, countComponentsV2, countPanelAutomationComponents, countPanelAutomationRows, discordTimestamp, embedFieldSchema, embedSchema, embedTotalChars, emojiSchema, formActionSchema, formAutoActionSchema, formAvailabilitySchema, formChannelFieldSchema, formCheckboxFieldSchema, formCheckboxesFieldSchema, formDestinationSchema, formFieldSchema, formFileFieldSchema, formIdSchema, formLimitsSchema, formMentionableFieldSchema, formOptionSchema, formRadioFieldSchema, formReviewSchema, formRoleFieldSchema, formSchema, formSelectFieldSchema, formTextBlockSchema, formTextFieldSchema, formUserFieldSchema, formsConfigSchema, interactivePanelSchema, interactivePanelsConfigSchema, isComponentV2, isPlanFeatureKey, linkButtonSchema, mediaGallerySchema, mediaItemSchema, menuActionItemSchema, messageSchema, overflowMenuSchema, panelActionSchema, panelButtonSchema, panelComponentSchema, panelGateSchema, panelSelectOptionSchema, panelSelectSchema, resolvePlaceholders, resolvePlanFeatures, sectionSchema, selectMenuSchema, selectOptionSchema, sendErrorSchema, sendMessageRequestSchema, sendMessageResponseSchema, separatorSchema, snowflakeSchema, tagLossDmSchema, textDisplaySchema, thumbnailSchema, timePlaceholderValues, urlSchema, usernameSchema, visitComponentsV2 };
