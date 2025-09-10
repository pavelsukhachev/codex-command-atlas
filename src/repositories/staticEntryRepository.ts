import type { EntryRepository } from '@/domain/ports';
import type { CommandEntry } from '@/domain/models';
import { entries as staticEntries } from '@/data/entries';

export class StaticEntryRepository implements EntryRepository {
  async all(): Promise<CommandEntry[]> {
    return staticEntries;
  }
}

