import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { CO, CO_KEYS, TOURS, type CompanyKey } from '@/data/tours';
import { showToast } from '@/store/app';
import { Btn, Card, C, CompanyLogo, Note, T, TourRow, Verified } from '@/ui';
import { SOON_MSG } from '@/features/account/shared';
import { Hotline } from './Hotline';

const SAMPLE_NOTE = 'Tour, giá, công ty và bài viết trong ứng dụng là dữ liệu mẫu.';

const countTours = (k: CompanyKey) => TOURS.filter((t) => t.co === k).length;

/** Lưới công ty hai cột, cuối trang là lời mời doanh nghiệp đăng tour */
export function Companies() {
  const router = useRouter();
  return (
    <>
      <T size={15} color={C.soft}>Mọi đơn vị đã được Unou kiểm tra giấy phép kinh doanh lữ hành trước khi đăng tour.</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {CO_KEYS.map((k) => (
          <Card key={k} label={CO[k].name} onPress={() => router.push(`/dn/${k}`)} style={{ width: '48%', gap: 10 }}>
            <CompanyLogo co={k} size={48} />
            <T w={700} size={15} lh={20} lines={2} style={{ minHeight: 40 }}>{CO[k].name}</T>
            <T size={12.5} color={C.soft}>{`${CO[k].city} · ${countTours(k)} tour`}</T>
            <Verified short />
          </Card>
        ))}
      </View>
      <Card style={{ backgroundColor: C.tint, gap: 10 }}>
        <T w={700} size={17}>Bạn là công ty lữ hành?</T>
        <T size={14} color={C.soft}>Đăng tour lên cổng này ngay từ tài khoản doanh nghiệp Unou.</T>
        <Btn title="Tìm hiểu" onPress={() => showToast(SOON_MSG)} />
      </Card>
      <Note>{SAMPLE_NOTE}</Note>
    </>
  );
}

/** Thông tin một công ty và tour của công ty đó */
export function CompanyDetail({ k }: { k: CompanyKey }) {
  const co = CO[k];
  const tours = TOURS.filter((t) => t.co === k);
  return (
    <>
      <View style={{ flexDirection: 'row', gap: 16, alignItems: 'center' }}>
        <CompanyLogo co={k} size={72} />
        <View style={{ flex: 1, gap: 4 }}>
          <T w={700} size={20} lh={26}>{co.name}</T>
          <T size={13} color={C.soft}>{`${co.city} · hoạt động từ ${co.since}`}</T>
          <Verified />
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <T size={15}>Hotline</T>
        <Hotline num={co.hot} />
      </View>
      <T size={15} lh={24} color={C.soft}>{co.about}</T>
      <View style={{ gap: 12 }}>
        <T w={700} size={20}>{`Tour của ${co.name}`}</T>
        {tours.map((t, i) => <TourRow key={t.id} t={t} v={i} />)}
      </View>
    </>
  );
}

