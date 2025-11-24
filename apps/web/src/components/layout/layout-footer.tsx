'use client'

import { Link } from '@repo/ui/components/link'
import { useTranslations } from 'next-intl'

import { FOOTER_LINKS } from '@/config/links'

import LocaleSwitcher from './locale-switcher'
import NowPlaying from './now-playing'

const LayoutFooter = () => {
  const t = useTranslations()

  return (
    <footer className='relative mx-auto mb-6 flex w-full max-w-5xl flex-col rounded-2xl bg-background/30 p-8 shadow-xs saturate-100 backdrop-blur-md'>
      <NowPlaying />
      <div className='mt-12 grid grid-cols-2 sm:grid-cols-3'>
        {FOOTER_LINKS.map((list) => (
          <div key={list.id} className='mb-10 flex flex-col items-start gap-4 pr-4'>
            {list.links.map((link) => {
              const { href, labelKey } = link

              return (
                <Link key={href} href={href} variant='muted'>
                  {t(labelKey)}
                </Link>
              )
            })}
          </div>
        ))}
      </div>
      <div className='mt-20 flex flex-col gap-4'>
        <LocaleSwitcher />
        <div className='flex items-center justify-between text-sm'>
          <div>&copy; {new Date().getFullYear()} Wish</div>
          <Link
            href='https://itzwish.me'
            className='flex items-center justify-center overflow-hidden rounded-md border'
          >
            <div className='flex h-8 items-center gap-2 border-r bg-muted px-2'>
              <span className='font-medium'>itzwish.me</span>
            </div>
            <div className='flex h-8 items-center bg-background px-3'>Visit</div>
          </Link>
        </div>
      </div>
    </footer>
  )
}

export default LayoutFooter
