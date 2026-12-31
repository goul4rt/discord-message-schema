import { E as EventDropsConfig } from '../event-drops-mF98E2bI.cjs';
import 'zod';

/**
 * Contract fixtures: both consumer repos run these through the schemas in
 * their own test suites to detect version drift.
 */
declare const VALID_MESSAGES: readonly [{
    readonly name: "mensagem mínima (só content)";
    readonly message: {
        readonly content: "Olá, mundo!";
    };
}, {
    readonly name: "mensagem completa (content + 2 embeds + botões de link + mentions)";
    readonly message: {
        readonly content: "Confira as novidades do {{server}}!";
        readonly embeds: readonly [{
            readonly title: "Regras do servidor";
            readonly description: "Leia **com atenção** antes de participar.";
            readonly url: "https://delfus.app/regras";
            readonly color: 5793266;
            readonly timestamp: "2026-06-11T12:00:00.000Z";
            readonly author: {
                readonly name: "Equipe Delfus";
                readonly icon_url: "{{serverIcon}}";
            };
            readonly footer: {
                readonly text: "Atualizado em junho de 2026";
            };
            readonly thumbnail: {
                readonly url: "{{serverIcon}}";
            };
            readonly fields: readonly [{
                readonly name: "Respeito";
                readonly value: "Trate todos bem.";
                readonly inline: true;
            }, {
                readonly name: "Spam";
                readonly value: "Proibido flood.";
                readonly inline: true;
            }];
        }, {
            readonly description: "Somos {{memberCount}} membros!";
            readonly image: {
                readonly url: "https://delfus.app/banner.png";
            };
            readonly color: 5763719;
        }];
        readonly components: readonly [{
            readonly type: 1;
            readonly components: readonly [{
                readonly type: 2;
                readonly style: 5;
                readonly label: "Site";
                readonly url: "https://delfus.app";
            }, {
                readonly type: 2;
                readonly style: 5;
                readonly emoji: {
                    readonly name: "📖";
                };
                readonly url: "https://delfus.app/docs";
            }];
        }];
        readonly allowed_mentions: {
            readonly parse: readonly ["users"];
        };
    };
}, {
    readonly name: "mensagem de webhook (username + avatar customizados)";
    readonly message: {
        readonly content: "Anúncio oficial!";
        readonly username: "Delfus News";
        readonly avatar_url: "https://delfus.app/news.png";
    };
}];
declare const VALID_SEND_REQUESTS: readonly [{
    readonly name: "envio modo bot";
    readonly request: {
        readonly mode: "bot";
        readonly channelId: "123456789012345678";
        readonly data: {
            readonly content: "oi";
        };
    };
}, {
    readonly name: "envio modo webhook com remetente customizado";
    readonly request: {
        readonly mode: "webhook";
        readonly channelId: "123456789012345678";
        readonly data: {
            readonly content: "oi";
            readonly username: "Delfus News";
        };
    };
}, {
    readonly name: "edição modo webhook (messageId + webhookId)";
    readonly request: {
        readonly mode: "webhook";
        readonly channelId: "123456789012345678";
        readonly messageId: "876543210987654321";
        readonly webhookId: "111111111111111111";
        readonly data: {
            readonly embeds: readonly [{
                readonly title: "Editado";
            }];
        };
    };
}];

