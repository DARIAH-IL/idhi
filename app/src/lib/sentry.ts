import * as Sentry from '@sentry/react'
import { redactPersonalData } from '#/lib/redactPersonalData.ts'

let currentUserId: string | null = null

async function sha256(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    'SHA-256',
    new TextEncoder().encode(value),
  )
  return Array.from(new Uint8Array(digest), (byte) =>
    byte.toString(16).padStart(2, '0'),
  ).join('')
}

export async function setSentryUser(userId: string | null): Promise<void> {
  currentUserId = userId
  Sentry.setUser(null)

  if (userId === null) {
    return
  }

  const id = await sha256(userId.trim().toLowerCase())
  if (currentUserId === userId) {
    Sentry.setUser({ id })
  }
}

export function initSentry(): void {
  Sentry.init({
    dsn: import.meta.env.VITE_SENTRY_DSN,
    enabled: import.meta.env.VITE_SENTRY_DISABLED !== 'true',
    dataCollection: { urlQueryParams: false },
    integrations: [Sentry.browserTracingIntegration()],
    tracesSampleRate: 1.0,
    tracePropagationTargets: [
      import.meta.env['VITE_SERVER_URL'] ?? 'http://localhost:8787',
    ],
    beforeSend: redactPersonalData,
    beforeSendTransaction: redactPersonalData,
    beforeSendSpan: redactPersonalData,
  })
}
