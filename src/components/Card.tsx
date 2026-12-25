
import type { ReactNode } from 'react'

type CardProps = {
  title?: string
  children: ReactNode
}

function Card({ title, children }: CardProps) {
  return (
    <article>
      {title && <h3>{title}</h3>}
      {children}
    </article>
  )
}

export default Card