declare const INVALID_MESSAGES: readonly [{
    readonly name: "mensagem vazia";
    readonly message: {};
}, {
    readonly name: "content acima de 2000 chars";
    readonly message: {
        readonly content: string;
    };
}, {
    readonly name: "11 embeds";
    readonly message: {
        readonly embeds: {
            title: string;
        }[];
    };
}, {
    readonly name: "embed vazio";
    readonly message: {
        readonly embeds: readonly [{}];
    };
}, {
    readonly name: "field sem name";
    readonly message: {
        readonly embeds: readonly [{
            readonly fields: readonly [{
                readonly name: "";
                readonly value: "x";
            }];
        }];
    };
}, {
    readonly name: "cor fora do range";
    readonly message: {
        readonly embeds: readonly [{
            readonly title: "x";
            readonly color: 16777216;
        }];
    };
}, {
    readonly name: "total de embeds acima de 6000 chars";
    readonly message: {
        readonly embeds: readonly [{
            description: string;
        }, {
            description: string;
        }];
    };
}, {
    readonly name: "botão de ação (style 1) na v1";
    readonly message: {
        readonly components: readonly [{
            readonly type: 1;
            readonly components: readonly [{
                readonly type: 2;
                readonly style: 1;
                readonly label: "x";
                readonly custom_id: "id";
            }];
        }];
    };
}, {
    readonly name: "select menu na v1";
    readonly message: {
        readonly components: readonly [{
            readonly type: 1;
            readonly components: readonly [{
                readonly type: 3;
                readonly custom_id: "sel";
                readonly options: readonly [{
                    readonly label: "A";
                    readonly value: "a";
                }];
            }];
        }];
    };
}, {
    readonly name: "username proibido";
    readonly message: {
        readonly content: "x";
        readonly username: "Discord Bot";
    };
}, {
    readonly name: "url inválida em image";
    readonly message: {
        readonly embeds: readonly [{
            readonly image: {
                readonly url: "nope";
            };
        }];
    };
}, {
    readonly name: "title vazio com outro campo presente";
    readonly message: {
        readonly embeds: readonly [{
            readonly title: "";
            readonly description: "x";
        }];
    };
}, {
    readonly name: "url com protocolo proibido mascarado por placeholder";
    readonly message: {
        readonly embeds: readonly [{
            readonly image: {
                readonly url: "javascript:alert(1){{serverIcon}}";
            };
        }];
    };
}, {
    readonly name: "allowed_mentions parse users + lista users explícita";
    readonly message: {
        readonly content: "x";
        readonly allowed_mentions: {
            readonly parse: readonly ["users"];
            readonly users: readonly ["123456789012345678"];
        };
    };
}];
declare const INVALID_SEND_REQUESTS: readonly [{
    readonly name: "username no modo bot";
    readonly request: {
        readonly mode: "bot";
        readonly channelId: "123456789012345678";
        readonly data: {
            readonly content: "x";
            readonly username: "Delfus News";
        };
    };
}, {
    readonly name: "channelId que não é snowflake";
    readonly request: {
        readonly mode: "bot";
        readonly channelId: "geral";
        readonly data: {
            readonly content: "x";
        };
    };
}, {
    readonly name: "data inválido (mensagem vazia)";
    readonly request: {
        readonly mode: "bot";
        readonly channelId: "123456789012345678";
        readonly data: {};
    };
}, {
    readonly name: "edição webhook sem webhookId";
    readonly request: {
        readonly mode: "webhook";
        readonly channelId: "123456789012345678";
        readonly messageId: "876543210987654321";
        readonly data: {
            readonly content: "editado";
        };
    };
}];

