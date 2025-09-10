import { describe, it, expect } from 'vitest';
import MiniSearch from 'minisearch';
import { entries, type CommandEntry } from '../../src/data/entries';

describe('search index', () => {
  it('finds entries by title and command', () => {
    const ms = new MiniSearch<CommandEntry>({
      fields: ['title', 'summary', 'command', 'examples.text', 'category', 'tags'],
      storeFields: ['id']
    });
    ms.addAll(entries);
    const res = ms.search('approval mode');
    const ids = new Set(res.map(r => r.id));
    expect(ids.has('mode-approvals')).toBe(true);
  });

  it('returns something for basic queries', () => {
    const ms = new MiniSearch<CommandEntry>({ fields: ['title', 'summary'] });
    ms.addAll(entries);
    const res = ms.search('model');
    expect(res.length).toBeGreaterThan(0);
  });
});

