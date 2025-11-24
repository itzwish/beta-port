import type { useTranslations } from 'next-intl'

import { SiGithub, SiInstagram, SiYoutube } from '@icons-pack/react-simple-icons'
import { BarChartIcon, MessageCircleIcon, MonitorIcon, UserCircleIcon } from 'lucide-react'

// Seems that next-intl doesn't expose the type for translation key,
// so we extract it here
type TranslationKey = Parameters<ReturnType<typeof useTranslations<never>>>[0]

type HeaderLinks = Array<{
  icon: React.ReactNode
  href: string
  key: string
  labelKey: TranslationKey
}>

export const HEADER_LINKS: HeaderLinks = [
  {
    icon: <MessageCircleIcon className='size-3.5' />,
    href: '/guestbook',
    key: 'guestbook',
    // t('common.labels.guestbook')
    labelKey: 'common.labels.guestbook'
  },
  {
    icon: <BarChartIcon className='size-3.5' />,
    href: '/dashboard',
    key: 'dashboard',
    // t('common.labels.dashboard')
    labelKey: 'common.labels.dashboard'
  },
  {
    icon: <UserCircleIcon className='size-3.5' />,
    href: '/about',
    key: 'about',
    // t('common.labels.about')
    labelKey: 'common.labels.about'
  },
  {
    icon: <MonitorIcon className='size-3.5' />,
    href: '/uses',
    key: 'uses',
    // t('common.labels.uses')
    labelKey: 'common.labels.uses'
  }
]

type FooterLinks = Array<{
  id: number
  links: Array<{
    href: string
    labelKey: TranslationKey
  }>
}>

export const FOOTER_LINKS: FooterLinks = [
  {
    id: 1,
    links: [
      // t('common.labels.home')
      { href: '/', labelKey: 'common.labels.home' },
      // t('common.labels.about')
      { href: '/about', labelKey: 'common.labels.about' },
      // t('common.labels.dashboard')
      { href: '/dashboard', labelKey: 'common.labels.dashboard' }
    ]
  },
  {
    id: 2,
    links: [
      // t('common.labels.guestbook')
      { href: '/guestbook', labelKey: 'common.labels.guestbook' },
      // t('common.labels.uses')
      { href: '/uses', labelKey: 'common.labels.uses' },
      // t('common.labels.links')
      { href: 'https://itzwish.me', labelKey: 'common.labels.links' }
    ]
  },
  {
    id: 3,
    links: [
      // t('common.labels.instagram')
      { href: 'https://itzwish.me', labelKey: 'common.labels.instagram' },
      // t('common.labels.github')
      { href: 'https://itzwish.me', labelKey: 'common.labels.github' }
    ]
  },
  {
    id: 4,
    links: [
      // t('common.labels.terms')
      { href: '/terms', labelKey: 'common.labels.terms' },
      // t('common.labels.privacy')
      { href: '/privacy', labelKey: 'common.labels.privacy' }
    ]
  }
]

type SocialLinks = Array<{
  href: string
  title: string
  icon: React.ReactNode
}>

export const SOCIAL_LINKS: SocialLinks = [
  {
    href: 'https://itzwish.me',
    title: 'GitHub',
    icon: <SiGithub />
  },
  {
    href: 'https://itzwish.me',
    title: 'Instagram',
    icon: <SiInstagram />
  },
  {
    href: 'https://itzwish.lol',
    title: 'YouTube',
    icon: <SiYoutube />
  }
]

type AccountSidebarLinks = Array<{
  href: string
  labelKey: TranslationKey
}>

export const ACCOUNT_SIDEBAR_LINKS: AccountSidebarLinks = [
  {
    href: '/account',
    // t('common.labels.account')
    labelKey: 'common.labels.account'
  },
  {
    href: '/account/settings',
    // t('common.labels.settings')
    labelKey: 'common.labels.settings'
  }
]
