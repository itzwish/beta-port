import { allPages } from '@/lib/content'

export const PROTECTED_ROUTES = ['/admin', '/account', '/account/settings']

type GetPathnamesOptions = {
  includeProtectedRoutes?: boolean
}

export const getPathnames = (options: GetPathnamesOptions = {}) => {
  const { includeProtectedRoutes = false } = options

  const publicRoutes = ['/', '/guestbook', '/dashboard', ...new Set(allPages.map((page) => `/${page.slug}`))]

  if (includeProtectedRoutes) {
    return [...publicRoutes, ...PROTECTED_ROUTES]
  }

  return publicRoutes
}
