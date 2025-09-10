export type Locale = 'en' | 'ru';

const strings = {
  en: {
    title: 'Codex CLI — Command Atlas',
    subtitle: 'A fast, minimal handbook of Codex CLI commands, modes, and shortcuts — with concrete examples.',
    searchPlaceholder: 'Search commands, modes, flags, examples…',
    all: 'All',
    results: (n:number, tag?:string) => `${n} result${n===1?'':'s'}${tag?` · ${tag}`:''}`,
    showExperimental: 'Show experimental',
    debug: 'Debug',
    ru: 'RU',
    en: 'EN',
  },
  ru: {
    title: 'Codex CLI — Атлас Команд',
    subtitle: 'Быстрый, минималистичный справочник команд, режимов и шорткатов Codex с примерами.',
    searchPlaceholder: 'Искать команды, режимы, флаги, примеры…',
    all: 'Все',
    results: (n:number, tag?:string) => `${n} результат${n===1?'':'ов'}${tag?` · ${tag}`:''}`,
    showExperimental: 'Показывать экспериментальное',
    debug: 'Отладка',
    ru: 'RU',
    en: 'EN',
  }
} as const;

export function t(locale: Locale){
  return strings[locale];
}

