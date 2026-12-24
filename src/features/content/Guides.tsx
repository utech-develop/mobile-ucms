import { useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { POSTS, type Post } from '@/data/tours';
import { Card, ChipGroup, C, Scene, T } from '@/ui';

const CATS: [string, string][] = ['', ...new Set(POSTS.map((p) => p.cat))].map((c) => [c, c || 'Tất cả']);

/** Chip lọc theo chủ đề và danh sách bài viết */
export function Guides() {
  const [cat, setCat] = useState('');
  return (
    <>
      <ChipGroup value={cat} options={CATS} onChange={setCat} />
      {POSTS.filter((p) => !cat || p.cat === cat).map((p, i) => <PostCard key={p.id} p={p} v={i + 1} />)}
    </>
  );
}

function PostCard({ p, v }: { p: Post; v: number }) {
  const router = useRouter();
  return (
    <Card label={p.t} onPress={() => router.push(`/bai/${p.id}`)} style={{ padding: 0, overflow: 'hidden' }}>
      <View style={{ aspectRatio: 16 / 9 }}><Scene d={p.d} v={v} /></View>
      <View style={{ padding: 16, gap: 6 }}>
        <T w={600} size={13} color={C.pri}>{p.cat}</T>
        <T w={700} size={17} lines={2}>{p.t}</T>
        <T size={14} color={C.soft} lines={3}>{p.lead}</T>
        <T size={12.5} color={C.soft}>{`${p.date} · ${p.min} phút đọc`}</T>
      </View>
    </Card>
  );
}
