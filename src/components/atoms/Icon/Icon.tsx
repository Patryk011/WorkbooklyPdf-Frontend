import type { CSSProperties } from 'react'

import { cx } from 'class-variance-authority'

import { icons } from './Icon.consts'
import type { IIconProps } from './Icon.types'

import styles from './Icon.module.scss'

export const Icon = ({ className, name, size = 18, style, ...props }: IIconProps) => (
  <span
    aria-hidden
    {...props}
    className={cx(styles.icon, className)}
    style={{ '--icon-size': `${size}px`, '--icon-url': `url("${icons[name]}")`, ...style } as CSSProperties}
  />
)
