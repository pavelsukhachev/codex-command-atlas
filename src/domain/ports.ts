import type { CommandEntry, FilterTag } from './models';

export interface EntryRepository {
  all(): Promise<CommandEntry[]>;
}

export interface SearchEngine {
  build(entries: CommandEntry[]): void;
  search(query: string, within?: CommandEntry[]): CommandEntry[];
}

export interface SearchEntries {
  execute(params: { query: string; tag?: FilterTag | 'all' }): Promise<CommandEntry[]>;
}

