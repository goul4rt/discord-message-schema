/**
 * Bloco que abre e fecha (24), menu "⋯" (25), item dele (26) e tamanho da miniatura (0.22.0).
 *
 * Cada inválida traz a `twin`: a mesma mensagem sem o defeito, que o contrato aceita. Assim a
 * recusa é pelo motivo do nome, e não por outra coisa torta no exemplo.
 */
const V2 = 32768;
const text = (content = 'Seja gentil.') => ({ type: 10, content });
const texts = (n: number) => Array.from({ length: n }, (_, i) => text(`t${i}`));
const button = (label = 'Site') => ({ type: 2, style: 5, label, url: 'https://delfus.app' });
const buttons = (n: number) => Array.from({ length: n }, (_, i) => button(`b${i}`));
const image = { media: { url: 'https://delfus.app/a.png' } };
const thumbnail = (extra: object = {}) => ({ type: 11, ...image, ...extra });
const row = (components: unknown[]) => ({ type: 1, components });
const section = (accessory: object) => ({ type: 9, components: [text()], accessory });
const card = (components: unknown[]) => ({ type: 17, components });

const item = (components: unknown[] = [text()], extra: object = {}) => ({
  label: 'Regras',
  components,
  ...extra,
});
const items = (n: number) => Array.from({ length: n }, (_, i) => ({ ...item(), label: `Item ${i}` }));
const collapsible = (list: unknown[] = [item()]) => ({ type: 24, items: list });

const menuItem = (extra: object = {}) => ({
  type: 26,
  style: 3,
  label: 'Suporte',
  url: 'https://delfus.app',
  ...extra,
});
const menuItems = (n: number) => Array.from({ length: n }, (_, i) => menuItem({ label: `m${i}` }));
const menu = (groups: unknown[] = [{ components: [menuItem()] }]) => ({ type: 25, groups });
const groups = (n: number) => Array.from({ length: n }, () => ({ components: [menuItem()] }));

const v2 = (...components: unknown[]) => ({ flags: V2, components });

export const VALID_BLOCK_MESSAGES = [
  {
    name: 'bloco que abre e fecha com tudo que cabe num item',
    message: v2(
      collapsible([
        item(
          [
            text(),
            section(thumbnail({ size: 4 })),
            section(menu()),
            { type: 12, items: [image] },
            { type: 14, divider: true },
            row([button(), menu()]),
          ],
          { description: 'Antes de participar', expanded: true },
        ),
      ]),
    ),
  },
  { name: 'bloco que abre e fecha dentro do cartão', message: v2(card([collapsible()])) },
  { name: '10 itens', message: v2(collapsible(items(10))) },
  {
    name: 'item com título e descrição de 100',
    message: v2(collapsible([item([text()], { label: 'a'.repeat(100), description: 'b'.repeat(100) })])),
  },
  {
    name: 'menu "⋯" com 4 botões, grupos com título e item completo',
    message: v2(
      row([
        ...buttons(4),
        menu([
          { label: 'g'.repeat(80), components: menuItems(5) },
          {
            components: [
              menuItem({ description: 'Fale com a equipe', emoji: { name: '🛟' }, disabled: true }),
              ...menuItems(2),
            ],
          },
        ]),
      ]),
    ),
  },
  { name: 'menu "⋯" ao lado do texto', message: v2(section(menu())) },
  {
    name: 'ação no "⋯": link reservado com o id do componente',
    message: v2(row([menu([{ components: [menuItem({ url: 'https://delfus.app/acao/vip' })] }])])),
  },
  {
    name: '4.000 caracteres somados dentro dos itens',
    message: v2(collapsible([item([text('a'.repeat(2000))]), item([text('b'.repeat(2000))])])),
  },
  // o bloco e o conteúdo contam; os itens, não: 1 + 39
  { name: '40 componentes com o conteúdo dos itens', message: v2(collapsible([item(texts(20)), item(texts(19))])) },
  // linha + "⋯" + 8 itens = 10, mais 30 textos
  { name: '40 componentes com os itens do "⋯"', message: v2(row([menu([{ components: menuItems(8) }])]), ...texts(30)) },
  ...[0, 1, 2, 3, 4].map((size) => ({
    name: `miniatura de tamanho ${size}`,
    message: v2(section(thumbnail({ size }))),
  })),
  { name: 'miniatura sem tamanho (formato até 0.21)', message: v2(section(thumbnail())) },
];

