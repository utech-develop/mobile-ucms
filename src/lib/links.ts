import * as Linking from 'expo-linking';

/** Link mở thẳng vào app, ví dụ inviteLink('/ban-do?invite=1'). Khi có tên miền thật thì đổi sang https ở đây. */
export const inviteLink = (path: string) => Linking.createURL(path);
