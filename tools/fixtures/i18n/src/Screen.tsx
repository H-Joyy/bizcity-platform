import { useTranslation } from 'react-i18next';
import { I18nProvider, useT } from '@bizcity/web-shell';
export const t2 = { a: 'x' };
export const columns = [{ field: 'total', label: 'Tổng tiền', valueLabels: { a: 'Đã duyệt' } }];
// chú thích tiếng Việt không phải nợ
export function Screen({ n, ok }: { n: number; ok: boolean }) {
  const { t } = useT();
  if (!n) throw new Error('Không có đơn');
  const code = 'ORDER_LATE';
  // i18n: miễn — tên riêng của mẫu in nhà nước
  const form = 'Mẫu số 01-TT';
  return (
    <I18nProvider locale="vi">
      <button title={ok ? 'Lưu' : code} className="btn primary">{t('sales:order.save')}</button>
      <input placeholder="Search" type="text" />
      <p>Danh sách {n.toLocaleString('vi-VN')} {form}</p>
      <p>{t('sales:order.nope')} — {t('core:x')}</p>
    </I18nProvider>
  );
}
export const tone = (state: string) => (state === 'Đang áp dụng' ? 'ok' : 'muted');
