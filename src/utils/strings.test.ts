import { describe, it, expect } from 'vitest';
import { truncate, slugify, capitalize } from '../utils/strings';

describe('truncate', () => {
  it('returns text unchanged when shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('returns text unchanged when exactly maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('truncates and adds ellipsis when over maxLength', () => {
    expect(truncate('hello world', 8)).toBe('hello...');
  });

  it('returns empty string for empty input', () => {
    expect(truncate('', 5)).toBe('');
  });

  it('returns "..." when maxLength is 3', () => {
    expect(truncate('hello world', 3)).toBe('...');
  });

  it('returns "..." when maxLength is less than 3', () => {
    expect(truncate('hello', 2)).toBe('..');
  });

  it('handles very long input', () => {
    const long = 'a'.repeat(10000);
    const result = truncate(long, 50);
    expect(result.length).toBe(50);
    expect(result.endsWith('...')).toBe(true);
  });

  it('handles unicode characters', () => {
    expect(truncate('héllo wörld', 8)).toBe('héllo...');
  });
});

describe('slugify', () => {
  it('converts basic text to slug', () => {
    expect(slugify('Hello World')).toBe('hello-world');
  });

  it('removes special characters', () => {
    expect(slugify('Hello, World! How are you?')).toBe('hello-world-how-are-you');
  });

  it('collapses multiple spaces into single hyphen', () => {
    expect(slugify('hello   world')).toBe('hello-world');
  });

  it('collapses multiple hyphens into single hyphen', () => {
    expect(slugify('hello---world')).toBe('hello-world');
  });

  it('removes leading and trailing hyphens', () => {
    expect(slugify(' hello world ')).toBe('hello-world');
  });

  it('returns empty string for empty input', () => {
    expect(slugify('')).toBe('');
  });

  it('returns already-slugified input unchanged', () => {
    expect(slugify('hello-world')).toBe('hello-world');
  });

  it('handles whitespace-only input', () => {
    expect(slugify('   ')).toBe('');
  });

  it('handles unicode characters', () => {
    const result = slugify('café résumé');
    expect(result).toMatch(/^[a-z0-9-]+$/);
  });
});

describe('capitalize', () => {
  it('capitalizes first letter of each word', () => {
    expect(capitalize('hello world')).toBe('Hello World');
  });

  it('handles single word', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  it('returns empty string for empty input', () => {
    expect(capitalize('')).toBe('');
  });

  it('keeps already capitalized text unchanged', () => {
    expect(capitalize('Hello World')).toBe('Hello World');
  });

  it('handles mixed case input', () => {
    expect(capitalize('hELLO wORLD')).toBe('Hello World');
  });

  it('handles extra whitespace between words', () => {
    const result = capitalize('  hello   world  ');
    expect(result.trim()).toBe('Hello World');
  });

  it('handles whitespace-only input', () => {
    expect(capitalize('   ').trim()).toBe('');
  });
});