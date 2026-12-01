import { describe, expect, it } from 'vitest';
import {
  FORM_LIMITS,
  formFieldSchema,
  formSchema,
  formsConfigSchema,
  panelActionSchema,
} from '../src/index';
import { VALID_FORMS, INVALID_FORMS } from '../src/fixtures/forms';

const CHANNEL = '323456789012345678';
const text = (id: string, extra: Record<string, unknown> = {}) => ({ id, type: 'text', label: `Pergunta ${id}`, ...extra });
const opts = (n: number) => Array.from({ length: n }, (_, i) => ({ value: `v${i}`, label: `Opção ${i}` }));
const form = (extra: Record<string, unknown> = {}) => ({
  id: 'inscricao',
  name: 'Inscrição na staff',
  title: 'Inscrição',
  fields: [text('nome')],
  destination: { type: 'channel', channelId: CHANNEL },
  ...extra,
});

// Quebra se o contrato aceitar algo que o Discord recusa no modal (o botão não abriria)
// ou recusar algo que o Discord aceita.
describe('formulário como entidade (0.16.0)', () => {
  it('aceita o mínimo e preenche os padrões', () => {
    const f = formSchema.parse(form());
    expect(f.enabled).toBe(true);
    expect(f.fields[0]).toMatchObject({ type: 'text', style: 'short', required: true });
  });

  it('aceita cada tipo de campo que o modal aceita, nos limites do Discord', () => {
    const fields = [
      text('t', { style: 'paragraph', minLength: 10, maxLength: 4000, placeholder: 'x'.repeat(100), description: 'd'.repeat(100) }),
      { id: 's', type: 'select', label: 'Lista', options: opts(25), minValues: 0, maxValues: 25 },
      { id: 'u', type: 'user', label: 'Quem', maxValues: 25 },
      { id: 'r', type: 'role', label: 'Cargo' },
      { id: 'm', type: 'mentionable', label: 'Alguém' },
      { id: 'c', type: 'channel', label: 'Canal', channelTypes: [0, 5] },
      { id: 'f', type: 'file', label: 'Prova', minFiles: 0, maxFiles: 10, fileTypes: ['image', '.pdf'] },
      { id: 'o', type: 'radio', label: 'Um só', options: opts(10) },
      { id: 'k', type: 'checkboxes', label: 'Vários', options: opts(10), minValues: 0, maxValues: 10 },
      { id: 'x', type: 'checkbox', label: 'Li as regras' },
      { id: 'b', type: 'text_block', content: 'i'.repeat(1000) },
    ];
    for (const f of fields) {
      const r = formFieldSchema.safeParse(f);
      expect(r.success, `${f.type}: ${JSON.stringify(r.error?.issues)}`).toBe(true);
    }
  });

  it.each([
    ['rótulo com 46', text('a', { label: 'l'.repeat(46) })],
    ['descrição com 101', text('a', { description: 'd'.repeat(101) })],
    ['texto acima de 4000', text('a', { maxLength: 4001 })],
    ['mínimo de texto maior que o máximo', text('a', { minLength: 20, maxLength: 10 })],
    ['lista com 26 opções', { id: 's', type: 'select', label: 'L', options: opts(26) }],
    ['lista sem opções', { id: 's', type: 'select', label: 'L', options: [] }],
    ['opções com o mesmo valor', { id: 's', type: 'select', label: 'L', options: [{ value: 'a', label: 'A' }, { value: 'a', label: 'B' }] }],
    ['lista com máximo acima das opções', { id: 's', type: 'select', label: 'L', options: opts(3), maxValues: 4 }],
    ['seletor com mínimo maior que o máximo', { id: 'u', type: 'user', label: 'U', minValues: 3, maxValues: 2 }],
    ['seletor com 26', { id: 'u', type: 'user', label: 'U', maxValues: 26 }],
    ['escolha única com 1 opção', { id: 'o', type: 'radio', label: 'R', options: opts(1) }],
    ['escolha única com 11 opções', { id: 'o', type: 'radio', label: 'R', options: opts(11) }],
    ['caixas com 11 opções', { id: 'k', type: 'checkboxes', label: 'K', options: opts(11) }],
    ['arquivo com 11', { id: 'f', type: 'file', label: 'F', maxFiles: 11 }],
    ['tipo de arquivo inválido', { id: 'f', type: 'file', label: 'F', fileTypes: ['pdf'] }],
    ['bloco de texto vazio', { id: 'b', type: 'text_block', content: '' }],
    ['bloco de texto com 1001', { id: 'b', type: 'text_block', content: 'i'.repeat(1001) }],
    ['tipo desconhecido', { id: 'z', type: 'date', label: 'Quando' }],
    ['id com espaço', text('a b')],
  ])('campo recusado: %s', (_, field) => {
    expect(formFieldSchema.safeParse(field).success).toBe(false);
  });

  it.each([
    ['título com 46', form({ title: 't'.repeat(46) })],
    ['nome vazio', form({ name: '' })],
    ['sem campos', form({ fields: [] })],
    ['6 componentes (o modal leva no máximo 5, contando os blocos de texto)', form({ fields: [text('a'), text('b'), text('c'), text('d'), { id: 'e', type: 'text_block', content: 'x' }, text('f')] })],
    ['só bloco de texto, sem pergunta', form({ fields: [{ id: 'b', type: 'text_block', content: 'Leia' }] })],
    ['dois campos com o mesmo id', form({ fields: [text('a'), text('a')] })],
    ['destino que não é canal', form({ destination: { type: 'dm' } })],
    ['canal que não é id', form({ destination: { type: 'channel', channelId: 'geral' } })],
    ['6 cargos a marcar', form({ mentionRoleIds: Array.from({ length: 6 }, (_, i) => `4${i}3456789012345678`) })],
    ['confirmação com 2001', form({ confirmation: 'c'.repeat(2001) })],
    ['limite por pessoa acima de 50', form({ limits: { perUserPerDay: 51 } })],
    ['limite por minuto acima de 60', form({ limits: { perFormPerMinute: 61 } })],
    ['fecha antes de abrir', form({ availability: { opensAt: '2026-12-10T00:00:00Z', closesAt: '2026-12-01T00:00:00Z' } })],
    ['data que não é data', form({ availability: { closesAt: 'amanhã' } })],
    ['cargos exigidos vazios', form({ access: { requiredRoleIds: [] } })],
  ])('formulário recusado: %s', (_, f) => {
    expect(formSchema.safeParse(f).success).toBe(false);
  });

  it('aceita disponibilidade, limites e acesso completos', () => {
    const r = formSchema.safeParse(
      form({
        enabled: false,
        confirmation: 'Valeu',
        mentionRoleIds: ['423456789012345678'],
        limits: { perUserPerDay: 50, perFormPerMinute: 60, perFormPerDay: 2000 },
        availability: { onePerUser: true, opensAt: '2026-12-01T00:00:00-03:00', closesAt: '2026-12-31T23:59:00Z', maxResponses: 100 },
        access: { requiredRoleIds: ['523456789012345678'] },
      }),
    );
    expect(r.success, JSON.stringify(r.error?.issues)).toBe(true);
  });

  it(`até ${FORM_LIMITS.FORMS_MAX} formulários por servidor, ids únicos`, () => {
    const many = (n: number) => ({ items: Array.from({ length: n }, (_, i) => form({ id: `f${i}` })) });
    expect(formsConfigSchema.safeParse(many(25)).success).toBe(true);
    expect(formsConfigSchema.safeParse(many(26)).success).toBe(false);
    expect(formsConfigSchema.safeParse({ items: [form(), form()] }).success).toBe(false);
    expect(formsConfigSchema.parse({})).toEqual({ version: 1, items: [] });
  });

  it('chave desconhecida (de uma versão futura) é ignorada, não recusada', () => {
    const r = formSchema.safeParse(form({ onEscalate: [{ type: 'x' }], theme: 'azul' }));
    expect(r.success).toBe(true);
  });

  it('o botão só aponta para o formulário', () => {
    expect(panelActionSchema.parse({ kind: 'form', formId: 'inscricao' })).toEqual({ kind: 'form', formId: 'inscricao' });
    expect(panelActionSchema.safeParse({ kind: 'form' }).success).toBe(false);
    expect(panelActionSchema.safeParse({ kind: 'form', formId: 'a b' }).success).toBe(false);
  });
});

