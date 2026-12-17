import { useEffect, useRef, useState } from 'react'
import {
  createFileRoute,
  Outlet,
  Link,
  useNavigate,
} from '@tanstack/react-router'
import { TooltipTrigger } from 'react-aria-components'
import {
  InformationCircleIcon,
  ChatBotIcon,
  Search01Icon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useTranslation } from 'react-i18next'
import { useAuthLinkStore } from '@/stores/auth-link'
import type { AuthLinkFlow } from '@/stores/auth-link'
import { useAuthStore } from '@/stores/auth'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Tooltip } from '@/components/ui/tooltip'
import { JumpToTop } from '@/components/JumpToTop'
import { UiLanguagePicker } from '#/components/UiLanguagePicker.tsx'
import { LoginDialog } from '@/components/auth/LoginDialog'
import { UserMenu } from '@/components/auth/UserMenu'

export const Route = createFileRoute('/_app')({
  component: AppLayout,
})

function AppLayout() {
  const { t } = useTranslation()
  const [loginOpen, setLoginOpen] = useState(false)
  const [authLinkParams, setAuthLinkParams] = useState<{
    challengeId: string
    otp: string
    flow: AuthLinkFlow
  } | null>(null)
  const user = useAuthStore((s) => s.user)
  const navigate = useNavigate()
  const authLinkConsumedRef = useRef(false)
  const mainRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (authLinkConsumedRef.current) {
      return
    }
    authLinkConsumedRef.current = true
    const { challengeId, otp, flow, clear } = useAuthLinkStore.getState()
    if (challengeId && otp && flow) {
      clear()
      setAuthLinkParams({ challengeId, otp, flow })
      setLoginOpen(true)
    }
  }, [])

  return (
    <div className="flex h-screen flex-col short:overflow-y-auto">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:start-2 focus:top-2 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-sm focus:ring-2 focus:ring-foreground"
      >
        {t('common.skip_to_content')}
      </a>
      <header className="flex min-h-14 shrink-0 flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b px-6 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <Link to="/" className="flex min-w-0 items-center gap-3">
            <img src="/logo.png" alt="" className="h-7 w-auto" />
            <span className="text-sm leading-tight font-semibold sm:text-base">
              {t('common.site_name')}
            </span>
          </Link>
          <TooltipTrigger delay={0}>
            <Button
              variant="outline"
              size="icon-xl"
              className="shrink-0 rounded-full"
              aria-label={t('board.title')}
              onPress={() => void navigate({ to: '/entities' })}
            >
              <HugeiconsIcon icon={Search01Icon} strokeWidth={1.8} />
            </Button>
            <Tooltip>{t('board.title')}</Tooltip>
          </TooltipTrigger>
        </div>
        <nav
          aria-label={t('common.primary_navigation')}
          className="flex items-center gap-2"
        >
          <UiLanguagePicker />
          <TooltipTrigger delay={0}>
            <Button
              variant="outline"
              size="icon-xl"
              className="rounded-full"
              aria-label={t('about.title')}
              onPress={() => void navigate({ to: '/about' })}
            >
              <HugeiconsIcon icon={InformationCircleIcon} strokeWidth={1.8} />
            </Button>
            <Tooltip>{t('about.title')}</Tooltip>
          </TooltipTrigger>
          <TooltipTrigger delay={0}>
            <Button
              variant="outline"
              size="icon-xl"
              className="rounded-full"
              aria-label={t('about.ai.title')}
              onPress={() => void navigate({ to: '/about/ai' })}
            >
              <HugeiconsIcon icon={ChatBotIcon} strokeWidth={1.8} />
            </Button>
            <Tooltip>{t('about.ai.title')}</Tooltip>
          </TooltipTrigger>
          {user ? (
            <UserMenu />
          ) : (
            <TooltipTrigger delay={0}>
              <Button
                variant="outline"
                size="icon-xl"
                className="rounded-full"
                aria-label={t('common.login')}
                onPress={() => setLoginOpen(true)}
              >
                <HugeiconsIcon icon={UserIcon} strokeWidth={1.8} />
              </Button>
              <Tooltip>{t('common.login')}</Tooltip>
            </TooltipTrigger>
          )}
        </nav>
      </header>
      <Separator />
      <div className="relative flex min-h-0 flex-1 flex-col short:flex-[1_0_auto]">
        <main
          id="main-content"
          tabIndex={-1}
          ref={mainRef}
          className="flex-1 overflow-y-auto p-6 outline-none short:overflow-visible"
        >
          <Outlet />
        </main>
        <JumpToTop scrollRef={mainRef} />
      </div>
      <footer className="border-t px-4 py-4 text-center text-xs text-muted-foreground">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <p>{t('common.copyright', { year: new Date().getFullYear() })}</p>

          <span aria-hidden="true">·</span>

          <nav aria-label={t('common.legal_navigation')}>
            <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
              <li>
                <Link className="app-link" to="/privacy-policy">
                  {t('common.privacy_policy')}
                </Link>
              </li>
              <li>
                <Link className="app-link" to="/terms-of-use">
                  {t('common.terms_of_use')}
                </Link>
              </li>
              <li>
                <Link className="app-link" to="/accessibility">
                  {t('common.accessibility_declaration')}
                </Link>
              </li>
            </ul>
          </nav>
        </div>
        <p className="mt-1">{t('common.work_in_progress')}</p>
      </footer>
      <LoginDialog
        isOpen={loginOpen}
        onOpenChange={(open) => {
          setLoginOpen(open)
          if (!open) {
            setAuthLinkParams(null)
          }
        }}
        authLinkParams={authLinkParams}
      />
    </div>
  )
}
