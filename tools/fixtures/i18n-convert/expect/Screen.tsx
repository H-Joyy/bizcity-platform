import { Button } from './ui';
import { useT } from '@bizcity/web-shell/i18n';

export function Screen({ rows }: { rows: string[] }) {
  const { t } = useT();
  const n = rows.length;
  return (
    <div title={t('app:org.branch')}>
      <Button>{t('ui.close')}</Button>
      <th>
        {t('app:item.code')}
      </th>
      <th>MÃ HÀNG</th>
      <span>Có</span>
      <label>Ghi chú: {n}</label>
      <p>{t('app:stock.onhand')}</p>
      <p>{t('app:field.notes')}</p>
      <input placeholder="Lọc theo nhóm" />
      {rows.map((r) => <td key={r}>{t('ui.close')}</td>)}
      {rows.map((t) => <em key={t}>Đóng</em>)}
    </div>
  );
}

function Cot() { return <b>Đóng</b>; }
export const Le = () => <i>Đóng</i>;
export const x = Cot();