describe('fixtures de formulário', () => {
  for (const f of VALID_FORMS) {
    it(`aceita: ${f.name}`, () => {
      const r = formSchema.safeParse(f.form);
      expect(r.success, JSON.stringify(r.error?.issues)).toBe(true);
    });
  }
  for (const f of INVALID_FORMS) {
    it(`recusa: ${f.name}`, () => expect(formSchema.safeParse(f.form).success).toBe(false));
  }
});

// Fase 2 (0.17.0): revisão pela equipe, ações automáticas e post em fórum.
// Quebra se o contrato deixar salvar algo que o bot não consegue cumprir (ação de
// aprovar sem revisão, dois tickets por envio) ou recusar o que a fase 2 promete.
describe('revisão e ações (0.17.0)', () => {
  const ROLE = '423456789012345678';
  const review = { reviewerRoleIds: ['523456789012345678'] };

  it('aceita revisão, ações ao enviar, aprovar e recusar, e o destino em fórum', () => {
    const r = formSchema.safeParse(
      form({
        destination: { type: 'forum', channelId: CHANNEL, tagIds: ['623456789012345678'] },
        review,
        onSubmit: [{ type: 'add_role', roleId: ROLE }],
        onApprove: [
          { type: 'add_role', roleId: '723456789012345678' },
          { type: 'remove_role', roleId: ROLE },
          { type: 'open_ticket', categoryId: 'suporte' },
        ],
        onReject: [{ type: 'remove_role', roleId: ROLE }],
      })
    );
    expect(r.success, JSON.stringify(r.success ? null : r.error.issues)).toBe(true);
    if (r.success) expect(r.data.review?.notifyMember).toBe(true);
  });

  // teste às cegas da fase 2: o dono sozinho quer decidir sem criar cargo. Quebra se a
  // revisão voltar a exigir cargo.
  it('revisão sem cargo vale: só quem tem Gerenciar servidor decide', () => {
    expect(formSchema.safeParse(form({ review: { reviewerRoleIds: [] } })).success).toBe(true);
  });

  it('formulário da 0.16 continua valendo, sem revisão nem ações', () => {
    expect(formSchema.safeParse(form()).success).toBe(true);
  });

  it.each([
    ['aprovar sem revisão', { onApprove: [{ type: 'add_role', roleId: ROLE }] }],
    ['recusar sem revisão', { onReject: [{ type: 'add_role', roleId: ROLE }] }],
    ['revisão com 11 cargos', { review: { reviewerRoleIds: Array.from({ length: 11 }, (_, i) => `5234567890123456${10 + i}`) } }],
    ['dois tickets na mesma lista', { review, onApprove: [{ type: 'open_ticket', categoryId: 'a' }, { type: 'open_ticket', categoryId: 'b' }] }],
    ['ticket ao enviar e ao aprovar', { review, onSubmit: [{ type: 'open_ticket', categoryId: 'a' }], onApprove: [{ type: 'open_ticket', categoryId: 'b' }] }],
    ['dar e tirar o mesmo cargo', { onSubmit: [{ type: 'add_role', roleId: ROLE }, { type: 'remove_role', roleId: ROLE }] }],
    ['6 ações', { onSubmit: Array.from({ length: 6 }, (_, i) => ({ type: 'add_role', roleId: `4234567890123456${10 + i}` })) }],
    ['ação desconhecida', { onSubmit: [{ type: 'ban' }] }],
    ['fórum com 6 tags', { destination: { type: 'forum', channelId: CHANNEL, tagIds: Array.from({ length: 6 }, (_, i) => `6234567890123456${10 + i}`) } }],
  ])('recusa %s', (_n, extra) => {
    expect(formSchema.safeParse(form(extra)).success).toBe(false);
  });
});

