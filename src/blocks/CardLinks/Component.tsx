import React from 'react'

import type { CardLinksBlock as CardLinksBlockProps } from '@/payload-types'
import CardComponent from './CardComponent'

export const CardLinksBlock: React.FC<CardLinksBlockProps> = ({ cards }) => {
  if (!cards || cards.length === 0) return null
  return (
    <section className="container my-16">
      <div className="flex flex-col gap-16">
        {cards.map((card, index) => (
          <CardComponent key={card.id} index={index} {...card} />
        ))}
      </div>
    </section>
  )
}