/** Cópia exata de discord-bot src/scripts/data/halloween-2026.json (entrada crua, sem defaults). */
declare const EVENT_DROPS_HALLOWEEN_2026: {
    version: number;
    timezone: string;
    role_id: string;
    staff_channel_id: string;
    event_role_duration: string;
    points: {
        first: number;
        repeat: number;
    };
    trick_chance: number;
    anti_abuse: {
        min_member_age_days: number;
        excluded_role_ids: never[];
        max_candies_per_user_per_day: null;
    };
    activity: {
        enabled: boolean;
        channel_ids: string[];
        window_seconds: number;
        threshold: number;
        chance: number;
        channel_cooldown_minutes: number;
        global_cooldown_minutes: number;
        min_message_length: number;
        per_user_seconds: number;
        rarity_weights: {
            comum: number;
            incomum: number;
            raro: number;
        };
    };
    schedule: {
        at: string;
        drop_key: string;
        channel_id: string;
    }[];
    thread: {
        forum_ids: string[];
        allow_preexisting: boolean;
        min_replies: number;
        min_distinct_users: number;
        min_chars: number;
        reaction_emoji: string;
        max_rewards_per_user: number;
        reply_message: string;
    };
    drops: ({
        key: string;
        mechanic: string;
        rarity: string;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        button_label: string;
        messages: {
            trick: string;
            late: string;
            empty?: undefined;
            candy?: undefined;
        };
        options?: undefined;
        distribution?: undefined;
        trick_chance?: undefined;
        answers?: undefined;
        points?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        options: {
            key: string;
            label: string;
            emoji: string;
            outcome: string;
        }[];
        messages: {
            trick: string;
            empty: string;
            late?: undefined;
            candy?: undefined;
        };
        button_label?: undefined;
        distribution?: undefined;
        trick_chance?: undefined;
        answers?: undefined;
        points?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        options: {
            key: string;
            label: string;
            emoji: string;
        }[];
        distribution: {
            candy: number;
            trick: number;
            empty: number;
        };
        messages: {
            trick: string;
            empty: string;
            late?: undefined;
            candy?: undefined;
        };
        button_label?: undefined;
        trick_chance?: undefined;
        answers?: undefined;
        points?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        trick_chance: number;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        button_label: string;
        messages: {
            trick: string;
            candy: string;
            late?: undefined;
            empty?: undefined;
        };
        options?: undefined;
        distribution?: undefined;
        answers?: undefined;
        points?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        answers: string[];
        button_label?: undefined;
        messages?: undefined;
        options?: undefined;
        distribution?: undefined;
        trick_chance?: undefined;
        points?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        options: {
            key: string;
            label: string;
        }[];
        answers: string[];
        button_label?: undefined;
        messages?: undefined;
        distribution?: undefined;
        trick_chance?: undefined;
        points?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        trick_chance: number;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        options: {
            key: string;
            label: string;
            emoji: string;
            outcome: string;
        }[];
        points: {
            first: number;
            repeat: number;
        };
        messages: {
            empty: string;
            trick?: undefined;
            late?: undefined;
            candy?: undefined;
        };
        button_label?: undefined;
        distribution?: undefined;
        answers?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        trick_chance: number;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        button_label: string;
        points: {
            first: number;
            repeat: number;
        };
        messages?: undefined;
        options?: undefined;
        distribution?: undefined;
        answers?: undefined;
        max_per_day?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        max_per_day: number;
        trick_chance: number;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        button_label: string;
        points: {
            first: number;
            repeat: number;
        };
        messages?: undefined;
        options?: undefined;
        distribution?: undefined;
        answers?: undefined;
        in_activity?: undefined;
    } | {
        key: string;
        mechanic: string;
        rarity: string;
        trick_chance: number;
        embed: {
            title: string;
            description: string;
            color: string;
        };
        duration_seconds: number;
        slots: number;
        button_label: string;
        points: {
            first: number;
            repeat: number;
        };
        in_activity: boolean;
        messages?: undefined;
        options?: undefined;
        distribution?: undefined;
        answers?: undefined;
        max_per_day?: undefined;
    })[];
};
/** Saída esperada de eventDropsConfigSchema.parse(EVENT_DROPS_HALLOWEEN_2026) (com defaults). */
declare const EVENT_DROPS_HALLOWEEN_2026_PARSED: EventDropsConfig;
type Cfg = Record<string, any>;
/** Configs inválidas derivadas do Halloween; `expectPath` é o path do issue esperado. */
declare const EVENT_DROPS_INVALID: {
    name: string;
    config: Cfg;
    expectPath: (string | number)[];
}[];

/**
 * Ações de botão/menu de painel (contrato). Os repos consumidores passam
 * estas fixtures pelo `panelActionSchema` para detectar drift de versão:
 * o formato de antes da 0.15.0 continua válido, e os campos novos (`dm`,
 * `removeRoleIds`) são opcionais. A ação `form` é da 0.16.0: um consumidor
 * mais antigo recusa a fixture dela (é assim que o drift aparece).
 */
