import { CONTAINER_PADDING_CLASS } from '@/lib/constants'
import { cn } from '@/lib/utils'

export default function Container({ children }: { children: React.ReactNode }) {
  return <div className={cn(CONTAINER_PADDING_CLASS, 'mx-auto max-w-[1440px]')}>{children}</div>
}
