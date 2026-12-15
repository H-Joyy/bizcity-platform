import { useT } from '@bizcity/web-shell/i18n';

export default function Has() {
  const { t } = useT();
  return <h1 aria-label="Chi nhánh">{t('app:org.branch')} Chi nhánh</h1>;
}
