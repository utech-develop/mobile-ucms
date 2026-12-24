import { View } from 'react-native';

import { VnMap, type DotStyle } from '@/ui';
import type { CmpKey } from './compare';

export const CMP_DOTS: Record<CmpKey, DotStyle> = {
  both: { fill: '#177C4D', stroke: '#fff', sw: 1.5 },
  them: { fill: '#E8A33D', stroke: '#fff', sw: 1.5 },
  me: { fill: '#8EC9E6', stroke: '#fff', sw: 1.5 },
  '': { fill: '#E3EDE7', stroke: '#C5DDCF', sw: 1 },
};

/** Bản đồ hai người: chấm màu theo việc ai đã đến tỉnh đó */
export function CompareMap({ states, name, width }: { states: Record<string, CmpKey>; name: string; width: number }) {
  return (
    <View accessible accessibilityRole="image" accessibilityLabel={`So bản đồ của bạn và ${name}`}>
      <VnMap width={width} height={(width * 600) / 460} states={states} dots={CMP_DOTS} islandLabels={false} />
    </View>
  );
}