declare const VALID_PANEL_ACTIONS: readonly [{
    readonly name: "resposta em texto no servidor (formato até 0.14)";
    readonly action: {
        readonly kind: "reply_text";
        readonly text: "Regras no #regras";
        readonly ephemeral: true;
    };
}, {
    readonly name: "resposta em texto por DM";
    readonly action: {
        readonly kind: "reply_text";
        readonly text: "Informações do VIP: ...";
        readonly ephemeral: true;
        readonly dm: true;
    };
}, {
    readonly name: "mensagem do criador por DM";
    readonly action: {
        readonly kind: "saved_message";
        readonly savedMessageId: "sm_vip";
        readonly ephemeral: true;
        readonly dm: true;
    };
}, {
    readonly name: "resposta das Automações por DM";
    readonly action: {
        readonly kind: "saved_msg";
        readonly customResponseId: "cr_vip";
        readonly ephemeral: true;
        readonly dm: true;
    };
}, {
    readonly name: "cargo liga/desliga (formato até 0.14)";
    readonly action: {
        readonly kind: "role";
        readonly roleId: "123456789012345678";
        readonly mode: "toggle";
    };
}, {
    readonly name: "verificação: dá membro e tira não verificado";
    readonly action: {
        readonly kind: "role";
        readonly roleId: "123456789012345678";
        readonly mode: "add";
        readonly removeRoleIds: readonly ["223456789012345678"];
    };
}, {
    readonly name: "abrir formulário (0.16.0): só o id do formulário de settings.forms";
    readonly action: {
        readonly kind: "form";
        readonly formId: "staff";
    };
}];
declare const INVALID_PANEL_ACTIONS: readonly [{
    readonly name: "troca que tira o próprio cargo dado";
    readonly action: {
        readonly kind: "role";
        readonly roleId: "123456789012345678";
        readonly removeRoleIds: readonly ["123456789012345678"];
    };
}, {
    readonly name: "troca com mais de 5 cargos a tirar";
    readonly action: {
        readonly kind: "role";
        readonly roleId: "123456789012345678";
        readonly removeRoleIds: string[];
    };
}, {
    readonly name: "dm que não é booleano";
    readonly action: {
        readonly kind: "reply_text";
        readonly text: "oi";
        readonly dm: "sim";
    };
}, {
    readonly name: "abrir formulário sem o id";
    readonly action: {
        readonly kind: "form";
    };
}, {
    readonly name: "abrir formulário com as perguntas embutidas (formato descartado da 0.16.0)";
    readonly action: {
        readonly kind: "form";
        readonly title: "Inscrição";
        readonly questions: readonly [{
            readonly id: "a";
            readonly label: "Nome";
        }];
        readonly channelId: "323456789012345678";
    };
}];

/**
 * Formulários (0.16.0; revisão e ações na 0.17.0) para os consumidores testarem contra o contrato real.
 * O botão aponta com `{ kind: 'form', formId }`; o formulário mora em
 * `settings.forms.items`.
 */
