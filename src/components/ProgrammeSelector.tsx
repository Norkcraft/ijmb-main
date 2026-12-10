'use client';

import { CheckCircle2 } from 'lucide-react';
import { PROGRAMME_CODES, PROGRAMME_META, type ProgrammeCode } from '@/lib/programmes';
import { cn } from '@/lib/utils';

export interface ProgrammeAvailability {
  code: ProgrammeCode;
  active: boolean;
  formFee: number | null;
}

interface ProgrammeSelectorProps {
  value: ProgrammeCode;
  onChange: (code: ProgrammeCode) => void;
  availability?: Partial<Record<ProgrammeCode, ProgrammeAvailability>>;
  disabled?: boolean;
  compact?: boolean;
}

export function ProgrammeSelector({
  value,
  onChange,
  availability,
  disabled = false,
  compact = false,
}: ProgrammeSelectorProps) {
  return (
    <div className={cn('grid gap-3', compact ? 'grid-cols-2' : 'grid-cols-1 sm:grid-cols-2')} role="radiogroup" aria-label="Select Academic Programme">
      {PROGRAMME_CODES.map((code) => {
        const meta = PROGRAMME_META[code];
        const info = availability?.[code];
        const isAvailable = info ? info.active && (info.formFee === null || info.formFee > 0) : true;
        const selected = value === code;
        const fee = info?.formFee;

        return (
          <button
            key={code}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled || !isAvailable}
            onClick={() => onChange(code)}
            className={cn(
              'relative text-left rounded-xl border-2 p-3.5 transition-all focus:outline-none focus:ring-2 focus:ring-primary/40',
              selected
                ? code === 'JUPEB'
                  ? 'border-indigo-600 bg-indigo-50/70 shadow-sm'
                  : 'border-primary bg-primary/5 shadow-sm'
                : 'border-border bg-background hover:border-muted-foreground/40',
              (disabled || !isAvailable) && 'opacity-60 cursor-not-allowed'
            )}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-heading font-bold text-base text-foreground">{meta.shortName}</span>
                  {fee !== undefined && fee !== null && fee > 0 && (
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-background border text-foreground">
                      Form: ₦{fee.toLocaleString()}
                    </span>
                  )}
                  {info && !isAvailable && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                      Unavailable
                    </span>
                  )}
                </div>
                {!compact && (
                  <>
                    <p className="text-[11px] font-medium text-muted-foreground mt-0.5">{meta.fullName}</p>
                    <p className="text-xs text-muted-foreground mt-1.5 leading-snug">{meta.summary}</p>
                  </>
                )}
              </div>
              {selected && (
                <CheckCircle2
                  size={18}
                  className={cn('shrink-0 mt-0.5', code === 'JUPEB' ? 'text-indigo-600' : 'text-primary')}
                />
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}
