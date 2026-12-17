import type { ButtonHTMLAttributes } from 'react'
import { useTranslation } from 'react-i18next'
import { DragDropVerticalIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { cn } from '@/lib/utils'

export function DragHandle({
  className,
  position,
  total,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  position: number
  total: number
}) {
  const { t } = useTranslation()
  return (
    <button
      type="button"
      aria-label={t('common.reorder', { position, total })}
      className={cn(
        'flex size-6 shrink-0 cursor-grab items-center justify-center text-muted-foreground hover:text-foreground active:cursor-grabbing',
        className,
      )}
      {...props}
    >
      <HugeiconsIcon
        icon={DragDropVerticalIcon}
        size={16}
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </button>
  )
}
