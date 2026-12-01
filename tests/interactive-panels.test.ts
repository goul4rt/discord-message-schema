import { describe, expect, it } from 'vitest';
import {
  ACTION_SLOT_URL,
  actionSlotIds,
  interactivePanelsConfigSchema,
  panelActionSchema,
  interactivePanelSchema,
  panelGateSchema,
} from '../src/schema/interactive-panels';
import { embedSchema } from '../src/schema/embed';

const ROLE = '123456789012345678';

describe('panelActionSchema', () => {
  it('aceita reply_text, role, saved_msg e saved_message', () => {
    expect(panelActionSchema.safeParse({ kind: 'reply_text', text: 'oi', ephemeral: true }).success).toBe(true);
    expect(panelActionSchema.safeParse({ kind: 'role', roleId: ROLE, mode: 'toggle' }).success).toBe(true);
    expect(panelActionSchema.safeParse({ kind: 'saved_msg', customResponseId: 'abc', ephemeral: false }).success).toBe(true);
    expect(panelActionSchema.safeParse({ kind: 'saved_message', savedMessageId: 'sm1', ephemeral: true }).success).toBe(true);
  });
  it('role: só um por vez e mensagens próprias são opcionais', () => {
    const full = {
      kind: 'role',
      roleId: ROLE,
      mode: 'toggle',
      exclusive: true,
      messageOnAdd: 'Você recebeu {cargo}!',
      messageOnRemove: 'Você perdeu {cargo}!',
    };
    expect(panelActionSchema.parse(full)).toEqual(full);
    expect(panelActionSchema.parse({ kind: 'role', roleId: ROLE })).toEqual({ kind: 'role', roleId: ROLE, mode: 'toggle' });
    expect(panelActionSchema.safeParse({ ...full, messageOnAdd: 'x'.repeat(2001) }).success).toBe(false);
  });
  it('ticket_open: exige categoryId (id da categoria de tickets, até 40)', () => {
    expect(panelActionSchema.parse({ kind: 'ticket_open', categoryId: 'denuncia' })).toEqual({
      kind: 'ticket_open',
      categoryId: 'denuncia',
    });
    expect(panelActionSchema.safeParse({ kind: 'ticket_open' }).success).toBe(false);
    expect(panelActionSchema.safeParse({ kind: 'ticket_open', categoryId: '' }).success).toBe(false);
    expect(panelActionSchema.safeParse({ kind: 'ticket_open', categoryId: 'x'.repeat(41) }).success).toBe(false);
  });

  it('saved_message: ephemeral defaulta pra true e exige savedMessageId', () => {
    const parsed = panelActionSchema.parse({ kind: 'saved_message', savedMessageId: 'sm1' });
    expect(parsed).toEqual({ kind: 'saved_message', savedMessageId: 'sm1', ephemeral: true });
    expect(panelActionSchema.safeParse({ kind: 'saved_message', savedMessageId: '' }).success).toBe(false);
  });
  it('rejeita kind desconhecido', () => {
    expect(panelActionSchema.safeParse({ kind: 'ban', userId: '1' }).success).toBe(false);
  });
});

describe('interactivePanelsConfigSchema', () => {
  it('aceita um painel com botão + gate', () => {
    const ok = interactivePanelsConfigSchema.safeParse({
      enabled: true,
      panels: [
        {
          id: 'p1',
          name: 'Painel',
          enabled: true,
          channelId: ROLE,
          components: [
            {
              id: 'b1',
              type: 'button',
              label: 'Pegar cargo',
              style: 'primary',
              gate: { allowedRoleIds: [ROLE], denyMessage: 'Sem acesso' },
              action: { kind: 'role', roleId: ROLE, mode: 'toggle' },
            },
          ],
        },
      ],
    });
    expect(ok.success).toBe(true);
  });
  it('gate aceita só a tag do servidor e rejeita gate vazio', () => {
    expect(panelGateSchema.safeParse({ requireServerTag: true }).success).toBe(true);
    expect(panelGateSchema.safeParse({ allowedRoleIds: [] }).success).toBe(false);
    expect(panelGateSchema.safeParse({ requireServerTag: false }).success).toBe(false);
  });
  it('gate aceita DM de perda de tag (texto ou mensagem salva)', () => {
    expect(panelGateSchema.safeParse({ requireServerTag: true, tagLossDm: { kind: 'text', text: 'Volte!' } }).success).toBe(true);
    expect(panelGateSchema.safeParse({ requireServerTag: true, tagLossDm: { kind: 'saved_message', savedMessageId: 'm1' } }).success).toBe(true);
    expect(panelGateSchema.safeParse({ requireServerTag: true, tagLossDm: { kind: 'text', text: '' } }).success).toBe(false);
  });
  it('aceita painel sem canal (só dentro de outra resposta)', () => {
    const ok = interactivePanelsConfigSchema.safeParse({
      enabled: true,
      panels: [{ id: 'p', name: 'x', components: [{ id: 'b', type: 'button', label: 'x', action: { kind: 'reply_text', text: 'oi' } }] }],
    });
    expect(ok.success).toBe(true);
  });
  it('rejeita botão sem ação', () => {
    const bad = interactivePanelsConfigSchema.safeParse({
      enabled: true,
      panels: [{ id: 'p', name: 'x', enabled: true, channelId: ROLE, components: [{ id: 'b', type: 'button', label: 'x' }] }],
    });
    expect(bad.success).toBe(false);
  });
  it('default de enabled e defaults de ação aplicam', () => {
    const parsed = interactivePanelsConfigSchema.parse({});
    expect(parsed.enabled).toBe(false);
    expect(parsed.panels).toEqual([]);
  });
});

