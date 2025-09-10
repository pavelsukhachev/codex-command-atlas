import { describe, it, expect } from 'vitest';
import { MiniSearchEngine } from '@/services/minisearchEngine';
import type { CommandEntry } from '@/domain/models';

const entries: CommandEntry[] = [
  { id: 'a', title: 'Choose model', summary: 'Set the model', category: 'Flag', command: 'codex -m <model>', tags: ['flags'], examples: [] },
  { id: 'b', title: 'Run a one-off task', summary: 'Executes prompt', category: 'Command', command: 'codex exec', tags: ['basics'], examples: [] },
];

describe('MiniSearchEngine', () => {
  it('searches by title and command with boost', () => {
    const engine = new MiniSearchEngine();
    engine.build(entries);
    const res = engine.search('model');
    expect(res.find(e=>e.id==='a')).toBeTruthy();
  });
});

