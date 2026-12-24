/** Mã OTP mô phỏng: bản thử không gửi SMS thật */
export const OTP_DEMO = '123456';
/** Thông báo cho phần chưa mở: đăng ký doanh nghiệp, đăng tour */
export const SOON_MSG = 'Phần dành cho doanh nghiệp chưa mở trong ứng dụng này.';

export type SsoKey = 'google' | 'facebook' | 'zalo';
/** Tài khoản mẫu của từng nhà cung cấp đăng nhập mạng xã hội (mô phỏng) */
export const SSO: Record<SsoKey, { name: string; demo: { name: string; email: string; phone: string } }> = {
  google: { name: 'Google', demo: { name: 'Trần Minh Khoa', email: 'minhkhoa.tran@gmail.com', phone: '' } },
  facebook: { name: 'Facebook', demo: { name: 'Khoa Trần', email: 'khoa.tran@facebook.local', phone: '' } },
  zalo: { name: 'Zalo', demo: { name: 'Trần Minh Khoa', email: '', phone: '0912345678' } },
};