describe('interactivePanelSchema com embed', () => {
  it('aceita um painel com embed no corpo', () => {
    const panel = {
      id: 'p1',
      name: 'X',
      enabled: true,
      channelId: ROLE,
      components: [{ id: 'b1', type: 'button', label: 'Ok', action: { kind: 'reply_text', text: 'oi' } }],
      embed: { title: 'Olá', description: 'corpo' },
    };
    const result = interactivePanelSchema.safeParse(panel);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.embed).toBeDefined();
      expect(result.data.embed?.title).toBe('Olá');
    }
  });

  it('painel sem embed continua válido (backward-compat)', () => {
    const panel = {
      id: 'p1',
      name: 'X',
      enabled: true,
      channelId: ROLE,
      components: [{ id: 'b1', type: 'button', label: 'Ok', action: { kind: 'reply_text', text: 'oi' } }],
    };
    const result = interactivePanelSchema.safeParse(panel);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.embed).toBeUndefined();
    }
  });
});

describe('interactivePanelSchema com componentsV2 (corpo V2)', () => {
  const base = {
    id: 'p1',
    name: 'X',
    enabled: true,
    channelId: ROLE,
    components: [{ id: 'b1', type: 'button', label: 'Ok', action: { kind: 'reply_text', text: 'oi' } }],
  };
  const v2Body = [{ type: 10, content: 'corpo em blocos' }];

  it('aceita um painel com componentsV2 no corpo', () => {
    const result = interactivePanelSchema.safeParse({ ...base, componentsV2: v2Body });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.componentsV2).toHaveLength(1);
  });

  it('embed e componentsV2 são mutuamente exclusivos', () => {
    const result = interactivePanelSchema.safeParse({
      ...base,
      embed: { title: 'Olá' },
      componentsV2: v2Body,
    });
    expect(result.success).toBe(false);
  });

  it('componentsV2 não aceita content (Discord rejeita content com a flag V2)', () => {
    const result = interactivePanelSchema.safeParse({
      ...base,
      content: 'texto',
      componentsV2: v2Body,
    });
    expect(result.success).toBe(false);
  });

  it('painel sem componentsV2 continua válido (backward-compat), inclusive com embed+content', () => {
    expect(interactivePanelSchema.safeParse({ ...base, content: 'oi', embed: { title: 'T' } }).success).toBe(true);
  });

  it('componentsV2 vazio é rejeitado (usar undefined para modo clássico)', () => {
    expect(interactivePanelSchema.safeParse({ ...base, componentsV2: [] }).success).toBe(false);
  });
});

describe('limites do componentsV2 no painel (0.6.1)', () => {
  const base = {
    id: 'p1',
    name: 'X',
    enabled: true,
    channelId: ROLE,
    components: [{ id: 'b1', type: 'button', label: 'Ok', action: { kind: 'reply_text', text: 'oi' } }],
  };

  it('aceita mais de 10 blocos de topo e para no teto de 40 com as automações (0.11)', () => {
    // 1 botão = 1 linha + 1 botão → sobram 38 blocos.
    const tree = Array.from({ length: 39 }, () => ({ type: 10, content: 'x' }));
    expect(interactivePanelSchema.safeParse({ ...base, componentsV2: tree }).success).toBe(false);
    expect(
      interactivePanelSchema.safeParse({ ...base, componentsV2: tree.slice(0, 38) }).success
    ).toBe(true);
  });

  it('rejeita árvore acima do teto AGREGADO de caracteres do V2', () => {
    // Cada nó passa no limite individual (4000), mas a soma estoura o teto
    // total da mensagem V2.
    const big = [
      { type: 10, content: 'a'.repeat(2500) },
      { type: 10, content: 'b'.repeat(2500) },
    ];
    expect(interactivePanelSchema.safeParse({ ...base, componentsV2: big }).success).toBe(false);
  });
});

