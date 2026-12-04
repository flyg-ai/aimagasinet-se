import Link from 'next/link';
import { to } from '@/lib/links';

const SIZE = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
} as const;

/** Per-category color palette so AI-nyheter, Teknik & modeller, Företag
 *  & aktörer and AI-säkerhet are immediately distinguishable in a scan.
 *  Fallback to the generic accent palette for less-used categories. */
const PALETTE: Record<string, { bg: string; border: string; text: string; hover: string }> = {
  'ai-nyheter': {
    bg: 'bg-indigo-100',     border: 'border-indigo-200',     text: 'text-indigo-700',     hover: 'hover:text-indigo-900',
  },
  'teknik-modeller': {
    bg: 'bg-cyan-100',       border: 'border-cyan-200',       text: 'text-cyan-700',       hover: 'hover:text-cyan-900',
  },
  'foretag-aktorer': {
    bg: 'bg-amber-100',      border: 'border-amber-200',      text: 'text-amber-800',      hover: 'hover:text-amber-900',
  },
  'ai-sakerhet-etik': {
    bg: 'bg-rose-100',       border: 'border-rose-200',       text: 'text-rose-700',       hover: 'hover:text-rose-900',
  },
};

const FALLBACK = {
  bg: 'bg-accent-soft',      border: 'border-accent-soft-border',   text: 'text-accent',         hover: 'hover:text-accent-hover',
};

const LABELS: Record<string, string> = {
  'ai-nyheter': 'AI-Nyheter',
  'teknik-modeller': 'Teknik & Modeller',
  'foretag-aktorer': 'Företag & Aktörer',
  'ai-sakerhet-etik': 'AI-Säkerhet',
  'forskning-utveckling': 'Forskning',
  'lagstiftning-policy': 'Lagar & Policy',
  'samhalle-paverkan': 'Samhälle',
};

export function categoryLabel(slug: string): string {
  return LABELS[slug] ?? slug;
}

/** Neutral "quick news" marker for unsigned redaktionen-posts, so readers
 *  can tell a same-day news notice apart from a signed, researched piece.
 *  Not a judgement of quality — just honest about turnaround time. */
export function NewsNoticeBadge({
  size = 'md',
  className = '',
}: {
  size?: keyof typeof SIZE;
  className?: string;
}) {
  return (
    <span
      className={`inline-block rounded-sm border border-zinc-300 bg-zinc-100 font-mono font-semibold uppercase tracking-wider text-zinc-600 ${SIZE[size]} ${className}`}
    >
      Nyhetsnotis
    </span>
  );
}

export function CategoryBadge({
  slug,
  size = 'md',
  className = '',
}: {
  slug: string | null | undefined;
  size?: keyof typeof SIZE;
  /** Extra classes, e.g. `relative z-10` to lift the badge above a
   *  stretched card link so it stays clickable on its own. */
  className?: string;
}) {
  if (!slug) return null;
  const p = PALETTE[slug] ?? FALLBACK;
  // ai-nyheter har ingen egen kategorihub (301:ad till /nyheter, se
  // next.config.mjs) — länka badgen direkt dit istället för via redirecten.
  const href = slug === 'ai-nyheter' ? '/nyheter' : `/kategori/${slug}`;
  return (
    <Link
      href={to(href)}
      className={`inline-block rounded-sm border ${p.border} ${p.bg} ${p.text} ${p.hover} font-mono font-semibold uppercase tracking-wider transition-colors ${SIZE[size]} ${className}`}
    >
      {categoryLabel(slug)}
    </Link>
  );
}
