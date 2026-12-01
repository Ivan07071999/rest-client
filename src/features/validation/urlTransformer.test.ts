import { resolveUrl } from './urlTransformer';

describe('resolveUrl', () => {
  it('replaces known variables in the template', () => {
    const result = resolveUrl('https://api/{{host}}/users/{{id}}', {
      host: 'example.com',
      id: '42',
    });

    expect(result).toBe('https://api/example.com/users/42');
  });

  it('leaves unknown placeholders unchanged', () => {
    const result = resolveUrl('https://api/{{missing}}', { host: 'x' });

    expect(result).toBe('https://api/{{missing}}');
  });

  it('trims spaces inside placeholders', () => {
    const result = resolveUrl('/{{ name }}', { name: 'test' });

    expect(result).toBe('/test');
  });
});