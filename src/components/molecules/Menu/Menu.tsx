import { useRef, useState } from 'react'

import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { IMenuProps } from './Menu.types'

import styles from './Menu.module.scss'

export const Menu = ({ className, id, items, renderTrigger }: IMenuProps) => {
  const trigger = useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div
      className={styles.menu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false)
        }
      }}
      onKeyDown={(event) => {
        if (isOpen && event.key === 'Escape') {
          setIsOpen(false)
          trigger.current?.focus()
        }
      }}
    >
      {renderTrigger({
        'aria-controls': id,
        'aria-expanded': isOpen,
        onClick: () => setIsOpen(!isOpen),
        ref: trigger,
      })}
      {isOpen && (
        // Safari does not focus clicked buttons, so the focusable list keeps the click inside the menu.
        <ul className={joinClassNames(styles.list, className)} id={id} tabIndex={-1}>
          {items.map((item) => (
            <li key={item.label}>
              <button
                className={styles.item}
                {...toDataAttributes({ danger: item.isDanger })}
                type="button"
                onClick={() => {
                  setIsOpen(false)
                  trigger.current?.focus()
                  item.onSelect()
                }}
              >
                {item.icon && <Icon name={item.icon} />}
                <Typography color="inherit">{item.label}</Typography>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
