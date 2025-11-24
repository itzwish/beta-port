import type { ComponentPropsWithoutRef } from 'react'

import { cn } from '@/utils/cn'

type Props = ComponentPropsWithoutRef<'svg'>

const WLogo = ({ className, ...props }: Props) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn('size-6', className)}
      {...props}
    >
      {/* Stylized W path */}
      <path d='M3 4l3 16h2l2-8 2 8h2l3-16' fill='none' strokeWidth='2' />
    </svg>
  )
}

export default WLogo
