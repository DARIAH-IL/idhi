import { Link } from '@tanstack/react-router'
import { HugeiconsIcon } from '@hugeicons/react'
import { Search01Icon } from '@hugeicons/core-free-icons'
import { useTranslation } from 'react-i18next'
import { buttonVariants } from '#/components/ui/button.tsx'

export function RouteNotFound() {
  const { t } = useTranslation()

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center outline-none"
    >
      <HugeiconsIcon
        icon={Search01Icon}
        strokeWidth={2}
        className="size-8 text-muted-foreground"
        aria-hidden="true"
      />
      <div>
        <h1 className="text-lg font-semibold">{t('common.page_not_found')}</h1>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {t('common.page_not_found_description')}
        </p>
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Link to="/" className={buttonVariants()}>
          {t('common.home')}
        </Link>
        <Link to="/entities" className={buttonVariants({ variant: 'outline' })}>
          {t('board.title')}
        </Link>
      </div>
    </main>
  )
}
