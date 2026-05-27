import { LabelHTMLAttributes } from 'react';

export function Label({
  children,
  className = '',
  ...props
}: LabelHTMLAttributes<HTMLLabelElement>) {
  return (
    <label
      className={`block text-xs font-semibold uppercase tracking-wider text-zinc-600 dark:text-zinc-400 mb-1.5 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}
