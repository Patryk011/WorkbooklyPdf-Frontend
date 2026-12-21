import type { KeyboardEvent } from 'react'
import { useEffect } from 'react'
import { createPortal } from 'react-dom'

import { joinClassNames } from '@/utils/joinClassNames/joinClassNames'
import { toDataAttributes } from '@/utils/toDataAttributes/toDataAttributes'

import { useDropdown } from '@/hooks/useDropdown/useDropdown'

import { Icon } from '@/atoms/Icon/Icon'
import { Typography } from '@/atoms/Typography/Typography'

import type { IMenuProps } from './Menu.types'
import { nextMenuIndex } from './Menu.utils'

import styles from './Menu.module.scss'

export const Menu = ({ className, id, items, label, renderTrigger }: IMenuProps) => {
  const { anchor, close, isOpen, layer, open, panel, position } = useDropdown<HTMLButtonElement, HTMLDivElement>(id)

  const closeAndRefocus = () => {
    close()
    anchor.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape' || event.key === 'Tab') {
      event.preventDefault()
      closeAndRefocus()
      return
    }
    const buttons = [...event.currentTarget.querySelectorAll('button')]
    const nextIndex = nextMenuIndex(event.key, buttons.indexOf(event.target as HTMLButtonElement), buttons.length)
    if (nextIndex !== null) {
      event.preventDefault()
      buttons[nextIndex]?.focus()
    }
  }

  useEffect(() => {
    if (isOpen) {
      panel.current?.querySelector('button')?.focus({ preventScroll: true })
    }
  }, [isOpen, panel])

  return (
    <>
      {renderTrigger({
        'aria-controls': isOpen ? id : undefined,
        'aria-expanded': isOpen,
        'aria-haspopup': 'menu',
        onClick: isOpen ? close : open,
        ref: anchor,
      })}
      {isOpen &&
        layer &&
        createPortal(
          <div
            ref={panel}
            aria-label={label}
            className={joinClassNames(styles.menu, className)}
            id={id}
            role="menu"
            style={position ?? undefined}
            onKeyDown={handleKeyDown}
          >
            {items.map((item) => (
              <button
                key={item.label}
                className={styles.item}
                {...toDataAttributes({ danger: item.isDanger })}
                role="menuitem"
                tabIndex={-1}
                type="button"
                onClick={() => {
                  closeAndRefocus()
                  item.onSelect()
                }}
              >
                {item.icon && <Icon name={item.icon} />}
                <Typography color="inherit">{item.label}</Typography>
              </button>
            ))}
          </div>,
          layer,
        )}
    </>
  )
}
