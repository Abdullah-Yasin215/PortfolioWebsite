import type { ReactNode } from 'react';
import { useInView } from '../hooks';

interface RevealCardProps {
  id?: string;
  children: ReactNode;
  className?: string;
  immediate?: boolean;
}

export function RevealCard({ id, children, className = '', immediate = false }: RevealCardProps) {
  const { ref, isVisible } = useInView(0.1);
  const shown = immediate || isVisible;

  return (
    <section
      id={id}
      ref={ref}
      className={`bubble-card rounded-[30px] border border-white/85 bg-white/92 p-6 shadow-[0_1px_3px_rgba(15,17,20,0.035),0_12px_32px_-24px_rgba(15,17,20,0.12)] backdrop-blur-[14px] dark:border-[#252930] dark:bg-[#14161A]/90 sm:p-9 lg:p-11 ${
        immediate ? '' : `reveal-card ${shown ? 'is-visible' : ''}`
      } ${className}`}
    >
      {children}
    </section>
  );
}