export const INVALID_BLOCK_MESSAGES = [
  {
    name: 'bloco que abre e fecha dentro de outro',
    message: v2(collapsible([item([collapsible()])])),
    twin: v2(collapsible([item([text()])])),
  },
  {
    name: 'cartão dentro do item',
    message: v2(collapsible([item([card([text()])])])),
    twin: v2(card([collapsible([item([text()])])])),
  },
  { name: '11 itens', message: v2(collapsible(items(11))), twin: v2(collapsible(items(10))) },
  { name: 'bloco sem itens', message: v2(collapsible([])), twin: v2(collapsible(items(1))) },
  { name: 'item sem conteúdo', message: v2(collapsible([item([])])), twin: v2(collapsible([item()])) },
  {
    name: 'item sem título',
    message: v2(collapsible([item([text()], { label: '' })])),
    twin: v2(collapsible([item([text()], { label: 'a' })])),
  },
  {
    name: 'título do item com 101',
    message: v2(collapsible([item([text()], { label: 'a'.repeat(101) })])),
    twin: v2(collapsible([item([text()], { label: 'a'.repeat(100) })])),
  },
  {
    name: 'descrição do item com 101',
    message: v2(collapsible([item([text()], { description: 'a'.repeat(101) })])),
    twin: v2(collapsible([item([text()], { description: 'a'.repeat(100) })])),
  },
  {
    name: 'botão com identificador próprio dentro do item',
    message: v2(collapsible([item([row([{ type: 2, style: 1, label: 'x', custom_id: 'tk_close_7' }])])])),
    twin: v2(collapsible([item([row([{ type: 2, style: 5, label: 'x', url: 'https://delfus.app' }])])])),
  },
  {
    name: '9 ações no "⋯" (grupo só)',
    message: v2(row([menu([{ components: menuItems(9) }])])),
    twin: v2(row([menu([{ components: menuItems(8) }])])),
  },
  {
    name: '9 ações no "⋯" (somando os grupos)',
    message: v2(row([menu([{ components: menuItems(4) }, { components: menuItems(5) }])])),
    twin: v2(row([menu([{ components: menuItems(4) }, { components: menuItems(4) }])])),
  },
  { name: '9 grupos no "⋯"', message: v2(row([menu(groups(9))])), twin: v2(row([menu(groups(8))])) },
  { name: '"⋯" sem grupo', message: v2(row([menu([])])), twin: v2(row([menu(groups(1))])) },
  {
    name: 'grupo vazio no "⋯"',
    message: v2(row([menu([{ components: [] }, { components: [menuItem()] }])])),
    twin: v2(row([menu([{ components: [menuItem()] }])])),
  },
  {
    name: 'item do "⋯" com identificador próprio (ação de outra parte do bot)',
    message: v2(row([menu([{ components: [{ type: 26, style: 1, label: 'x', custom_id: 'tk_close_7' }] }])])),
    twin: v2(row([menu([{ components: [{ type: 26, style: 3, label: 'x', url: 'https://delfus.app' }] }])])),
  },
  {
    name: 'item do "⋯" de link que também leva identificador',
    message: v2(row([menu([{ components: [menuItem({ custom_id: 'tk_close_7' })] }])])),
    twin: v2(row([menu([{ components: [menuItem()] }])])),
  },
  {
    name: 'link do item do "⋯" com 513',
    message: v2(row([menu([{ components: [menuItem({ url: `https://a.co/${'a'.repeat(500)}` })] }])])),
    twin: v2(row([menu([{ components: [menuItem({ url: `https://a.co/${'a'.repeat(499)}` })] }])])),
  },
  {
    name: 'link do item do "⋯" que não é http',
    message: v2(row([menu([{ components: [menuItem({ url: 'javascript:alert(1)' })] }])])),
    twin: v2(row([menu([{ components: [menuItem({ url: 'http://delfus.app' })] }])])),
  },
  {
    name: 'nome do item do "⋯" com 81',
    message: v2(row([menu([{ components: [menuItem({ label: 'a'.repeat(81) })] }])])),
    twin: v2(row([menu([{ components: [menuItem({ label: 'a'.repeat(80) })] }])])),
  },
  {
    name: '5 botões e um "⋯" na mesma linha',
    message: v2(row([...buttons(5), menu()])),
    twin: v2(row([...buttons(4), menu()])),
  },
  { name: '"⋯" solto na raiz', message: v2(menu()), twin: v2(row([menu()])) },
  { name: '"⋯" solto no cartão', message: v2(card([menu()])), twin: v2(card([row([menu()])])) },
  {
    name: '"⋯" na mensagem clássica (só existe em blocos)',
    message: { content: 'oi', components: [row([menu()])] },
    twin: { content: 'oi', components: [row([button()])] },
  },
  {
    name: 'mais de 4.000 caracteres somados dentro dos itens',
    message: v2(collapsible([item([text('a'.repeat(2000))]), item([text('b'.repeat(2001))])])),
    twin: v2(collapsible([item([text('a'.repeat(2000))]), item([text('b'.repeat(2000))])])),
  },
  {
    name: '41 componentes com o conteúdo dos itens',
    message: v2(collapsible([item(texts(20)), item(texts(20))])),
    twin: v2(collapsible([item(texts(20)), item(texts(19))])),
  },
  {
    name: '41 componentes com os itens do "⋯"',
    message: v2(row([menu([{ components: menuItems(8) }])]), ...texts(31)),
    twin: v2(row([menu([{ components: menuItems(8) }])]), ...texts(30)),
  },
  {
    name: 'miniatura de tamanho 5',
    message: v2(section(thumbnail({ size: 5 }))),
    twin: v2(section(thumbnail({ size: 4 }))),
  },
];
