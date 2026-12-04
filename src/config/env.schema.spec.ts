import { envSchema } from './env.schema.js';

describe('envSchema', () => {
  it('converts PORT from a string to a number', () => {
    expect(envSchema.parse({ PORT: '3001' })).toEqual({ PORT: 3001 });
  });

  it('defaults PORT to 3000 when it is missing', () => {
    expect(envSchema.parse({})).toEqual({ PORT: 3000 });
  });

  it.each(['abc', '0', '70000', '30.5'])('rejects PORT=%s', (port) => {
    expect(envSchema.safeParse({ PORT: port }).success).toBe(false);
  });
});
