import type { HTMLAttributes, ReactNode } from 'react'

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  className?: string
  as?: 'div' | 'section' | 'header' | 'footer' | 'main'
}

/**
 * Architectural page container matching the MONO 12-column grid spec:
 * 1376px max-width with 16px mobile and 32px desktop horizontal margins.
 */
export function Container({
  children,
  className = '',
  as: Component = 'div',
  ...props
}: ContainerProps) {
  return (
    <Component
      className={`mx-auto w-full max-w-[1376px] px-4 md:px-8 ${className}`.trim()}
      {...props}
    >
      {children}
    </Component>
  )
}
