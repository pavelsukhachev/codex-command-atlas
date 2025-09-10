export type CommandEntry = {
  id: string;
  title: string;
  summary: string;
  category: 'Command' | 'Flag' | 'Mode' | 'Shortcut' | 'Concept' | 'Config';
  command?: string;
  tags: string[];
  examples: { text: string }[];
  notes?: string;
  experimental?: boolean;
  tips?: string[];
};

export type FilterTag = 'basics' | 'flags' | 'modes' | 'shortcuts' | 'examples' | 'config';
