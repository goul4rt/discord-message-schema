import { describe, expect, it } from 'vitest';
import { PLAN_FEATURES, PREMIUM_SEED, canAddMore, resolvePlanFeatures } from '../src/plan-features';

const fabrica = Object.fromEntries(Object.entries(PLAN_FEATURES).map(([k, d]) => [k, d.default]));

describe('resolvePlanFeatures', () => {
  it('sem nada no banco, vale a fábrica (o grátis decidido em 17/12)', () => {
    const r = resolvePlanFeatures({});
    expect(r).toEqual(fabrica);
    expect(r.forms).toBe(5);
    expect(r.autoReplies).toBe(15);
    expect(r.customBotProfile).toBe(false);
  });

  it('plano free do banco muda o grátis sem deploy; plano pago passa por cima dele', () => {
    const r = resolvePlanFeatures({ free: { forms: 6, vipTiers: 4 }, plan: { forms: 50 } });
    expect(r.forms).toBe(50);
    expect(r.vipTiers).toBe(4);
  });

  it('override vigente vale por cima do plano; vencido não', () => {
    const now = new Date('2026-12-17T12:00:00Z');
    const r = resolvePlanFeatures({
      plan: { ...PREMIUM_SEED },
      overrides: [
        { feature: 'forms', value: null, expiresAt: '2026-12-31T00:00:00Z' },
        { feature: 'vipTiers', value: 1, expiresAt: '2026-12-01T00:00:00Z' },
      ],
      now,
    });
    expect(r.forms).toBeNull();
    expect(r.vipTiers).toBe(PREMIUM_SEED.vipTiers);
  });

  it('chave desconhecida e valor de tipo errado vindos do banco são ignorados', () => {
    const r = resolvePlanFeatures({ plan: { naoExiste: 3, forms: 'muitos', customBotProfile: 1, voiceGenerators: -2, autoReplies: 1.5 } });
    expect(r).toEqual(fabrica);
    expect('naoExiste' in r).toBe(false);
  });

  it('a semente do Premium cobre todos os gates com o tipo certo', () => {
    for (const [k, d] of Object.entries(PLAN_FEATURES)) {
      const v = PREMIUM_SEED[k as keyof typeof PREMIUM_SEED];
      if (d.type === 'flag') expect(typeof v).toBe('boolean');
      else expect(v === null || (Number.isInteger(v) && (v as number) >= 0)).toBe(true);
    }
  });
});

describe('canAddMore', () => {
  it('barra no limite, libera abaixo e sem limite', () => {
    expect(canAddMore(5, 4)).toBe(true);
    expect(canAddMore(5, 5)).toBe(false);
    expect(canAddMore(5, 9)).toBe(false);
    expect(canAddMore(0, 0)).toBe(false);
    expect(canAddMore(null, 1000)).toBe(true);
  });
});
