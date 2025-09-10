import MiniSearch from 'minisearch';
import type { SearchEngine } from '@/domain/ports';
import type { CommandEntry } from '@/domain/models';

export class MiniSearchEngine implements SearchEngine {
  private ms: MiniSearch<CommandEntry>;
  private docs: Map<string, CommandEntry> = new Map();
  private lastQuery = '';
  private usedFallback = false;

  constructor(){
    this.ms = new MiniSearch<CommandEntry>({
      fields: ['title', 'summary', 'command', 'examples.text', 'category', 'tags'],
      storeFields: ['id'],
      searchOptions: { boost: { title: 3, command: 2 } }
    });
  }

  build(entries: CommandEntry[]): void {
    // Build full index and keep a doc map so searches can return rich entries
    // regardless of storeFields.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (this.ms as any).removeAll?.();
    this.ms.addAll(entries);
    this.docs = new Map(entries.map(e => [e.id, e]));
  }

  search(query: string, within?: CommandEntry[]): CommandEntry[] {
    const q = query.trim();
    this.lastQuery = q;
    this.usedFallback = false;
    if(!q) return within ?? Array.from(this.docs.values());
    const raw = this.ms.search(q, { prefix: true, fuzzy: 0.2 });
    const ids = new Set(raw.map(r => (r as any).id as string));
    let results = Array.from(ids).map(id => this.docs.get(id)!).filter(Boolean) as CommandEntry[];
    // Fallback: simple substring match if index returns nothing (env-specific tokenization issues)
    if (results.length === 0) {
      this.usedFallback = true;
      const pool = within ?? Array.from(this.docs.values());
      const ql = q.toLowerCase();
      results = pool.filter(e =>
        e.title.toLowerCase().includes(ql) ||
        e.summary.toLowerCase().includes(ql) ||
        (e.command?.toLowerCase().includes(ql) ?? false)
      );
    }
    if (!within) return results;
    const withinIds = new Set(within.map(e => e.id));
    return results.filter(e => withinIds.has(e.id));
  }

  diagnostics(){
    return {
      lastQuery: this.lastQuery,
      usedFallback: this.usedFallback,
      indexSize: this.docs.size,
    };
  }
}
