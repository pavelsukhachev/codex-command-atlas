# Architecture (SOLID + TDD)

- Single Responsibility: UI components render; search logic lives in `usecases/`; indexing in `services/`; data access in `repositories/`.
- Open/Closed: Swap search engines or repositories by implementing small interfaces in `domain/ports.ts`.
- Liskov: `SearchEngine` and `EntryRepository` implementations are fully substitutable; tests use stubs to validate behavior.
- Interface Segregation: Focused interfaces (`EntryRepository`, `SearchEngine`, `SearchEntries`).
- Dependency Inversion: `SearchEntriesUseCase` depends on abstractions; `di/container.ts` wires concrete classes.

## Layers
- `domain/` – core models and ports (interfaces).
- `usecases/` – application logic (e.g., `SearchEntriesUseCase`).
- `services/` – infrastructure adapters (MiniSearch implementation).
- `repositories/` – data source adapters (static entries now; API later).
- `di/` – composition root assembling dependencies for the app.

## Testing Strategy (TDD)
- Red → Green → Refactor with Vitest.
- Unit tests for use-cases and services (stubs/mocks in `tests/domain` and `tests/services`).
- UI tests with Testing Library in `tests/ui` to verify user flows.
- Keep tests fast and deterministic; add fixtures for new content.

## Extending
- Add a `RemoteEntryRepository` to fetch entries; no UI changes needed.
- Replace `MiniSearchEngine` with another engine by conforming to `SearchEngine`.
- New features become new use-cases and are injected via the container.

