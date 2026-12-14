// `t` ở đây là hàm cục bộ đọc ô tệp nhập, không phải hàm dịch
export const read = (row: Record<string, string>) => {
  const t = (k: string) => row[k];
  return [t('code'), new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format()];
};
