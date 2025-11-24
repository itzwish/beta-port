import { Section } from '@react-email/components'

const Logo = () => {
  return (
    <Section className='mb-6'>
      <div
        style={{
          width: '48px',
          height: '48px',
          backgroundColor: '#000',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: '24px',
          fontWeight: 'bold',
          fontFamily: 'system-ui'
        }}
      >
        W
      </div>
    </Section>
  )
}

export default Logo
