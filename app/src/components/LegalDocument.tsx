import { Fragment } from 'react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'
import { UiLanguage } from '@/api/models'
import { LEGAL_LAST_UPDATED } from '@/lib/legal'
import type { LegalSection } from '@/lib/legal'
import { useUIStore } from '@/stores/ui'

const INLINE_LINK_PATTERN =
  /(\[[^\]]+\]\(\/privacy-policy[^)]*\)|[\w.-]+@[\w.-]*\w)/
const PRIVACY_POLICY_LINK_PATTERN = /^\[(.+)\]\(\/privacy-policy#?(.*)\)$/

function renderWithLinks(text: string) {
  return text.split(INLINE_LINK_PATTERN).map((part, index) => {
    if (index % 2 === 0) {
      return <Fragment key={index}>{part}</Fragment>
    }

    const policyLink = PRIVACY_POLICY_LINK_PATTERN.exec(part)
    if (policyLink) {
      return (
        <Link
          key={index}
          className="app-link"
          to="/privacy-policy"
          hash={policyLink[2] || undefined}
        >
          {policyLink[1]}
        </Link>
      )
    }

    return (
      <a key={index} className="app-link" href={`mailto:${part}`}>
        {part}
      </a>
    )
  })
}

export function LegalDocument({
  title,
  sections,
}: {
  title: string
  sections: LegalSection[]
}) {
  const { t } = useTranslation()
  const language = useUIStore((state) => state.language)

  return (
    <div className="mx-auto max-w-3xl pb-8">
      <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
      {language !== UiLanguage.en && (
        <p className="mt-3 text-sm text-muted-foreground">
          {t('legal.english_only')}
        </p>
      )}
      <div lang="en" dir="ltr" className="mt-6 space-y-8 text-start">
        <p className="text-sm text-muted-foreground">
          Last updated: {LEGAL_LAST_UPDATED}
        </p>
        {sections.map((section, sectionIndex) => {
          const headingId = section.id ?? `legal-section-${sectionIndex}`
          return (
            <section
              key={sectionIndex}
              aria-labelledby={section.heading ? headingId : undefined}
            >
              {section.heading && (
                <h2 id={headingId} className="text-xl font-semibold">
                  {section.heading}
                </h2>
              )}
              {section.blocks.map((block, blockIndex) =>
                typeof block === 'string' ? (
                  <p
                    key={blockIndex}
                    className="mt-3 leading-7 text-muted-foreground"
                  >
                    {renderWithLinks(block)}
                  </p>
                ) : (
                  <ul
                    key={blockIndex}
                    className="mt-3 list-disc space-y-2 ps-6 leading-7 text-muted-foreground"
                  >
                    {block.map((item) => (
                      <li key={item}>{renderWithLinks(item)}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          )
        })}
      </div>
    </div>
  )
}