declare const VALID_FORMS: readonly [{
    readonly name: "denúncia mínima";
    readonly form: {
        readonly id: "denuncia";
        readonly name: "Denúncias";
        readonly title: "Denúncia";
        readonly fields: readonly [{
            readonly id: "oque";
            readonly type: "text";
            readonly label: "O que aconteceu?";
            readonly style: "paragraph";
        }];
        readonly destination: {
            readonly type: "channel";
            readonly channelId: "323456789012345678";
        };
    };
}, {
    readonly name: "inscrição com todos os tipos de campo";
    readonly form: {
        readonly id: "staff";
        readonly name: "Inscrição na staff";
        readonly title: "Inscrição na staff";
        readonly fields: readonly [{
            readonly id: "aviso";
            readonly type: "text_block";
            readonly content: "Leia as regras antes de enviar.";
        }, {
            readonly id: "idade";
            readonly type: "radio";
            readonly label: "Faixa de idade";
            readonly options: readonly [{
                readonly value: "menor";
                readonly label: "Menos de 16";
            }, {
                readonly value: "maior";
                readonly label: "16 ou mais";
            }];
        }, {
            readonly id: "areas";
            readonly type: "checkboxes";
            readonly label: "Áreas";
            readonly options: readonly [{
                readonly value: "mod";
                readonly label: "Moderação";
            }, {
                readonly value: "eventos";
                readonly label: "Eventos";
            }];
            readonly minValues: 1;
        }, {
            readonly id: "prova";
            readonly type: "file";
            readonly label: "Print";
            readonly required: false;
            readonly maxFiles: 3;
            readonly fileTypes: readonly ["image"];
        }, {
            readonly id: "regras";
            readonly type: "checkbox";
            readonly label: "Li as regras";
        }];
        readonly destination: {
            readonly type: "channel";
            readonly channelId: "323456789012345678";
        };
        readonly mentionRoleIds: readonly ["423456789012345678"];
        readonly confirmation: "Recebemos sua inscrição.";
        readonly limits: {
            readonly perUserPerDay: 1;
        };
        readonly availability: {
            readonly onePerUser: true;
            readonly closesAt: "2026-12-31T23:59:00Z";
        };
        readonly access: {
            readonly requiredRoleIds: readonly ["523456789012345678"];
        };
    };
}, {
    readonly name: "candidatura com revisão, ações e post em fórum (0.17.0)";
    readonly form: {
        readonly id: "candidatura";
        readonly name: "Candidatura";
        readonly title: "Candidatura";
        readonly fields: readonly [{
            readonly id: "porque";
            readonly type: "text";
            readonly label: "Por que quer entrar?";
            readonly style: "paragraph";
        }];
        readonly destination: {
            readonly type: "forum";
            readonly channelId: "323456789012345678";
            readonly tagIds: readonly ["623456789012345678"];
        };
        readonly review: {
            readonly reviewerRoleIds: readonly ["523456789012345678"];
        };
        readonly onSubmit: readonly [{
            readonly type: "add_role";
            readonly roleId: "423456789012345678";
        }];
        readonly onApprove: readonly [{
            readonly type: "remove_role";
            readonly roleId: "423456789012345678";
        }, {
            readonly type: "add_role";
            readonly roleId: "723456789012345678";
        }, {
            readonly type: "open_ticket";
            readonly categoryId: "entrevista";
        }];
        readonly onReject: readonly [{
            readonly type: "remove_role";
            readonly roleId: "423456789012345678";
        }];
    };
}, {
    readonly name: "post em fórum com tags que acompanham a decisão (0.18.0)";
    readonly form: {
        readonly id: "recrutamento";
        readonly name: "Recrutamento";
        readonly title: "Recrutamento";
        readonly fields: readonly [{
            readonly id: "porque";
            readonly type: "text";
            readonly label: "Por que quer entrar?";
            readonly style: "paragraph";
        }];
        readonly destination: {
            readonly type: "forum";
            readonly channelId: "323456789012345678";
            readonly tagIds: readonly ["623456789012345678"];
            readonly pendingTagId: "623456789012345679";
            readonly approvedTagId: "623456789012345680";
            readonly rejectedTagId: "623456789012345681";
        };
        readonly review: {
            readonly reviewerRoleIds: readonly [];
        };
    };
}];
declare const INVALID_FORMS: readonly [{
    readonly name: "título acima de 45 caracteres";
    readonly form: {
        readonly title: "Formulário de inscrição para a equipe de moderação";
        readonly id: "denuncia";
        readonly name: "Denúncias";
        readonly fields: readonly [{
            readonly id: "oque";
            readonly type: "text";
            readonly label: "O que aconteceu?";
            readonly style: "paragraph";
        }];
        readonly destination: {
            readonly type: "channel";
            readonly channelId: "323456789012345678";
        };
    };
}, {
    readonly name: "6 componentes";
    readonly form: {
        readonly fields: {
            id: string;
            type: string;
            label: string;
        }[];
        readonly id: "denuncia";
        readonly name: "Denúncias";
        readonly title: "Denúncia";
        readonly destination: {
            readonly type: "channel";
            readonly channelId: "323456789012345678";
        };
    };
}, {
    readonly name: "escolha única com 1 opção";
    readonly form: {
        readonly fields: readonly [{
            readonly id: "r";
            readonly type: "radio";
            readonly label: "R";
            readonly options: readonly [{
                readonly value: "a";
                readonly label: "A";
            }];
        }];
        readonly id: "denuncia";
        readonly name: "Denúncias";
        readonly title: "Denúncia";
        readonly destination: {
            readonly type: "channel";
            readonly channelId: "323456789012345678";
        };
    };
}];

declare const VALID_BLOCK_MESSAGES: {
    name: string;
    message: {
        flags: number;
        components: unknown[];
    };
}[];
declare const INVALID_BLOCK_MESSAGES: ({
    name: string;
    message: {
        flags: number;
        components: unknown[];
    };
    twin: {
        flags: number;
        components: unknown[];
    };
} | {
    name: string;
    message: {
        content: string;
        components: {
            type: number;
            components: unknown[];
        }[];
    };
    twin: {
        content: string;
        components: {
            type: number;
            components: unknown[];
        }[];
    };
})[];

export { EVENT_DROPS_HALLOWEEN_2026, EVENT_DROPS_HALLOWEEN_2026_PARSED, EVENT_DROPS_INVALID, INVALID_BLOCK_MESSAGES, INVALID_FORMS, INVALID_MESSAGES, INVALID_PANEL_ACTIONS, INVALID_SEND_REQUESTS, VALID_BLOCK_MESSAGES, VALID_FORMS, VALID_MESSAGES, VALID_PANEL_ACTIONS, VALID_SEND_REQUESTS };
