import { StaticEntryRepository } from '@/repositories/staticEntryRepository';
import { MiniSearchEngine } from '@/services/minisearchEngine';
import { SearchEntriesUseCase } from '@/usecases/searchEntries';

export function createKernel(){
  const repo = new StaticEntryRepository();
  const engine = new MiniSearchEngine();
  const searchEntries = new SearchEntriesUseCase(repo, engine);
  return { searchEntries, engine };
}
