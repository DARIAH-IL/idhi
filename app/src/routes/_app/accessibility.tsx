import { createFileRoute } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { LegalDocument } from '@/components/LegalDocument'
import { accessibilityDeclarationSections } from '@/lib/legal'

export const Route = createFileRoute('/_app/accessibility')({
  component: AccessibilityDeclarationPage,
})

function AccessibilityDeclarationPage() {
  const { t } = useTranslation()

  return (
    <LegalDocument
      title={t('legal.accessibility.title')}
      sections={accessibilityDeclarationSections}
    />
  )
}
