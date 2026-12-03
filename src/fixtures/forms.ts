/**
 * Formulários (0.16.0; revisão e ações na 0.17.0) para os consumidores testarem contra o contrato real.
 * O botão aponta com `{ kind: 'form', formId }`; o formulário mora em
 * `settings.forms.items`.
 */
export const VALID_FORMS = [
  {
    name: 'denúncia mínima',
    form: {
      id: 'denuncia',
      name: 'Denúncias',
      title: 'Denúncia',
      fields: [{ id: 'oque', type: 'text', label: 'O que aconteceu?', style: 'paragraph' }],
      destination: { type: 'channel', channelId: '323456789012345678' },
    },
  },
  {
    name: 'inscrição com todos os tipos de campo',
    form: {
      id: 'staff',
      name: 'Inscrição na staff',
      title: 'Inscrição na staff',
      fields: [
        { id: 'aviso', type: 'text_block', content: 'Leia as regras antes de enviar.' },
        { id: 'idade', type: 'radio', label: 'Faixa de idade', options: [
          { value: 'menor', label: 'Menos de 16' },
          { value: 'maior', label: '16 ou mais' },
        ] },
        { id: 'areas', type: 'checkboxes', label: 'Áreas', options: [
          { value: 'mod', label: 'Moderação' },
          { value: 'eventos', label: 'Eventos' },
        ], minValues: 1 },
        { id: 'prova', type: 'file', label: 'Print', required: false, maxFiles: 3, fileTypes: ['image'] },
        { id: 'regras', type: 'checkbox', label: 'Li as regras' },
      ],
      destination: { type: 'channel', channelId: '323456789012345678' },
      mentionRoleIds: ['423456789012345678'],
      confirmation: 'Recebemos sua inscrição.',
      limits: { perUserPerDay: 1 },
      availability: { onePerUser: true, closesAt: '2026-12-31T23:59:00Z' },
      access: { requiredRoleIds: ['523456789012345678'] },
    },
  },
  {
    name: 'candidatura com revisão, ações e post em fórum (0.17.0)',
    form: {
      id: 'candidatura',
      name: 'Candidatura',
      title: 'Candidatura',
      fields: [{ id: 'porque', type: 'text', label: 'Por que quer entrar?', style: 'paragraph' }],
      destination: { type: 'forum', channelId: '323456789012345678', tagIds: ['623456789012345678'] },
      review: { reviewerRoleIds: ['523456789012345678'] },
      onSubmit: [{ type: 'add_role', roleId: '423456789012345678' }],
      onApprove: [
        { type: 'remove_role', roleId: '423456789012345678' },
        { type: 'add_role', roleId: '723456789012345678' },
        { type: 'open_ticket', categoryId: 'entrevista' },
      ],
      onReject: [{ type: 'remove_role', roleId: '423456789012345678' }],
    },
  },
  {
    name: 'post em fórum com tags que acompanham a decisão (0.18.0)',
    form: {
      id: 'recrutamento',
      name: 'Recrutamento',
      title: 'Recrutamento',
      fields: [{ id: 'porque', type: 'text', label: 'Por que quer entrar?', style: 'paragraph' }],
      destination: {
        type: 'forum',
        channelId: '323456789012345678',
        tagIds: ['623456789012345678'],
        pendingTagId: '623456789012345679',
        approvedTagId: '623456789012345680',
        rejectedTagId: '623456789012345681',
      },
      review: { reviewerRoleIds: [] },
    },
  },
] as const;

export const INVALID_FORMS = [
  {
    name: 'título acima de 45 caracteres',
    form: { ...VALID_FORMS[0].form, title: 'Formulário de inscrição para a equipe de moderação' },
  },
  {
    name: '6 componentes',
    form: {
      ...VALID_FORMS[0].form,
      fields: Array.from({ length: 6 }, (_, i) => ({ id: `p${i}`, type: 'text', label: `P${i}` })),
    },
  },
  {
    name: 'escolha única com 1 opção',
    form: {
      ...VALID_FORMS[0].form,
      fields: [{ id: 'r', type: 'radio', label: 'R', options: [{ value: 'a', label: 'A' }] }],
    },
  },
] as const;
