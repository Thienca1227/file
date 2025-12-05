import { View, Pressable, Text, StyleSheet } from 'react-native';
import type { TransactionType } from '../types/transactions';
// Thanh chọn lọc theo loại: 'Tất cả' / 'Thu' / 'Chi'

type FilterValue = 'all' | TransactionType;

export default function TypeFilter({ value, onChange }: { value: FilterValue; onChange: (v: FilterValue) => void }) {
  return (
    <View style={styles.row}>
      <Pressable
        style={[styles.btn, value === 'all' && styles.activeAll]}
        onPress={() => onChange('all')}
      >
        <Text style={styles.text}>Tất cả</Text>
      </Pressable>
      <Pressable
        style={[styles.btn, value === 'Thu' && styles.activeThu]}
        onPress={() => onChange('Thu')}
      >
        <Text style={styles.text}>Thu</Text>
      </Pressable>
      <Pressable
        style={[styles.btn, value === 'Chi' && styles.activeChi]}
        onPress={() => onChange('Chi')}
      >
        <Text style={styles.text}>Chi</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  btn: { backgroundColor: '#1f2230', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  activeAll: { backgroundColor: '#2a2d3a' },
  activeThu: { backgroundColor: '#203a2a' },
  activeChi: { backgroundColor: '#3a2020' },
  text: { color: '#fff', fontSize: 14, fontWeight: '600' },
});
