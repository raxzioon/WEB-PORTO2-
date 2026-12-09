import type { ProjectThemeAccent } from './content';

export interface ProjectAccentStyle {
  barBgClass: string;
  barTextClass: string;
  badgeBgClass: string;
  badgeTextClass: string;
  ctaAccentBgClass: string;
  dotColorClass: string;
}

export const PROJECT_ACCENT_STYLES: Record<ProjectThemeAccent, ProjectAccentStyle> = {
  highlight: {
    barBgClass: 'bg-[var(--color-highlight)]',
    barTextClass: 'text-[var(--color-ink)]',
    badgeBgClass: 'bg-[var(--color-ink)]',
    badgeTextClass: 'text-white',
    ctaAccentBgClass: 'bg-[var(--color-mint)]',
    dotColorClass: 'bg-[var(--color-telkom)]',
  },
  telkom: {
    barBgClass: 'bg-[var(--color-telkom)]',
    barTextClass: 'text-white',
    badgeBgClass: 'bg-[var(--color-highlight)]',
    badgeTextClass: 'text-[var(--color-ink)]',
    ctaAccentBgClass: 'bg-[var(--color-highlight)]',
    dotColorClass: 'bg-[var(--color-telkom)]',
  },
  'accent-blue': {
    barBgClass: 'bg-[var(--color-accent-blue)]',
    barTextClass: 'text-white',
    badgeBgClass: 'bg-[var(--color-highlight)]',
    badgeTextClass: 'text-[var(--color-ink)]',
    ctaAccentBgClass: 'bg-[var(--color-mint)]',
    dotColorClass: 'bg-[var(--color-accent-blue)]',
  },
  mint: {
    barBgClass: 'bg-[var(--color-mint)]',
    barTextClass: 'text-[var(--color-ink)]',
    badgeBgClass: 'bg-[var(--color-ink)]',
    badgeTextClass: 'text-[var(--color-mint)]',
    ctaAccentBgClass: 'bg-[var(--color-mint)]',
    dotColorClass: 'bg-[var(--color-mint)]',
  },
};
