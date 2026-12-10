'use client';

import { getProgrammeMeta, normalizeProgrammeCode, type ProgrammeCode } from '@/lib/programmes';
import { cn } from '@/lib/utils';

interface ProgrammeBadgeProps {
  programme?: string | null;
  className?: string;
  showFullName?: boolean;
}

export function ProgrammeBadge({ programme, className, showFullName = false }: ProgrammeBadgeProps) {
  const code: ProgrammeCode = normalizeProgrammeCode(programme);
  const meta = getProgrammeMeta(code);

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-bold tracking-wide uppercase',
        meta.badgeClass,
        className
      )}
    >
      {showFullName ? `${meta.shortName} (${meta.fullName})` : meta.shortName}
    </span>
  );
}
