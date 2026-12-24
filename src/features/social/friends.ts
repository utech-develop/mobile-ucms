import { FR, type Friend } from '@/data/social';
import { getApp, setApp } from '@/store/app';
import { myFriendCode } from '@/store/selectors';

/** Trả lời lời mời kết bạn đang chờ */
export function answerRequest(accept: boolean) {
  const fs = getApp().friends;
  setApp({ friends: { ...fs, req: accept ? 'ok' : 'no' } });
}

export function setPrivacy(priv: 'friends' | 'me') {
  setApp({ friends: { ...getApp().friends, priv } });
}

export function toggleLike(id: string) {
  const fs = getApp().friends;
  setApp({ friends: { ...fs, likes: { ...fs.likes, [id]: !fs.likes[id] } } });
}

/** Thêm bạn bằng mã. Trả về lỗi hoặc người vừa được thêm. */
export function addFriendByCode(input: string, myName: string): { error: string } | { friend: Friend } {
  const code = input.trim().toUpperCase().replace(/\s+/g, '');
  const fs = getApp().friends;
  const f = FR.find((x) => x.code === code);
  if (!code) return { error: 'Nhập mã bạn bè, dạng UNOU-XXXX.' };
  if (code === myFriendCode(myName)) return { error: 'Đây là mã của chính bạn. Hãy nhập mã của người bạn muốn kết bạn.' };
  if (!f) return { error: 'Không tìm thấy mã này. Kiểm tra lại từng chữ và số.' };
  if (fs.added.includes(f.id)) return { error: `Bạn và ${f.name} đã là bạn bè.` };
  setApp({ friends: { ...fs, added: [...fs.added, f.id] } });
  return { friend: f };
}
