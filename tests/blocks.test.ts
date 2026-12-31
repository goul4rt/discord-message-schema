import { describe, expect, it } from 'vitest';
import {
  actionSlotIds,
  clickableUrlsV2,
  componentsV2TotalChars,
  interactivePanelSchema,
  messageSchema,
  visitComponentsV2,
  type ComponentV2,
} from '../src';
import { INVALID_BLOCK_MESSAGES, VALID_BLOCK_MESSAGES } from '../src/fixtures';

const text = (content: string) => ({ type: 10, content });
const link = (url: string) => ({ type: 2, style: 5, label: 'x', url });
const slot = (id: string) => link(`https://delfus.app/acao/${id}`);
const menuItem = (url: string) => ({ type: 26, style: 3, label: 'x', url });
const menu = (...groups: string[][]) => ({
  type: 25,
  groups: groups.map((urls) => ({ components: urls.map(menuItem) })),
});
const row = (...components: unknown[]) => ({ type: 1, components });
const card = (...components: unknown[]) => ({ type: 17, components });
const beside = (content: string, accessory: unknown) => ({ type: 9, components: [text(content)], accessory });
const item = (...components: unknown[]) => ({ label: 'i', components });
const collapsible = (...items: unknown[]) => ({ type: 24, items });

describe('fixtures dos blocos novos', () => {
  it.each(VALID_BLOCK_MESSAGES)('aceita e não perde nada: $name', ({ message }) => {
    expect(messageSchema.parse(message)).toEqual(message);
  });
  it.each(INVALID_BLOCK_MESSAGES)('recusa: $name', ({ message, twin }) => {
    expect(messageSchema.safeParse(twin).success, 'a gêmea sem o defeito').toBe(true);
    expect(messageSchema.safeParse(message).success).toBe(false);
  });
});

// Uma árvore com um nó em cada lugar possível; o conteúdo diz onde ele está.
const everywhere = [
  text('raiz'),
  beside('ao lado', { type: 11, media: { url: 'https://delfus.app/a.png' } }),
  card(
    text('cartão'),
    row(link('https://a.co/linha'), menu(['https://a.co/menu1'], ['https://a.co/menu2'])),
    collapsible(
      item(text('item 1')),
      item(beside('item 2', menu(['https://a.co/menu-ao-lado'])), row(slot('dentro'))),
    ),
  ),
];

describe('visitComponentsV2', () => {
  it('passa por todos os nós, na ordem da tela, com o caminho de cada um', () => {
    const seen: string[] = [];
    visitComponentsV2(everywhere, (node, path) => {
      const at = path.reduce<any>((v, k) => v[k], everywhere);
      expect(at).toBe(node);
      seen.push(`${node.type}@${path.join('.')}`);
    });
    expect(seen).toEqual([
      '10@0',
      '9@1',
      '10@1.components.0',
      '11@1.accessory',
      '17@2',
      '10@2.components.0',
      '1@2.components.1',
      '2@2.components.1.components.0',
      '25@2.components.1.components.1',
      '26@2.components.1.components.1.groups.0.components.0',
      '26@2.components.1.components.1.groups.1.components.0',
      '24@2.components.2',
      '10@2.components.2.items.0.components.0',
      '9@2.components.2.items.1.components.0',
      '10@2.components.2.items.1.components.0.components.0',
      '25@2.components.2.items.1.components.0.accessory',
      '26@2.components.2.items.1.components.0.accessory.groups.0.components.0',
      '1@2.components.2.items.1.components.1',
      '2@2.components.2.items.1.components.1.components.0',
    ]);
  });

  it('sem troca, devolve a mesma árvore e não mexe na original', () => {
    const before = structuredClone(everywhere);
    expect(visitComponentsV2(everywhere, () => undefined)).toEqual(before);
    expect(everywhere).toEqual(before);
  });

  it('troca um nó por outros, sem visitar os que entraram nem os filhos do que saiu', () => {
    const seen: number[] = [];
    const out = visitComponentsV2([collapsible(item(row(slot('a')), text('b')))], (node) => {
      seen.push(node.type);
      if (node.type === 1) return [text('x'), text('y')];
      return undefined;
    });
    expect(out).toEqual([collapsible(item(text('x'), text('y'), text('b')))]);
    expect(seen).toEqual([24, 1, 10]);
  });

  const without = (tree: unknown[], url: string) =>
    visitComponentsV2(tree, (node) => (node.url === url ? [] : undefined));
  const gone = 'https://a.co/some';

  it('o que ficou vazio some junto: linha, item, bloco, grupo, menu e cartão', () => {
    expect(without([row(link(gone)), text('fica')], gone)).toEqual([text('fica')]);
    expect(without([collapsible(item(row(link(gone))), item(text('fica')))], gone)).toEqual([
      collapsible(item(text('fica'))),
    ]);
    expect(without([row(link('https://a.co'), menu([gone], ['https://a.co/b']))], gone)).toEqual([
      row(link('https://a.co'), menu(['https://a.co/b'])),
    ]);
    expect(without([card(collapsible(item(row(menu([gone], [gone])))))], gone)).toEqual([]);
  });

  it('texto que perdeu o item ao lado fica só como texto', () => {
    expect(without([collapsible(item(beside('fica', menu([gone]))))], gone)).toEqual([
      collapsible(item(text('fica'))),
    ]);
  });

  it('ignora o que não é nó, para ler árvore ainda não validada', () => {
    const junk = [null, 'x', { sem: 'tipo' }, { type: 24, items: 'x' }, { type: 24, items: [null] }];
    expect(visitComponentsV2(junk, () => undefined)).toEqual(junk);
  });
});

