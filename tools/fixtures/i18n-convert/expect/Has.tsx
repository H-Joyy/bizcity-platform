import { useT } from '@bizcity/web-shell/i18n';

export default function Has() {
  const { t } = useT();
  return <h1 aria-label={t('app:org.branch')}>{t('app:org.branch')} Chi nhánh</h1>;
}
