import { buttonVariants } from '@/atoms/Button/Button.consts'
import { Typography } from '@/atoms/Typography/Typography'

import { sampleBookUrl } from './DemoGuide.consts'
import { demoGuideMessages as messages } from './DemoGuide.messages'

import styles from './DemoGuide.module.scss'

export const DemoGuide = () => (
  <section aria-labelledby="demo-guide-title" className={styles.demoGuide}>
    <Typography as="h2" id="demo-guide-title" variant="heading3">
      {messages.title}
    </Typography>
    <ol className={styles.steps}>
      {messages.steps.map((step) => (
        <Typography key={step} as="li">
          {step}
        </Typography>
      ))}
    </ol>
    <a className={buttonVariants({ className: styles.download, variant: 'secondary' })} download href={sampleBookUrl}>
      <Typography color="inherit" variant="bodyMedium">
        {messages.download}
      </Typography>
    </a>
    <Typography as="p" color="muted" variant="small">
      {messages.hint}
    </Typography>
  </section>
)
