// Structured content for Codex CLI, based on official sources.
import type { CommandEntry } from '@/domain/models';

export const tags = [
  { id: 'basics', label: 'Basics' },
  { id: 'flags', label: 'Flags' },
  { id: 'modes', label: 'Modes' },
  { id: 'shortcuts', label: 'Shortcuts' },
  { id: 'examples', label: 'Examples' },
  { id: 'config', label: 'Config' },
] as const;

export const entries: CommandEntry[] = [
  {
    id: 'cmd-run',
    title: 'Start Codex CLI',
    summary: 'Launches the interactive agent in the current project.',
    category: 'Command',
    command: 'codex',
    tags: ['basics'],
    examples: [
      { text: 'codex\n# Starts the agent in your repo root.' },
    ],
    notes: 'Respects repo context; reads AGENTS.md if present.'
  },
  {
    id: 'flag-search',
    title: 'Search (beta)',
    summary: 'Ask Codex to search the web and return cited answers.',
    category: 'Command',
    command: 'codex --search "<query>"',
    tags: ['basics', 'examples'],
    examples: [
      { text: 'codex --search "Compare MIT vs Apache-2.0 licensing for commercial use"' },
      { text: '/search "Latest stable Node.js and LTS policy"\n# In-session search with citations.' }
    ],
    notes: 'Availability is rolling out; requires network access. Works best in Auto or Full Access. If not enabled in your build, update Codex and check the official docs.',
    experimental: true
  },
  {
    id: 'cmd-login',
    title: 'Sign in with ChatGPT',
    summary: 'Link your ChatGPT plan to the CLI with OAuth.',
    category: 'Command',
    command: 'codex login',
    tags: ['basics', 'config'],
    examples: [
      { text: 'codex login\n# Opens a browser window to sign in.' }
    ],
    notes: 'Stores a generated API key for your account/org.'
  },
  {
    id: 'cmd-logout',
    title: 'Logout (clear CLI session)',
    summary: 'Disconnect the ChatGPT authorization used by the CLI.',
    category: 'Command',
    command: 'codex logout',
    tags: ['basics', 'config'],
    examples: [
      { text: 'codex logout\n# Next run will prompt to sign in again.' }
    ],
  },
  {
    id: 'cmd-exec',
    title: 'Run a one-off task',
    summary: 'Executes a prompt non-interactively and exits.',
    category: 'Command',
    command: 'codex exec "<task>"',
    tags: ['basics', 'examples'],
    examples: [
      {
        text: 'codex exec "Add dark mode toggle and update tests"\n# Batch a task from CI or a script.'
      },
    ],
    notes: 'Great for CI tasks where you want a single-pass edit.'
  },
  {
    id: 'flag-model',
    title: 'Choose model',
    summary: 'Sets the model for the session or command.',
    category: 'Flag',
    command: 'codex -m <model>',
    tags: ['flags'],
    examples: [
      { text: 'codex -m <model-name>\n# Pick a model available to your org.' },
      { text: 'codex exec -m <model-name> "Refactor auth middleware"' }
    ],
    notes: 'Switch models mid-session with /model <name>.'
  },
  {
    id: 'install-npm',
    title: 'Install via npm',
    summary: 'Global install of the Codex CLI using npm.',
    category: 'Command',
    command: 'npm i -g @openai/codex',
    tags: ['basics'],
    examples: [
      { text: 'npm i -g @openai/codex\n# Installs `codex` onto your PATH.' }
    ],
    notes: 'Alternatively, use Homebrew or download a binary release.'
  },
  {
    id: 'mode-approvals',
    title: 'Approval modes',
    summary: 'Control autonomy: Auto, Read Only, or Full Access.',
    category: 'Mode',
    tags: ['modes', 'config'],
    examples: [
      { text: '/approvals\n# Show current mode.' },
      { text: '/approvals "Read Only"\n/approvals "Full Access"' }
    ],
    notes: 'Auto applies changes; Read Only shows diffs; Full Access applies everything (use with care). Older docs call them Suggest / Auto Edit / Full Auto.'
  },
  {
    id: 'bypass-approvals',
    title: 'Run without approvals (Full Access)',
    summary: 'Let Codex read, write, and run commands without prompting.',
    category: 'Mode',
    command: 'codex --full-auto',
    tags: ['modes', 'basics', 'config'],
    examples: [
      { text: 'codex --full-auto\n# Start directly in Full Access (aka Full Auto).' },
      { text: '/approvals "Full Access"\n# Switch in-session.' }
    ],
    notes: 'Full Access (a.k.a. Full Auto) runs without approval prompts. Use with caution and version control.',
    tips: [
      'Create a feature branch before starting.',
      'Run tests after each major step.',
      'Review diffs and keep commits focused.',
      'Avoid running on main unless CI gates are strong.'
    ]
  },
  {
    id: 'install-brew',
    title: 'Install via Homebrew',
    summary: 'Install Codex using Homebrew on macOS.',
    category: 'Command',
    command: 'brew install codex',
    tags: ['basics'],
    examples: [
      { text: 'brew install codex\n# Easiest path on macOS.' }
    ],
  },
  {
    id: 'slash-model',
    title: 'Switch model (in-session)',
    summary: 'Change the active model without restarting.',
    category: 'Command',
    command: '/model <name>',
    tags: ['modes', 'basics'],
    examples: [
      { text: '/model <model-name>\n# Switch to a different capability/latency profile.' }
    ],
  },
  {
    id: 'slash-approvals',
    title: 'Show/Set approvals',
    summary: 'Display or change approval mode (Auto, Read Only, Full Access).',
    category: 'Command',
    command: '/approvals [Auto|Read Only|Full Access]',
    tags: ['modes', 'config'],
    examples: [
      { text: '/approvals\n/approvals "Read Only"\n/approvals "Full Access"' }
    ],
  },
  {
    id: 'slash-mode',
    title: 'Switch mode (in-session)',
    summary: 'Alternate in-session shortcut to change modes.',
    category: 'Command',
    command: '/mode [Suggest|Auto Edit|Full Auto]',
    tags: ['modes', 'config'],
    examples: [
      { text: '/mode "Auto Edit"\n/mode "Full Auto"' }
    ],
    notes: 'Some docs use /mode; others use /approvals. Both change how autonomous Codex is.',
  },
  {
    id: 'shortcut-cancel',
    title: 'Cancel current action',
    summary: 'Abort the running step (think “Stop generation”).',
    category: 'Shortcut',
    command: 'Ctrl+C',
    tags: ['shortcuts'],
    examples: [
      { text: 'Hold Ctrl and press C to stop an unwanted edit or long command.' }
    ],
  },
  {
    id: 'flag-suggest',
    title: 'Suggest mode (flag)',
    summary: 'Start Codex in Suggest (propose diffs & commands; ask before applying).',
    category: 'Flag',
    command: 'codex --suggest',
    tags: ['modes', 'flags'],
    examples: [
      { text: 'codex --suggest\n# Safe exploration and code reviews.' }
    ],
  },
  {
    id: 'flag-auto-edit',
    title: 'Auto Edit (flag)',
    summary: 'Start Codex able to read and write files automatically.',
    category: 'Flag',
    command: 'codex --auto-edit',
    tags: ['modes', 'flags'],
    examples: [
      { text: 'codex --auto-edit\n# Good for refactors and repetitive edits.' }
    ],
  },
  {
    id: 'flag-full-auto',
    title: 'Full Auto (flag)',
    summary: 'Start Codex fully autonomous inside its sandbox (no prompts).',
    category: 'Flag',
    command: 'codex --full-auto',
    tags: ['modes', 'flags'],
    examples: [
      { text: 'codex --full-auto\n# Use with caution and version control.' }
    ],
  },
  {
    id: 'cmd-upgrade',
    title: 'Upgrade Codex CLI',
    summary: 'Fetch and install the latest CLI release.',
    category: 'Command',
    command: 'codex --upgrade',
    tags: ['basics'],
    examples: [
      { text: 'codex --upgrade\n# Updates your installed CLI.' }
    ],
  },
  {
    id: 'cmd-free',
    title: 'Redeem promo credits',
    summary: 'Walks through the Sign in with ChatGPT credit offer (when available).',
    category: 'Command',
    command: 'codex --free',
    tags: ['basics', 'config'],
    examples: [
      { text: 'codex --free\n# Guided credit redemption flow.' }
    ],
    notes: 'Offer eligibility and timelines vary; see Help Center.'
  },
  {
    id: 'updates',
    title: 'Update Codex CLI',
    summary: 'Upgrade to the latest release.',
    category: 'Command',
    tags: ['basics'],
    examples: [
      { text: 'codex --version\n# Check current version.' },
      { text: 'npm i -g @openai/codex@latest\n# or\nbrew upgrade codex' }
    ],
  },
  {
    id: 'platforms',
    title: 'Supported platforms',
    summary: 'macOS and Linux official; Windows recommended via WSL.',
    category: 'Concept',
    tags: ['basics'],
    examples: [
      { text: 'Windows users should run Codex inside WSL.' }
    ],
  },
  {
    id: 'example-bugfix',
    title: 'Example: Regression fix + tests',
    summary: 'A realistic flow showing planning, patching, and verifying.',
    category: 'Concept',
    tags: ['examples'],
    examples: [
      { text: '# 1) Start Codex\n# 2) Describe the bug + expected behavior\n> "Fix time zone DST bug in utils/time.ts; add tests."\n# 3) Use /approvals to choose Auto or Read Only\n# 4) Review/apply patches; run tests\n# 5) Iterate until green' }
    ],
  },
  
];
