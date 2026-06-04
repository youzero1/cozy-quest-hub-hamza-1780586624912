import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'soft' | 'ghost' | 'berry';

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  children: ReactNode;
};

export default function Button({ variant = 'primary', className, children, ...rest }: Props) {
  const styles: Record<Variant, string> = {
    primary:
      'bg-[var(--color-moss)] hover:bg-[var(--color-moss-deep)] text-white shadow-md hover:shadow-lg',
    soft:
      'bg-[var(--color-cream-deep)] hover:bg-[#ecddb8] text-[var(--color-bark)]',
    ghost: 'bg-transparent hover:bg-[#f0e1c2] text-[var(--color-bark)]',
    berry: 'bg-[var(--color-berry)] hover:opacity-90 text-white shadow-md',
  };
  return (
    <button
      {...rest}
      className={cn(
        'inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed',
        styles[variant],
        className,
      )}
    >
      {children}
    </button>
  );
}
