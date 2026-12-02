import { cn } from '../../lib/utils'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'h-11 w-full rounded border border-border bg-transparent px-3',
        'text-foreground placeholder:text-muted',
        'focus-visible:outline-2 focus-visible:outline-offset-2',
        'focus-visible:outline-primary dark:border-[#414141]',
        'dark:text-[#f4f2ed] dark:placeholder:text-[#c5c0b5]',
        className
      )}
      {...props}
    />
  )
}