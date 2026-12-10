import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Tactile primary action button with top specular rim and liquid sheen sweep.
 */
export default function EmberButton({
  to = '/join',
  children,
  small = false,
  variant = 'primary',
  onClick,
  type,
  className = '',
}) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[11px] font-medium tracking-normal transition-[background-color,border-color,transform,box-shadow] duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-[1px] active:translate-y-[1px] active:scale-[0.985] active:duration-75';

  const appearance =
    variant === 'glass'
      ? 'liquid-glass text-ink hover:border-white/25'
      : 'bg-gradient-to-b from-[#faf8f4] to-[#e6e1d9] text-[#0a0a0b] shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_8px_24px_rgba(0,0,0,0.35)] hover:from-white hover:to-[#f0ece5]';

  const size = small ? 'min-h-[40px] px-4 text-xs' : 'min-h-[46px] px-6 text-sm';
  const classes = `${base} ${appearance} ${size} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
      />
      <span className="relative z-10">{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="relative z-10 h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]"
      />
    </>
  );

  if (onClick || type) {
    return (
      <button type={type || 'button'} onClick={onClick} className={classes}>
        {inner}
      </button>
    );
  }

  return (
    <Link to={to} className={classes}>
      {inner}
    </Link>
  );
}
