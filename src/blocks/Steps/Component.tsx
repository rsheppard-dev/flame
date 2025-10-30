import type { StepsBlock as StepsBlockProps } from 'src/payload-types'

import React from 'react'
import StepItem from './StepItem'

export const StepsBlock: React.FC<StepsBlockProps> = ({ steps }) => {
  return (
    <section className="container bg-card py-8">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        {steps.map((step, index) => (
          <StepItem key={step.id} {...step} index={index} />
        ))}
      </div>
    </section>
  )
}
