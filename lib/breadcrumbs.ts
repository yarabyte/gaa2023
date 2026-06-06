import type { BreadcrumbItem } from '@/components/Breadcrumb'
import type { Language } from '@/lib/i18n/dictionaries'
import { getNavigationItems, navigationPaths } from '@/lib/i18n/navigation'

export function getBreadcrumbItems(
  pathname: string,
  lang: Language,
  currentLabel?: string,
): BreadcrumbItem[] {
  const navItems = getNavigationItems(lang)
  const home: BreadcrumbItem = { label: navItems[0].label, href: '/' }

  if (pathname === '/') {
    return [home]
  }

  const navIndex = navigationPaths.findIndex((path) => path.href === pathname)
  if (navIndex > 0) {
    return [home, { label: navItems[navIndex].label }]
  }

  if (pathname.startsWith('/insights/')) {
    const insightsIndex = navigationPaths.findIndex((path) => path.href === '/insights')
    return [
      home,
      { label: navItems[insightsIndex].label, href: '/insights' },
      { label: currentLabel ?? navItems[insightsIndex].label },
    ]
  }

  return [home]
}
