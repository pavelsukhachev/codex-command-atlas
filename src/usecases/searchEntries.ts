import type { SearchEntries } from '@/domain/ports';
import type { EntryRepository, SearchEngine } from '@/domain/ports';
import type { CommandEntry, FilterTag } from '@/domain/models';

export class SearchEntriesUseCase implements SearchEntries {
  constructor(private repo: EntryRepository, private engine: SearchEngine) {}

  async execute(params: { query: string; tag?: FilterTag | 'all' }): Promise<CommandEntry[]> {
    const all = await this.repo.all();
    // Build index over all entries once per call (small data set; keeps behavior predictable)
    this.engine.build(all);
    const tag = params.tag && params.tag !== 'all' ? params.tag : undefined;
    if (!params.query.trim()) return tag ? all.filter(e => e.tags.includes(tag)) : all;
    const searched = this.engine.search(params.query);
    return tag ? searched.filter(e => e.tags.includes(tag)) : searched;
  }
}
