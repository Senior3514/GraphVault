'use client';

/**
 * Shared icon-only button + close glyph, consolidating ~7 near-identical
 * hand-rolled `<button><svg>...</svg></button>` pairs that had each picked a
 * slightly different tap-target size (some as small as 16px) and hover style.
 * `size="xs"` is the smallest allowed tap target (28px) - still comfortable,
 * never the 16-20px squares this replaces.
 */

export type IconButtonSize = 'xs' | 'sm' | 'md';

const SIZE_CLASSES: Record<IconButtonSize, string> = {
  xs: 'h-7 w-7',
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
};

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  size?: IconButtonSize;
  /** Extra classes merged after the base styling (can override hover/opacity). */
  className?: string;
}

export function IconButton({
  size = 'sm',
  className = '',
  children,
  type = 'button',
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      className={[
        'inline-flex shrink-0 items-center justify-center rounded-lg text-neutral-500',
        'transition-colors hover:bg-neutral-800 hover:text-neutral-200',
        'focus:outline-none focus-visible:ring-1 focus-visible:ring-accent-500',
        SIZE_CLASSES[size],
        className,
      ].join(' ')}
      {...props}
    >
      {children}
    </button>
  );
}

/** The shared close ("x") glyph every `IconButton` close action should use. */
export function XIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className} aria-hidden="true">
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