describe('vários embeds no painel (0.10.0)', () => {
  const base = {
    id: 'p1',
    name: 'X',
    enabled: true,
    channelId: ROLE,
    components: [{ id: 'b1', type: 'button', label: 'Ok', action: { kind: 'reply_text', text: 'oi' } }],
  };

  it('aceita até 10 embeds e rejeita 11', () => {
    const e = (i: number) => ({ title: `E${i}` });
    const ten = Array.from({ length: 10 }, (_, i) => e(i));
    expect(interactivePanelSchema.safeParse({ ...base, embeds: ten }).success).toBe(true);
    expect(interactivePanelSchema.safeParse({ ...base, embeds: [...ten, e(10)] }).success).toBe(false);
  });

  it('rejeita embed e embeds juntos', () => {
    expect(
      interactivePanelSchema.safeParse({ ...base, embed: { title: 'a' }, embeds: [{ title: 'b' }] }).success
    ).toBe(false);
  });

  it('rejeita embeds que somados passam de 6000 caracteres', () => {
    const big = { description: 'x'.repeat(3500) };
    expect(interactivePanelSchema.safeParse({ ...base, embeds: [big, big] }).success).toBe(false);
  });

  it('embeds e componentsV2 são mutuamente exclusivos', () => {
    expect(
      interactivePanelSchema.safeParse({
        ...base,
        embeds: [{ title: 'a' }],
        componentsV2: [{ type: 10, content: 'x' }],
      }).success
    ).toBe(false);
  });
});

describe('botões com lugar nos blocos não contam duas vezes (0.12.1)', () => {
  const button = (id: string) => ({
    id,
    type: 'button' as const,
    label: id,
    action: { kind: 'reply_text' as const, text: 'oi' },
  });
  const slot = (id: string) => ({ type: 2, style: 5, url: `${ACTION_SLOT_URL}${id}`, label: 'x' });
  const ids = Array.from({ length: 20 }, (_, i) => `b${i}`);
  const rows = [0, 5, 10, 15].map((i) => ({ type: 1, components: ids.slice(i, i + 5).map(slot) }));
  const base = { id: 'p', name: 'p', channelId: ROLE, components: ids.map(button) };

  it('20 botões nos blocos (4 linhas): 24 peças, cabe', () => {
    expect(interactivePanelSchema.safeParse({ ...base, componentsV2: rows }).success).toBe(true);
  });

  it('os mesmos 20 botões sem lugar também cabem (linhas no fim)', () => {
    expect(
      interactivePanelSchema.safeParse({ ...base, componentsV2: [{ type: 10, content: 'oi' }] }).success,
    ).toBe(true);
  });

  it('acha lugar dentro de cartão e ao lado do texto', () => {
    const tree = [
      { type: 17, components: [{ type: 1, components: [slot('a')] }] },
      { type: 9, components: [{ type: 10, content: 't' }], accessory: slot('b') },
    ];
    expect([...actionSlotIds(tree)].sort()).toEqual(['a', 'b']);
  });
});

describe('enviar por DM e troca de cargo (0.15.0)', () => {
  const OTHER = '223456789012345678';

  it('respostas aceitam dm; ausente = responde no servidor como antes', () => {
    for (const action of [
      { kind: 'reply_text', text: 'oi' },
      { kind: 'saved_msg', customResponseId: 'cr1' },
      { kind: 'saved_message', savedMessageId: 'sm1' },
    ]) {
      expect(panelActionSchema.parse({ ...action, dm: true })).toMatchObject({ dm: true });
      expect(panelActionSchema.parse(action)).not.toHaveProperty('dm');
    }
  });

  it('role aceita até 5 cargos a tirar ao dar', () => {
    const five = Array.from({ length: 5 }, (_, i) => `3${i}3456789012345678`);
    expect(panelActionSchema.parse({ kind: 'role', roleId: ROLE, removeRoleIds: five })).toMatchObject({
      removeRoleIds: five,
    });
    expect(
      panelActionSchema.safeParse({ kind: 'role', roleId: ROLE, removeRoleIds: [...five, OTHER] }).success,
    ).toBe(false);
    expect(panelActionSchema.parse({ kind: 'role', roleId: ROLE })).not.toHaveProperty('removeRoleIds');
  });

  it('role não aceita tirar o mesmo cargo que dá', () => {
    const r = panelActionSchema.safeParse({ kind: 'role', roleId: ROLE, removeRoleIds: [OTHER, ROLE] });
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0]?.path).toEqual(['removeRoleIds']);
  });

  it('removeRoleIds só aceita ids de cargo', () => {
    expect(panelActionSchema.safeParse({ kind: 'role', roleId: ROLE, removeRoleIds: ['abc'] }).success).toBe(false);
  });
});

