import { describe, it, expect } from 'vitest';
import { SearchEntriesUseCase } from '@/usecases/searchEntries';
import type { EntryRepository, SearchEngine } from '@/domain/ports';
import type { CommandEntry } from '@/domain/models';

class StubRepo implements EntryRepository {
  constructor(private data: CommandEntry[]) {}
  async all(){ return this.data; }
}

class StubEngine implements SearchEngine {
  private entries: CommandEntry[] = [];
  build(entries: CommandEntry[]): void { this.entries = entries; }
  search(query: string){
    const q = query.toLowerCase();
    return this.entries.filter(e => e.title.toLowerCase().includes(q) || e.summary.toLowerCase().includes(q));
  }
}

const sample: CommandEntry[] = [
  { id: '1', title: 'Start Codex CLI', summary: 'Launch agent', category: 'Command', command: 'codex', tags: ['basics'], examples: [] },
  { id: '2', title: 'Approval modes', summary: 'Controls approvals', category: 'Mode', tags: ['modes','config'], examples: [] },
];

describe('SearchEntriesUseCase', () => {
  it('returns all when query is empty', async () => {
    const uc = new SearchEntriesUseCase(new StubRepo(sample), new StubEngine());
    const res = await uc.execute({ query: '', tag: 'all' });
    expect(res.length).toBe(2);
  });

  it('filters by tag then searches', async () => {
    const uc = new SearchEntriesUseCase(new StubRepo(sample), new StubEngine());
    const res = await uc.execute({ query: 'approval', tag: 'modes' });
    expect(res.map(r=>r.id)).toEqual(['2']);
  });
});

