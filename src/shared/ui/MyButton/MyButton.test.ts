import { navControlClass } from './MyButton';

describe('navControlClass', () => {
  it('joins base, variant and active classes', () => {
    expect(navControlClass('nav', false)).toBe('control nav');
    expect(navControlClass('primary', true)).toBe('control primary active');
  });

  it('appends an extra class when provided', () => {
    expect(navControlClass('nav', false, 'extra')).toBe('control nav extra');
  });
});