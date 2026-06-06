'use client'

import Link from 'next/link'
import { IconChevronRight } from '@tabler/icons-react'
import { cn } from '@/lib/utils'

export type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbProps = {
  items: BreadcrumbItem[]
  className?: string
  centered?: boolean
}

export function Breadcrumb({ items, className, centered = false }: BreadcrumbProps) {
  if (items.length <= 1) {
    return null
  }

  return (
    <nav aria-label="Breadcrumb" className={cn(className)}>
      <ol
        className={cn(
          'flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm',
          centered && 'justify-center',
        )}
      >
        {items.map((item, index) => {
          const isLast = index === items.length - 1

          return (
            <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-1.5">
              {index > 0 && (
                <IconChevronRight
                  className="size-3.5 shrink-0 text-cream/40"
                  stroke={2}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.href ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  className="max-w-[12rem] sm:max-w-xs md:max-w-md line-clamp-2 font-medium text-cream sm:truncate sm:line-clamp-none"
                  title={item.label}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="text-cream/60 transition-colors hover:text-cream"
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
