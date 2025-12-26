import React from 'react'
import { useSession } from 'next-auth/react'
import { Button } from '../ui/button'
import { CircleUser, User } from 'lucide-react'
import Link from 'next/link'
import { useTranslations } from 'next-intl'

interface Props {
  onClickSignIn?: () => void;
  className?: string;
}

const ProfileButton: React.FC<Props> = ({ className, onClickSignIn }) => {
  const { data: session } = useSession()
  const t = useTranslations('profile')

  return (
    <div className={className}>
      {!session ? (
        <Button onClick={onClickSignIn} variant="outline" className="flex items-center gap-1">
          <User size={16} />
          {t('signIn')}
        </Button>
      ) : (
        <Link href="/profile">
          <Button variant="secondary" className="flex items-center gap-2">
            <CircleUser size={18} />
            {t('profile')}
          </Button>
        </Link>
      )}
    </div>
  )
}

export default ProfileButton
