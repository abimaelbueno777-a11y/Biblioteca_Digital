import { cn } from '../../lib/utils'

export function Button({ variant = 'default', className, ...props }) {
  const styles =
    variant === 'outline'
      ? [
          'border border-border bg-transparent text-foreground',
          'hover:bg-black/5 dark:border-[#414141]',
          'dark:text-[#f4f2ed] dark:hover:bg-white/5'
        ].join(' ')
      : 'bg-primary text-[#17140d] hover:bg-[#c7a64f]'

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded px-4 py-2',
        'text-sm font-semibold transition-colors',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'focus-visible:outline-primary disabled:cursor-not-allowed',
        'disabled:opacity-50',
        styles,
        className
      )}
      {...props}
    />
  )
}