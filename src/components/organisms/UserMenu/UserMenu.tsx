import { useNavigate } from '@tanstack/react-router'

import { isDemoSite } from '@/utils/isDemoSite/isDemoSite'

import { useLogout } from '@/hooks/api/auth/useLogout/useLogout'
import { useMe } from '@/hooks/api/me/useMe/useMe'

import { Icon } from '@/atoms/Icon/Icon'
import { Tag } from '@/atoms/Tag/Tag'
import { Typography } from '@/atoms/Typography/Typography'

import { Menu } from '@/molecules/Menu/Menu'

import { userMenuMessages } from './UserMenu.messages'

import styles from './UserMenu.module.scss'

export const UserMenu = () => {
  const { data: me } = useMe()
  const logout = useLogout()
  const navigate = useNavigate()

  if (!me) {
    return null
  }
  if (isDemoSite) {
    return <Tag tone="info">{userMenuMessages.demo}</Tag>
  }

  const totpItem = { label: userMenuMessages.totp, onSelect: () => void navigate({ to: '/account/totp' }) }
  const logoutItem = { label: userMenuMessages.logout, onSelect: () => logout.mutate() }

  return (
    <Menu
      id="user-menu"
      items={me.role === 'DEMO' ? [logoutItem] : [totpItem, logoutItem]}
      label={userMenuMessages.label}
      renderTrigger={(triggerProps) => (
        <button {...triggerProps} className={styles.trigger} type="button">
          <Typography aria-hidden className={styles.avatar} color="accent" variant="smallStrong">
            {me.username.charAt(0).toUpperCase()}
          </Typography>
          <Typography className={styles.name} variant="bodyMedium">
            {me.username}
          </Typography>
          <Icon className={styles.arrow} name="down" size={16} />
        </button>
      )}
    />
  )
}
