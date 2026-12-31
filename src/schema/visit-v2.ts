/**
 * O percurso único da árvore de blocos (0.22.0). Tudo que lê ou troca nó passa por aqui:
 * soma de caracteres, links clicáveis, lugares de ação e a troca de lugares no bot. Quem
 * percorre à mão não enxerga os itens do bloco que abre e fecha nem os grupos do "⋯".
 */

/** Um nó da árvore: qualquer objeto com `type` numérico, validado ou não. */
export interface ComponentNodeV2 {
  readonly type: number;
  readonly [key: string]: unknown;
}

/** Caminho do nó na árvore original, no formato do `path` do zod. */
export type ComponentPathV2 = readonly (string | number)[];

/**
 * Nada = mantém o nó e segue para os filhos. Uma lista = fica no lugar do nó (`[]` apaga);
 * o que entra não é visitado, nem os filhos do que saiu.
 */
export type ComponentVisitorV2 = (
  node: ComponentNodeV2,
  path: ComponentPathV2,
) => readonly unknown[] | undefined | void;

/** Onde os filhos moram fora de `components`: itens do bloco (24) e grupos do "⋯" (25). */
const NESTED_LISTS = ['items', 'groups'] as const;

/**
 * Visita todos os nós na ordem da tela (o pai antes dos filhos) e devolve a árvore com as
 * trocas; a original não muda. Quem só lê ignora o retorno.
 *
 * O que fica sem filho some junto, porque o Discord recusa: linha, cartão, item, bloco,
 * grupo e "⋯". Texto que perde o item ao lado vira só os textos dele.
 */
export function visitComponentsV2(
  nodes: readonly unknown[],
  visit: ComponentVisitorV2,
  path: ComponentPathV2 = [],
): unknown[] {
  return nodes.flatMap((node, i) => visitNode(node, visit, [...path, i]));
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object';

function visitNode(
  raw: unknown,
  visit: ComponentVisitorV2,
  path: ComponentPathV2,
): readonly unknown[] {
  if (!isObject(raw) || typeof raw.type !== 'number') return [raw];
  const replaced = visit(raw as ComponentNodeV2, path);
  if (replaced) return replaced;

  const node: Record<string, unknown> = { ...raw };
  if (Array.isArray(raw.components)) {
    const kids = visitComponentsV2(raw.components, visit, [...path, 'components']);
    if (kids.length === 0) return [];
    node.components = kids;
  }
  for (const key of NESTED_LISTS) {
    const list = raw[key];
    if (!Array.isArray(list)) continue;
    const kept = list.flatMap((entry: unknown, i) => {
      // item de galeria e item cru sem conteúdo: não têm filhos para visitar
      if (!isObject(entry) || !Array.isArray(entry.components)) return [entry];
      const kids = visitComponentsV2(entry.components, visit, [...path, key, i, 'components']);
      return kids.length > 0 ? [{ ...entry, components: kids }] : [];
    });
    if (kept.length === 0) return [];
    node[key] = kept;
  }
  if (isObject(raw.accessory)) {
    const [accessory] = visitNode(raw.accessory, visit, [...path, 'accessory']);
    if (!accessory) return Array.isArray(node.components) ? node.components : [];
    node.accessory = accessory;
  }
  return [node];
}
