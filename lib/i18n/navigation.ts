import type { Language } from './dictionaries'
import { getDictionary } from './get-dictionary'

export const navigationPaths = [
  { href: '/' },
  { href: '/notre-histoire' },
  { href: '/gaa-2030' },
  { href: '/transformaction' },
  { href: '/solutions' },
  { href: '/academy' },
  { href: '/expertises' },
  { href: '/impact' },
  { href: '/insights' },
  { href: '/media' },
  { href: '/press' },
  { href: '/contact' },
] as const

export const secondaryNavigationPaths = [
  { href: '/media' },
  { href: '/press' },
] as const

export function getNavigationItems(lang: Language) {
  const labels = getDictionary(lang).nav

  return navigationPaths.map((item, index) => ({
    href: item.href,
    label: labels[index],
  }))
}

export function getSecondaryNavigationItems(lang: Language) {
  const items = getNavigationItems(lang)

  return secondaryNavigationPaths.map(({ href }) => {
    const item = items.find((entry) => entry.href === href)
    if (!item) throw new Error(`Missing navigation item for ${href}`)
    return item
  })
}
