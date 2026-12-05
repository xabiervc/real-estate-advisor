import { describe, it, expect } from 'vitest';

describe('Utility functions', () => {
  it('should pass a basic test', () => {
    expect(1 + 1).toBe(2);
  });

  it('should handle string concatenation', () => {
    expect('hello' + ' world').toBe('hello world');
  });
});
