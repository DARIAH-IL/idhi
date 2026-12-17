import * as React from 'react'
import {
  Button as ButtonPrimitive,
  OverlayArrow,
  Tooltip as TooltipPrimitive,
  TooltipTrigger as TooltipTriggerPrimitive,
} from 'react-aria-components'

import { cn } from '@/lib/utils'

function TooltipTrigger({
  delay = 0,
  ...props
}: React.ComponentProps<typeof TooltipTriggerPrimitive>) {
  return (
    <TooltipTriggerPrimitive
      data-slot="tooltip-trigger"
      delay={delay}
      {...props}
    />
  )
}

function TooltipText({
  tooltip,
  tooltipClassName,
  children,
}: {
  tooltip: React.ReactNode
  tooltipClassName?: string
  children: React.ReactNode
}) {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <TooltipTrigger
      isOpen={isOpen}
      onOpenChange={setIsOpen}
      shouldCloseOnPress={false}
    >
      <ButtonPrimitive
        slot={null}
        onPress={() => setIsOpen(true)}
        className="-my-1 min-h-6 cursor-help rounded-sm text-start outline-none data-focus-visible:ring-2 data-focus-visible:ring-ring/70"
      >
        {children}
      </ButtonPrimitive>
      <Tooltip className={tooltipClassName}>{tooltip}</Tooltip>
    </TooltipTrigger>
  )
}

function Tooltip({
  className,
  placement = 'bottom',
  offset = 10,
  crossOffset = 0,
  children,
  ...props
}: Omit<
  React.ComponentProps<typeof TooltipPrimitive>,
  'children' | 'className'
> & {
  className?: string
  children?: React.ReactNode
}) {
  return (
    <TooltipPrimitive
      data-slot="tooltip-content"
      placement={placement}
      offset={offset}
      crossOffset={crossOffset}
      className={cn(
        'z-50 inline-flex w-fit max-w-xs origin-(--trigger-anchor-point) items-center gap-1.5 rounded-md bg-foreground px-3 py-1.5 text-xs text-background has-data-[slot=kbd]:pe-1.5 data-entering:animate-in data-entering:fade-in-0 data-entering:zoom-in-95 data-exiting:animate-out data-exiting:fade-out-0 data-exiting:zoom-out-95 data-[placement=bottom]:slide-in-from-top-2 data-[placement=start]:slide-in-from-end-2 data-[placement=end]:slide-in-from-start-2 data-[placement=top]:slide-in-from-bottom-2 **:data-[slot=kbd]:relative **:data-[slot=kbd]:isolate **:data-[slot=kbd]:z-50 **:data-[slot=kbd]:rounded-sm',
        className,
      )}
      {...props}
    >
      {children}
      <OverlayArrow
        aria-hidden="true"
        className="z-50 size-2.5 translate-y-[calc(-50%-2px)] rotate-45 rounded-[2px] bg-foreground"
        style={({ placement: arrowPlacement, defaultStyle }) => ({
          ...defaultStyle,
          rotate: '0deg',
          translate: '0',
          transform:
            arrowPlacement === 'bottom'
              ? 'translate(-50%, calc(50% + 2px)) rotate(45deg)'
              : arrowPlacement === 'top'
                ? 'translate(-50%, calc(-50% - 2px)) rotate(45deg)'
                : arrowPlacement === 'left'
                  ? 'translate(calc(-50% - 2px), -50%) rotate(45deg)'
                  : 'translate(calc(50% + 2px), -50%) rotate(45deg)',
        })}
      />
    </TooltipPrimitive>
  )
}

export { Tooltip, TooltipText, TooltipTrigger }
