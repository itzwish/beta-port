import 'server-only'

// eslint-disable-next-line no-restricted-imports -- this is @/lib/content
import { allPages } from '../../.content-collections/generated'

export const getPageBySlug = (locale: string, slug: string) => {
  return allPages.find((p) => p.slug === slug && p.locale === locale)
}

// eslint-disable-next-line no-restricted-imports -- this is @/lib/content
export * from '../../.content-collections/generated'
