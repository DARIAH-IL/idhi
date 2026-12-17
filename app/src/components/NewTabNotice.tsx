import { useTranslation } from 'react-i18next'

export function NewTabNotice() {
  const { t } = useTranslation()

  return <span className="sr-only"> ({t('common.opens_in_new_tab')})</span>
}
