import { Button } from '@/components/ui'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { signIn } from 'next-auth/react'
import React, { useState } from 'react'
import LoginForm from './forms/LoginForm'
import RegisterForm from './forms/RegisterForm'

interface Props {
  open: boolean
  onClose: () => void
}

const AuthModal: React.FC<Props> = ({ open, onClose }) => {
  const [type, setType] = useState<'login' | 'register'>('login')

  const onSwitchType = () => setType(type === 'login' ? 'register' : 'login')

  const handleClose = () => onClose()
  
  const handleSignIn = (provider: string) => signIn(provider, {
    callbackUrl: '/',
    redirect: true,
  })

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className='w-[450px] bg-white p-10'>
        {type === 'login' ? (
          <LoginForm onClose={handleClose} />
        ) : (
          <RegisterForm onClose={handleClose} />
        )}

        <hr />
        <div className='flex gap-2'>
          <Button
            variant="secondary"
            onClick={() => handleSignIn('github')}
            type="button"
            className="gap-2 h-12 p-2 flex-1">
            <img 
              className="w-6 h-6" 
              src="https://github.githubassets.com/favicons/favicon.svg"
              alt='GitHub logo'
            />
            GitHub
          </Button>

          <Button
            variant="secondary"
            onClick={() => handleSignIn('google')}
            type="button"
            className="gap-2 h-12 p-2 flex-1">
            <img
              className="w-6 h-6"
              src="https://fonts.gstatic.com/s/i/productlogos/googleg/v6/24px.svg"
              alt='Google logo'
            />
            Google
          </Button>
        </div>

        <Button variant="outline" onClick={onSwitchType} type="button" className="h-12">
          {type !== 'login' ? 'Войти' : 'Регистрация'}
        </Button>
      </DialogContent>
    </Dialog>
  )
}

export default AuthModal