// 0.18.0: tags do fórum que acompanham a decisão (#534, item I). Quebra se o contrato
// deixar salvar uma combinação que o post não comporta (mais de 5 tags quando a tag
// de decisão entra) ou em que a troca de tag tiraria uma tag fixa do envio.
describe('tags na decisão (0.18.0)', () => {
  const review = { reviewerRoleIds: [] };
  const tag = (n: number): string => `6234567890123456${10 + n}`;
  const forum = (extra: Record<string, unknown>) => ({
    destination: { type: 'forum', channelId: CHANNEL, ...extra },
  });

  it('aceita aguardando, aprovado e recusado com a revisão ligada, ao lado de 4 tags do envio', () => {
    const r = formSchema.safeParse(
      form({
        review,
        ...forum({
          tagIds: [tag(0), tag(1), tag(2), tag(3)],
          pendingTagId: tag(4),
          approvedTagId: tag(5),
          rejectedTagId: tag(6),
        }),
      })
    );
    expect(r.success, JSON.stringify(r.success ? null : r.error.issues)).toBe(true);
    // as três chegam ao bot (não somem no parse)
    if (r.success) {
      expect(r.data.destination).toMatchObject({ pendingTagId: tag(4), approvedTagId: tag(5), rejectedTagId: tag(6) });
    }
  });

  it('uma tag só de decisão também vale (só a de aprovado)', () => {
    expect(formSchema.safeParse(form({ review, ...forum({ approvedTagId: tag(5) }) })).success).toBe(true);
  });

  it.each([
    ['tag de decisão sem revisão', forum({ pendingTagId: tag(4) })],
    ['aguardando igual a aprovado', { review, ...forum({ pendingTagId: tag(4), approvedTagId: tag(4) }) }],
    ['aprovado igual a recusado', { review, ...forum({ approvedTagId: tag(5), rejectedTagId: tag(5) }) }],
    ['tag de decisão que também é do envio', { review, ...forum({ tagIds: [tag(0)], rejectedTagId: tag(0) }) }],
    [
      '5 tags do envio e uma de decisão (passaria de 5 no post)',
      { review, ...forum({ tagIds: [0, 1, 2, 3, 4].map(tag), approvedTagId: tag(5) }) },
    ],
  ])('recusa %s', (_n, extra) => {
    expect(formSchema.safeParse(form(extra)).success).toBe(false);
  });

  it('o erro aponta para o campo da tag', () => {
    const r = formSchema.safeParse(form({ review, ...forum({ pendingTagId: tag(4), approvedTagId: tag(4) }) }));
    expect(r.success ? [] : r.error.issues.map((i) => i.path.join('.'))).toContain('destination.approvedTagId');
  });
});
