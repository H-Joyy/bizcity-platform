import { Button } from './ui';

export function Screen({ rows }: { rows: string[] }) {
  const n = rows.length;
  return (
    <div title="Chi nhánh">
      <Button>Đóng</Button>
      <th>
        Mã hàng
      </th>
      <th>MÃ HÀNG</th>
      <span>Có</span>
      <label>Ghi chú: {n}</label>
      <p>Tồn kho</p>
      <p>{'Ghi chú'}</p>
      <input placeholder="Lọc theo nhóm" />
      {rows.map((r) => <td key={r}>Đóng</td>)}
      {rows.map((t) => <em key={t}>Đóng</em>)}
    </div>
  );
}

function Cot() { return <b>Đóng</b>; }
export const Le = () => <i>Đóng</i>;
export const x = Cot();
