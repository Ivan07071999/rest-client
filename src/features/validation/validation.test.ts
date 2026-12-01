import { isValidJsonString } from './validation';

describe('isValidJsonString', () => {
  it('returns true for valid JSON', () => {
    expect(isValidJsonString('{"a":1}')).toBe(true);
    expect(isValidJsonString('[]')).toBe(true);
    expect(isValidJsonString('"text"')).toBe(true);
  });

  it('returns false for invalid JSON', () => {
    expect(isValidJsonString('{')).toBe(false);
    expect(isValidJsonString('not-json')).toBe(false);
  });

  it('returns false for an empty string', () => {
    expect(isValidJsonString('')).toBe(false);
  });
});