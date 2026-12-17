'use client'

import * as React from 'react'
import {
  composeRenderProps,
  TextArea as TextareaPrimitive,
} from 'react-aria-components'

import { cn } from '@/lib/utils'

function Textarea({
  className,
  ...props
}: React.ComponentProps<typeof TextareaPrimitive>) {
  return (
    <TextareaPrimitive
      data-slot="textarea"
      className={composeRenderProps(className, (renderedClassName) =>
        cn(
          'flex field-sizing-content min-h-16 w-full resize-none rounded-md border border-input bg-muted/50 px-2 py-2 text-sm transition-colors outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/70 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:not-focus-visible:ring-destructive/20 md:text-xs/relaxed',
          renderedClassName,
        ),
      )}
      {...props}
    />
  )
}

export { Textarea }