describe('o que usa o percurso enxerga itens e grupos', () => {
  it('soma de caracteres inclui o texto dentro dos itens, e só texto', () => {
    expect(componentsV2TotalChars(everywhere as ComponentV2[])).toBe(
      ['raiz', 'ao lado', 'cartão', 'item 1', 'item 2'].join('').length,
    );
  });

  it('lugares de ação: linha, ao lado do texto, dentro do item e no "⋯"', () => {
    const tree = [
      row(slot('a')),
      beside('t', slot('b')),
      collapsible(item(row(slot('c'), menu(['https://delfus.app/acao/d'])))),
    ];
    expect([...actionSlotIds(tree)]).toEqual(['a', 'b', 'c', 'd']);
  });

  // Segurança: o cartão sem login é barrado por esta lista (#645, item 25).
  it('links clicáveis: botões, itens do "⋯" e links no texto, inclusive em item fechado', () => {
    const tree = [
      card(
        text('veja [aqui](https://texto.co/a) ou https://solto.co'),
        row(link('https://botao.co'), menu(['https://menu.co'])),
        collapsible({
          label: 'https://titulo.co',
          description: 'https://descricao.co',
          components: [text('<https://fechado.co>'), beside('t', menu(['https://lado.co']))],
        }),
      ),
    ];
    expect(clickableUrlsV2(tree)).toEqual([
      'https://texto.co/a',
      'https://solto.co',
      'https://botao.co',
      'https://menu.co',
      'https://titulo.co',
      'https://descricao.co',
      'https://fechado.co',
      'https://lado.co',
    ]);
  });
});

describe('painel com ação dentro dos blocos novos', () => {
  const action = { kind: 'reply_text' as const, text: 'oi' };
  const button = (id: string) => ({ id, type: 'button' as const, label: id, action });
  const select = { id: 's', type: 'select' as const, options: [{ id: 'o', label: 'o', action }] };
  const panel = (componentsV2: unknown[], components: unknown[]) =>
    interactivePanelSchema.safeParse({ id: 'p', name: 'p', componentsV2, components });
  const texts = (n: number) => Array.from({ length: n }, (_, i) => text(`t${i}`));

  it('ação com lugar no item ou no "⋯" não conta duas vezes no teto de 40', () => {
    // bloco + linha + botão + 37 textos = 40; contado de novo passaria
    const inItem = (n: number) => [collapsible(item(row(slot('a')), ...texts(n)))];
    expect(panel(inItem(37), [button('a')]).success).toBe(true);
    expect(panel(inItem(38), [button('a')]).success).toBe(false);
    // linha + "⋯" + item + 37 textos = 40
    const inMenu = (n: number) => [row(menu(['https://delfus.app/acao/a'])), ...texts(n)];
    expect(panel(inMenu(37), [button('a')]).success).toBe(true);
    expect(panel(inMenu(38), [button('a')]).success).toBe(false);
  });

  it('menu de seleção não cabe no "⋯" nem divide a linha com ele', () => {
    const inMenu = [row(menu(['https://delfus.app/acao/s']))];
    expect(panel(inMenu, [select]).success).toBe(false);
    expect(panel(inMenu, [{ ...button('s') }]).success).toBe(true);

    const sameRow = [row(slot('s'), menu(['https://delfus.app']))];
    expect(panel(sameRow, [select]).success).toBe(false);
    expect(panel(sameRow, [{ ...button('s') }]).success).toBe(true);
    expect(panel([row(slot('s')), row(menu(['https://delfus.app']))], [select]).success).toBe(true);
  });
});
