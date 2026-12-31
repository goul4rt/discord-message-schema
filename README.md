# @delfus/discord-message-schema

Contrato compartilhado entre o painel Delfus (front-end) e o discord-bot para
mensagens ricas do Discord: schemas Zod, limites oficiais, placeholders e wire
types do endpoint de envio.

Os schemas são um port adaptado do
[embed-generator](https://github.com/merlinfuchs/embed-generator) de Merlin
Fuchs (MIT) — atribuição mantida em `LICENSE`.

## Instalação

Via git tag (o `prepare` script builda no install):

```bash
npm install github:goul4rt/discord-message-schema#v0.1.0
```

Requer `zod@^4` no projeto consumidor (peer dependency).

## Uso

```ts
import {
  messageSchema,
  sendMessageRequestSchema,
  LIMITS,
  PLACEHOLDERS,
  resolvePlaceholders,
} from '@delfus/discord-message-schema';

// Validar uma mensagem do editor
const result = messageSchema.safeParse(payload);

// Validar o request no bot antes de tocar no Discord
const request = sendMessageRequestSchema.parse(body);

// Resolver placeholders no envio
const resolved = resolvePlaceholders(request.data, {
  server: guild.name,
  memberCount: String(guild.memberCount),
  serverIcon: guild.iconURL() ?? '',
});
```

## Escopo v1

- content (máx 2000), até 10 embeds, até 5 action rows
- **Somente botões de link** são aceitos em components; botões de ação e
  select menus estão descritos no schema (reservados para a feature de actions)
  mas são rejeitados
- `username`/`avatar_url` só no modo `webhook`

## Components V2 (v0.2.0)

Mensagem com a flag `LIMITS.FLAG_COMPONENTS_V2` (32768) troca de contrato:

- **não** aceita `content` nem `embeds` — só `components`
- raiz aceita container (17), text display (10), section (9), separator (14),
  media gallery (12) e action row (1); até 10 componentes
- container não aninha container (o Discord permite um nível só)
- bloco que abre e fecha (24), menu "⋯" (25) e tamanho da miniatura: ver v0.22.0
- teto agregado de `LIMITS.V2_TOTAL_CHARS_MAX` caracteres somando todo text
  display da árvore — use `componentsV2TotalChars()`

**A flag é imutável depois de enviada.** Trocar uma mensagem de V1 para V2 (ou
o inverso) exige apagar e repostar; `message.edit()` falha. Quem consome
precisa comparar a flag da mensagem existente com a do payload antes de editar.

## Fixtures de contrato

`VALID_MESSAGES`, `INVALID_MESSAGES`, `VALID_SEND_REQUESTS` e
`INVALID_SEND_REQUESTS` são exportadas no subpath
`@delfus/discord-message-schema/fixtures` para os repos consumidores rodarem
nos próprios testes e detectarem drift de versão.

## Eventos de drops (v0.7.0)

`eventDropsConfigSchema` (zod 4) é a fonte única da config de eventos de drops
(`GuildEvent.config`), compartilhada por bot e painel. Exporta também
`MECHANICS`, `OUTCOMES`, `RARITIES`, `dropSchema`, `dropOptionSchema` e os tipos
`EventDropsConfig`, `DropConfig`, `DropOption`, `Outcome`, `Mechanic`, `Rarity`.

Os `superRefine` emitem issues com `path` (`['drops', i, 'options' | 'distribution' | 'answers']`,
`['drops', i, 'key']` para duplicado, `['schedule', i, 'drop_key']`), para mapear a campo de formulário.

Fixtures (subpath `/fixtures`): `EVENT_DROPS_HALLOWEEN_2026` (config crua),
`EVENT_DROPS_HALLOWEEN_2026_PARSED` (saída do parse, com defaults) e
`EVENT_DROPS_INVALID` (`{ name, config, expectPath }`).

## Ações de botão: DM e troca de cargo (v0.15.0)

Campos novos em `panelActionSchema`, todos opcionais e sem default: ausentes, o
comportamento é o de antes. Um bot antigo descarta os campos no parse (zod
`object` não estrito) e segue respondendo no servidor / só dando o cargo.

- `dm?: boolean` em `reply_text`, `saved_msg` e `saved_message`: a resposta vai
  para a DM de quem clicou, com o nome do servidor. Se não der (DM fechada,
  limite de DMs por pessoa, resposta com botões/menus com ação), o bot responde
  só para quem clicou, no servidor, e diz por quê.
- `removeRoleIds?: string[]` em `role` (até `ROLE_ACTION_REMOVE_MAX` = 5): ao
  **dar** `roleId`, o bot tira estes cargos (dá primeiro, tira depois). `add`
  tira mesmo se a pessoa já tinha o cargo; `toggle` tira só ao dar e não
  devolve ao tirar; em `remove` não se aplica. Não pode conter o próprio
  `roleId` (issue em `['removeRoleIds']`).

Fixtures (subpath `/fixtures`): `VALID_PANEL_ACTIONS` (formato até 0.14 e
formato novo) e `INVALID_PANEL_ACTIONS`.

## Formulários (v0.16.0)

O formulário é uma entidade própria, guardada em `settings.forms`
(`formsConfigSchema`: `{ version: 1, items: Form[] }`, até 25 por servidor). Um
botão ou uma opção de menu só aponta para ele: `{ kind: 'form', formId }` em
`panelActionSchema`. O bot monta o modal a partir do formulário e posta as
respostas no destino. As respostas nunca vão para o banco.

- `formSchema`: `id`, `name` (interno), `title` (1 a 45, título da janela),
  `enabled`, `fields` (1 a 5 componentes de topo, com pelo menos uma pergunta),
  `destination` e os opcionais `mentionRoleIds` (até 5), `confirmation` (até
  2000), `limits`, `availability` e `access.requiredRoleIds`.
- `formFieldSchema` é uma união por `type`, com os componentes que o modal
  aceita (discord-api-types 0.38):
  - `text` (TextInput curto ou parágrafo);
  - `select` (StringSelect, até 25 opções);
  - `user`, `role`, `mentionable` e `channel` (seletores do Discord, até 25);
  - `file` (FileUpload, até 10 arquivos, `fileTypes` `image`, `video`, `audio`
    ou `.ext`);
  - `radio` (RadioGroup, 2 a 10 opções);
  - `checkboxes` (CheckboxGroup, até 10);
  - `checkbox` (uma caixa);
  - `text_block` (TextDisplay de instrução, conta no limite de 5).
- `destination`: união por `type`: `channel` e, desde a 0.17.0, `forum`
  (`channelId` e até 5 `tagIds`; um post por resposta).
- `FORM_LIMITS` exporta os números para o painel e o bot. `VALID_FORMS` e
  `INVALID_FORMS` estão no subpath `/fixtures`.

Extensão: os objetos não são `strict`, mas o parse **remove** (`strip`) a chave
que não conhece. Quem ainda não a conhece a ignora na leitura e a apaga se
regravar o objeto inteiro. O painel do Delfus, desde a escrita por formulário,
mantém as chaves do formulário salvo que o pacote dele não conhece; ainda assim,
depois que alguém configurar revisão ou ações (0.17.0), não volte o painel para a
0.16.0.

### Revisão e ações (v0.17.0)

- `review`: `reviewerRoleIds` (0 a 10 cargos que decidem; vazio, só quem tem Gerenciar servidor) e `notifyMember`
  (padrão `true`: DM ao membro com a decisão). A mensagem das respostas ganha
  Aprovar, Recusar e Pedir mais informações; o estado da revisão fica na própria
  mensagem, nunca no banco.
- `onSubmit`, `onApprove` e `onReject`: até 5 ações cada
  (`formAutoActionSchema`): `add_role`, `remove_role` e `open_ticket`
  (`categoryId`, ticket com as respostas como primeira mensagem).
  `onApprove`/`onReject` exigem `review`; cada lista abre no máximo um ticket, e
  um envio não abre ticket ao enviar e de novo na decisão; a mesma lista não dá e
  tira o mesmo cargo.
- Um bot 0.16 ignora `review` e as ações (as respostas só chegam) e recusa o
  formulário com destino `forum`. Por isso o bot sobe antes do painel.

### Tags na decisão (v0.18.0)

- `destination` em fórum ganha `pendingTagId`, `approvedTagId` e
  `rejectedTagId` (opcionais, uma tag do fórum cada; `FORM_DECISION_TAG_KEYS`).
  Exigem `review`. O post nasce com `tagIds` + `pendingTagId`; ao aprovar ou
  recusar, o bot tira as tags de decisão e põe a da decisão tomada, mantendo as
  outras. "Pedir mais informações" não mexe em tag.
- As três são diferentes entre si e de fora de `tagIds`. O post tem no máximo uma
  tag de decisão por vez: com qualquer uma definida, `tagIds` cabe em 4.
- Um bot 0.17 remove as três no parse: o post nasce só com `tagIds` e a decisão
  não troca tag. Por isso o bot sobe antes do painel.

Compatibilidade: um bot ou painel com a 0.15 recusa a ação `form` no parse,
porque o `kind` é desconhecido. Por isso o bot sobe antes do painel. Um painel
que nunca salvou um formulário não muda nada.

## Bloco que abre e fecha, menu "⋯" e miniatura (v0.22.0)

Só em mensagens com a flag V2. Especificação: goul4rt/discord-bot#645.

- `collapsibleSchema` (24): 1 a 10 itens, cada um com `label`, `description?`, `expanded?` e
  `components`. Na raiz ou no cartão; dentro do item cabem linha, texto, texto com item ao
  lado, galeria e divisória.
- `overflowMenuSchema` (25): grupos com `label?` e itens, no máximo 8 itens somando os grupos.
  Ocupa uma vaga da linha (`actionRowV2Schema`) ou fica ao lado do texto.
- `menuActionItemSchema` (26): **só link**. Ação usa o link reservado (`ACTION_SLOT_URL` + id
  do componente), como nos botões, e o bot troca ao enviar. `custom_id` é recusado.
- `thumbnailSchema.size`: 0 a 4; ausente = o tamanho de sempre.
- Contagem: o bloco e o conteúdo contam nos 40, os itens dele não; o "⋯" e cada item dele
  contam. O texto dentro dos itens conta nos 4.000; título e descrição do item, não.

**Um percurso só.** `visitComponentsV2(nodes, visit)` passa por todos os nós, inclusive itens e
grupos, e devolve a árvore com as trocas que `visit` pedir. `componentsV2TotalChars`,
`clickableUrlsV2`, `actionSlotIds` e a troca de lugares do bot usam ele. Não percorra a árvore à
mão: o conteúdo de um item fechado passaria despercebido, e **o filtro de link sem login do
painel precisa usar `clickableUrlsV2` na mesma entrega em que subir esta versão**.

`VALID_BLOCK_MESSAGES` e `INVALID_BLOCK_MESSAGES` estão no subpath `/fixtures`; cada inválida traz
a `twin`, a mesma mensagem sem o defeito.

Compatibilidade: o que estava salvo continua válido e sai igual do parse. Um bot 0.21 recusa a
mensagem com bloco novo; por isso o bot sobe antes do painel.

## Versionamento

Tags semver (`v0.1.0`, ...). Consumidores fixam a tag no install. Mudança de
schema = bump de versão + atualizar a tag nos dois repos (PR coordenado).
