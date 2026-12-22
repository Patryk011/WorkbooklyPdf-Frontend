import { useUsers } from '@/hooks/api/admin/useUsers/useUsers'

import { Typography } from '@/atoms/Typography/Typography'

import { NewUserForm } from '@/organisms/NewUserForm/NewUserForm'
import { UserTable } from '@/organisms/UserTable/UserTable'

import { usersPageMessages as messages } from './UsersPage.messages'

import styles from './UsersPage.module.scss'

export const UsersPage = () => {
  const { data: users } = useUsers()

  return (
    <div className={styles.usersPage}>
      <div className={styles.users}>
        <Typography as="h1" variant="heading1">
          {messages.title}
        </Typography>
        <UserTable users={users} />
      </div>
      <NewUserForm />
    </div>
  )
}
