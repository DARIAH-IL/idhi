import { useRef } from 'react'
import { useTranslation } from 'react-i18next'
import { useStore } from '@tanstack/react-form'
import { useBlocker } from '@tanstack/react-router'
import type { AnyFormApi } from '@tanstack/react-form'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { FieldColumns } from '@/components/form-fields/FieldColumns'
import { useAllowEntityDraft } from '@/hooks/useAllowEntityDraft'
import { EntitySuggestionProvider } from '../suggestions-provider'

interface ScaffoldProps {
  form: AnyFormApi
  title: React.ReactNode
  children: React.ReactNode
  isSubmitting?: boolean
  canSaveAsDraft: boolean
  onSubmit: (isDraft: boolean) => void
  onCancel: () => void
}

export function FormScaffold({
  form,
  title,
  children,
  isSubmitting,
  canSaveAsDraft,
  onSubmit,
  onCancel,
}: ScaffoldProps) {
  const { t } = useTranslation()
  const formRef = useRef<HTMLFormElement>(null)
  const allowSaveAsDraft = useAllowEntityDraft()
  const showSaveAsDraft = canSaveAsDraft && allowSaveAsDraft

  const focusFirstInvalid = () => {
    window.setTimeout(() => {
      formRef.current
        ?.querySelector<HTMLElement>(
          '[aria-invalid="true"], [data-focus-invalid]',
        )
        ?.focus()
    }, 50)
  }

  const isDirty = useStore(
    form.store,
    (state) => state.isDirty && !state.isSubmitSuccessful,
  )

  const { status, proceed, reset } = useBlocker({
    shouldBlockFn: () => isDirty,
    enableBeforeUnload: () => isDirty,
    withResolver: true,
  })

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit(false)
        focusFirstInvalid()
      }}
      className="flex flex-col gap-4"
    >
      <div className="sticky top-0 z-10 -mx-6 bg-background short:static before:absolute before:inset-x-0 before:bottom-full before:h-6 before:bg-background before:content-['']">
        <div className="flex items-center justify-between gap-4 px-6 py-2">
          {title}
          <div className="flex shrink-0 gap-2">
            <Button type="submit" isDisabled={isSubmitting}>
              {isSubmitting
                ? t('common.loading')
                : canSaveAsDraft
                  ? t('entity.form.publish')
                  : t('common.save')}
            </Button>
            {showSaveAsDraft && (
              <Button
                type="button"
                variant="outline"
                isDisabled={isSubmitting}
                onPress={() => {
                  onSubmit(true)
                  focusFirstInvalid()
                }}
              >
                {t('entity.form.save_draft')}
              </Button>
            )}
            <Button variant="outline" onPress={onCancel}>
              {t('common.cancel')}
            </Button>
          </div>
        </div>
        <div className="px-6 pt-4">
          <Separator />
        </div>
      </div>
      <FieldColumns gap={4}>
        <EntitySuggestionProvider form={form}>
          {children}
        </EntitySuggestionProvider>
      </FieldColumns>
      <Dialog
        isOpen={status === 'blocked'}
        onOpenChange={(open) => {
          if (!open) {
            reset?.()
          }
        }}
      >
        <DialogHeader>
          <DialogTitle>{t('entity.form.unsaved_changes_title')}</DialogTitle>
          <DialogDescription>
            {t('entity.form.unsaved_changes')}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onPress={() => reset?.()}>
            {t('common.go_back')}
          </Button>
          <Button variant="destructive" onPress={() => proceed?.()}>
            {t('entity.form.leave_page')}
          </Button>
        </DialogFooter>
      </Dialog>
    </form>
  )
}
