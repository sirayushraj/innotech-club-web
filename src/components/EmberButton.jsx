import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

/**
 * Architectural primary action button (unslop: alabaster ramp fill with dark ink,
 * crisp 150ms hover step, 90ms press sink — zero glowing blobs or spark particles).
 */
export default function EmberButton({ to = '/join', children, small = false, onClick, type, className = '' }) {
  const classes = `group inline-flex items-center justify-center gap-2 rounded-[10px] bg-ink text-[#0a0a0b] font-medium tracking-normal transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:-translate-y-[1px] hover:bg-white active:translate-y-[1px] active:scale-[0.985] active:duration-75 ${
    small ? 'min-h-[40px] px-4 text-xs' : 'min-h-[46px] px-6 text-sm'
  } ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-[3px]"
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
