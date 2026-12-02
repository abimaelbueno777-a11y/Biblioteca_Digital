import { cn } from '../../lib/utils'

export function Card({ className, ...props }) {
  return (
    <section
      className={cn(
        'rounded border border-[#d7d4cc] bg-white',
        'text-[#292824] shadow-sm',
        'dark:border-[#414141] dark:bg-[#252525]',
        'dark:text-[#f4f2ed]',
        className
      )}
      {...props}
    />
  )
}