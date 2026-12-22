import { Link } from '@tanstack/react-router'

import { useMe } from '@/hooks/api/me/useMe/useMe'

import { Logo } from '@/atoms/Logo/Logo'
import { Typography } from '@/atoms/Typography/Typography'

import { TopBar } from '@/molecules/TopBar/TopBar'

import { UserMenu } from '@/organisms/UserMenu/UserMenu'

import { appHeaderMessages } from './AppHeader.messages'

import styles from './AppHeader.module.scss'

export const AppHeader = () => {
  const { data: me } = useMe()

  return (
    <TopBar
      right={<UserMenu />}
      left={
        <>
          <Logo />
          <nav aria-label={appHeaderMessages.navigation} className={styles.tabs}>
            <Link className={styles.tab} to="/books">
              <Typography color="inherit" variant="bodyMedium">
                {appHeaderMessages.books}
              </Typography>
            </Link>
            {me?.role === 'ADMIN' && (
              <Link className={styles.tab} to="/admin/users">
                <Typography color="inherit" variant="bodyMedium">
                  {appHeaderMessages.users}
                </Typography>
              </Link>
            )}
          </nav>
        </>
      }
    />
  )
}
