import { normalizeDisplayString, normalizeLookupString } from './normalize-string';

describe('normalize string helpers', () => {
  it('trims and collapses whitespace for display', () => {
    expect(normalizeDisplayString('  TSMC   Senior   Engineer  ')).toBe('TSMC Senior Engineer');
  });

  it('produces a lowercase lookup value', () => {
    expect(normalizeLookupString('  NeW  YoRk ')).toBe('new york');
  });
});
