import { Media } from '@/components/Media'
import RichText from '@/components/RichText'
import { StepsBlock } from '@/payload-types'
import * as motion from 'motion/react-client'

type StepItemProps = StepsBlock['steps'][0] & { index: number }

const StepItem: React.FC<StepItemProps> = ({ index, ...step }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.2, delay: 0.3 * index, type: 'spring', stiffness: 100 }}
      className="grid gap-4 place-items-center"
    >
      <Media resource={step.icon} className="size-20" />
      <div className="text-lg font-semibold text-primary text-center">Step {index + 1}</div>
      <RichText data={step.content} className="text-center" />
    </motion.div>
  )
}

export default StepItem
