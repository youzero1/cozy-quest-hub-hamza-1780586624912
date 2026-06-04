import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

type Props = {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
};

export default function Card({ children, className, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'cozy-card rounded-3xl p-5 transition-all',
        onClick && 'cursor-pointer hover:-translate-y-0.5 hover:shadow-lg',
        className,
      )}
    >
      {children}
    </div>
  );
}