// Formulário (0.16.0). Quebra se o painel conseguir salvar algo que o Discord recusa
// ao abrir o modal (título ou rótulo > 45, mais de 5 campos, resposta > 4000) ou se
// duas perguntas tiverem o mesmo id (as respostas se misturariam no envio).
describe('formulário (0.16.0)', () => {
  const CHANNEL = '323456789012345678';
  const q = (id: string, extra: Record<string, unknown> = {}) => ({ id, label: `Pergunta ${id}`, ...extra });
  const form = (extra: Record<string, unknown> = {}) => ({
    kind: 'form',
    title: 'Inscrição na staff',
    questions: [q('nome')],
    channelId: CHANNEL,
    ...extra,
  });

  it('aceita o mínimo e preenche os padrões de cada pergunta', () => {
    const parsed = panelActionSchema.parse(form());
    expect(parsed).toMatchObject({
      kind: 'form',
      questions: [{ id: 'nome', style: 'short', required: true }],
    });
    expect(parsed).not.toHaveProperty('confirmation');
    expect(parsed).not.toHaveProperty('maxPerDay');
  });

  it('aceita tudo preenchido nos limites do Discord', () => {
    const full = form({
      title: 't'.repeat(45),
      questions: Array.from({ length: 5 }, (_, i) =>
        q(`p${i}`, {
          label: 'l'.repeat(45),
          style: 'paragraph',
          required: false,
          maxLength: 4000,
          placeholder: 'x'.repeat(100),
        }),
      ),
      confirmation: 'Recebemos!',
      mentionRoleIds: Array.from({ length: 5 }, (_, i) => `4${i}3456789012345678`),
      maxPerDay: 50,
    });
    expect(panelActionSchema.safeParse(full).success).toBe(true);
  });

  it.each([
    ['título com 46', form({ title: 't'.repeat(46) })],
    ['título vazio', form({ title: '' })],
    ['sem perguntas', form({ questions: [] })],
    ['6 perguntas', form({ questions: Array.from({ length: 6 }, (_, i) => q(`p${i}`)) })],
    ['rótulo com 46', form({ questions: [q('a', { label: 'l'.repeat(46) })] })],
    ['resposta acima de 4000', form({ questions: [q('a', { maxLength: 4001 })] })],
    ['resposta máxima zero', form({ questions: [q('a', { maxLength: 0 })] })],
    ['exemplo com 101', form({ questions: [q('a', { placeholder: 'x'.repeat(101) })] })],
    ['estilo desconhecido', form({ questions: [q('a', { style: 'select' })] })],
    ['canal que não é id', form({ channelId: 'geral' })],
    ['6 cargos a marcar', form({ mentionRoleIds: Array.from({ length: 6 }, (_, i) => `4${i}3456789012345678`) })],
    ['limite por dia zero', form({ maxPerDay: 0 })],
    ['limite por dia acima de 50', form({ maxPerDay: 51 })],
    ['id de pergunta com espaço', form({ questions: [q('a b')] })],
  ])('recusa: %s', (_, action) => {
    expect(panelActionSchema.safeParse(action).success).toBe(false);
  });

  it('recusa duas perguntas com o mesmo id, apontando as perguntas', () => {
    const r = panelActionSchema.safeParse(form({ questions: [q('a'), q('a', { label: 'Outra' })] }));
    expect(r.success).toBe(false);
    if (!r.success) expect(r.error.issues[0]?.path).toEqual(['questions']);
  });

  it('vale em botão e em opção de menu', () => {
    expect(
      interactivePanelSchema.safeParse({
        id: 'p',
        name: 'Formulários',
        channelId: CHANNEL,
        components: [
          { id: 'b', type: 'button', label: 'Inscrever', action: form() },
          { id: 's', type: 'select', options: [{ id: 'o', label: 'Denúncia', action: form() }] },
        ],
      }).success,
    ).toBe(true);
  });
});
