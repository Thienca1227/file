import { useEffect, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';
import type { RootState, AppDispatch } from '../../store/store';
import { fetchTransactions } from '../../store/transactionsSlice';

type MonthStat = { monthKey: string; label: string; thu: number; chi: number };

export default function Statistics() {
  const dispatch = useDispatch<AppDispatch>();
  const data = useSelector((s: RootState) => s.transactions.items);
  const loading = useSelector((s: RootState) => s.transactions.loading);
  const error = useSelector((s: RootState) => s.transactions.error);

  // Đảm bảo dữ liệu có sẵn trong store để vẽ biểu đồ
  useEffect(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  // Gom nhóm theo tháng và tính tổng Thu/Chi
  const monthly = useMemo<MonthStat[]>(() => {
    const map = new Map<string, MonthStat>();
    for (const t of data) {
      const d = new Date(t.createdAt);
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = `${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
      const stat = map.get(key) ?? { monthKey: key, label, thu: 0, chi: 0 };
      if (t.type === 'Thu') stat.thu += t.amount || 0;
      else stat.chi += t.amount || 0;
      map.set(key, stat);
    }
    return Array.from(map.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey));
  }, [data]);

  // Tính giá trị lớn nhất để scale chiều cao cột
  const maxValue = useMemo(() => {
    let m = 0;
    for (const s of monthly) {
      m = Math.max(m, s.thu, s.chi);
    }
    return m || 1;
  }, [monthly]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Thống kê Thu/Chi theo tháng</Text>
      </View>
      {loading ? (
        <View style={styles.centerRow}><ActivityIndicator color="#fff" /></View>
      ) : error ? (
        <View style={styles.centerRow}><Text style={styles.error}>{error}</Text></View>
      ) : (
        <View style={styles.chartCard}>
          <View style={styles.legendRow}>
            <View style={[styles.legendDot, { backgroundColor: '#34C759' }]} />
            <Text style={styles.legendText}>Thu</Text>
            <View style={{ width: 16 }} />
            <View style={[styles.legendDot, { backgroundColor: '#FF3B30' }]} />
            <Text style={styles.legendText}>Chi</Text>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chartScroll}>
            <View style={styles.chartArea}>
              {monthly.map((m) => {
                const thuH = Math.round((m.thu / maxValue) * 180);
                const chiH = Math.round((m.chi / maxValue) * 180);
                return (
                  <View key={m.monthKey} style={styles.monthBlock}>
                    <View style={styles.barsRow}>
                      <View style={[styles.bar, { height: thuH, backgroundColor: '#34C759' }]} />
                      <View style={[styles.bar, { height: chiH, backgroundColor: '#FF3B30' }]} />
                    </View>
                    <Text style={styles.monthLabel}>{m.label}</Text>
                  </View>
                );
              })}
            </View>
          </ScrollView>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#25292e', padding: 16 },
  headerRow: { paddingHorizontal: 8, paddingBottom: 8 },
  title: { color: '#fff', fontSize: 18, fontWeight: '700' },
  centerRow: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  error: { color: '#FF3B30' },
  chartCard: { backgroundColor: '#2f3340', borderRadius: 12, padding: 12 },
  legendRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 6, paddingBottom: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { color: '#fff', fontSize: 12, marginLeft: 6 },
  chartScroll: { paddingHorizontal: 8 },
  chartArea: { flexDirection: 'row', alignItems: 'flex-end', minHeight: 220 },
  monthBlock: { width: 56, alignItems: 'center', marginHorizontal: 6 },
  barsRow: { flexDirection: 'row', alignItems: 'flex-end', gap: 6 },
  bar: { width: 18, borderRadius: 4 },
  monthLabel: { color: '#9FA4B2', fontSize: 12, marginTop: 6 },
});
