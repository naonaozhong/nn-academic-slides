export const sourceLabels = {
  experimental: 'Experimental data.',
  literature: 'Source:',
  adapted: 'Adapted from',
  schematic: 'Schematic illustration.',
  synthetic: 'Synthetic data.',
  'ai-schematic': 'AI-assisted schematic illustration.',
  'this-work': 'This work.',
  proposed: 'Proposed framework.',
} as const

export type SourceKind = keyof typeof sourceLabels
