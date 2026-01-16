// Product colors mapping for dynamic styling
export const productColors = {
  coral: {
    bg: 'bg-coral-50',
    bgDark: 'bg-coral-500',
    text: 'text-coral-500',
    textDark: 'text-coral-600',
    border: 'border-coral-200',
    borderActive: 'border-coral-500',
    gradient: 'from-coral-400 to-coral-600',
    ring: 'ring-coral-500/20',
    hover: 'hover:bg-coral-100',
  },
  primary: {
    bg: 'bg-primary-50',
    bgDark: 'bg-primary-500',
    text: 'text-primary-500',
    textDark: 'text-primary-600',
    border: 'border-primary-200',
    borderActive: 'border-primary-500',
    gradient: 'from-primary-400 to-primary-600',
    ring: 'ring-primary-500/20',
    hover: 'hover:bg-primary-100',
  },
  accent: {
    bg: 'bg-accent-50',
    bgDark: 'bg-accent-500',
    text: 'text-accent-500',
    textDark: 'text-accent-600',
    border: 'border-accent-200',
    borderActive: 'border-accent-500',
    gradient: 'from-accent-400 to-accent-600',
    ring: 'ring-accent-500/20',
    hover: 'hover:bg-accent-100',
  },
  secondary: {
    bg: 'bg-secondary-50',
    bgDark: 'bg-secondary-500',
    text: 'text-secondary-500',
    textDark: 'text-secondary-600',
    border: 'border-secondary-200',
    borderActive: 'border-secondary-500',
    gradient: 'from-secondary-400 to-secondary-600',
    ring: 'ring-secondary-500/20',
    hover: 'hover:bg-secondary-100',
  },
} as const

export type ProductColorKey = keyof typeof productColors
