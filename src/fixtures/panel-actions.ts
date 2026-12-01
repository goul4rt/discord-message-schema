/**
 * Ações de botão/menu de painel (contrato). Os repos consumidores passam
 * estas fixtures pelo `panelActionSchema` para detectar drift de versão:
 * o formato de antes da 0.15.0 continua válido, e os campos novos (`dm`,
 * `removeRoleIds`) são opcionais.
 */
export const VALID_PANEL_ACTIONS = [
  {
    name: 'resposta em texto no servidor (formato até 0.14)',
    action: { kind: 'reply_text', text: 'Regras no #regras', ephemeral: true },
  },
  {
    name: 'resposta em texto por DM',
    action: { kind: 'reply_text', text: 'Informações do VIP: ...', ephemeral: true, dm: true },
  },
  {
    name: 'mensagem do criador por DM',
    action: { kind: 'saved_message', savedMessageId: 'sm_vip', ephemeral: true, dm: true },
  },
  {
    name: 'resposta das Automações por DM',
    action: { kind: 'saved_msg', customResponseId: 'cr_vip', ephemeral: true, dm: true },
  },
  {
    name: 'cargo liga/desliga (formato até 0.14)',
    action: { kind: 'role', roleId: '123456789012345678', mode: 'toggle' },
  },
  {
    name: 'verificação: dá membro e tira não verificado',
    action: {
      kind: 'role',
      roleId: '123456789012345678',
      mode: 'add',
      removeRoleIds: ['223456789012345678'],
    },
  },
] as const;

export const INVALID_PANEL_ACTIONS = [
  {
    name: 'troca que tira o próprio cargo dado',
    action: {
      kind: 'role',
      roleId: '123456789012345678',
      removeRoleIds: ['123456789012345678'],
    },
  },
  {
    name: 'troca com mais de 5 cargos a tirar',
    action: {
      kind: 'role',
      roleId: '123456789012345678',
      removeRoleIds: Array.from({ length: 6 }, (_, i) => `3${i}3456789012345678`),
    },
  },
  {
    name: 'dm que não é booleano',
    action: { kind: 'reply_text', text: 'oi', dm: 'sim' },
  },
] as const;
