type LogoProps = React.SVGAttributes<SVGElement>

const Logo = (props: LogoProps) => {
  return (
    <svg
      xmlns='http://www.w3.org/2000/svg'
      viewBox='0 0 24 24'
      fill='none'
      stroke='currentColor'
      strokeWidth='2'
      strokeLinecap='round'
      strokeLinejoin='round'
      {...props}
    >
      {/* Stylized W path - modern and minimal design */}
      <path d='M4 4l2 16l2-6l2 6l2-6l2 6l2-16' strokeWidth='2' fill='none' />
    </svg>
  )
}

export { Logo }
