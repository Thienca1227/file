import { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import type { TransactionType, ApiTransaction } from '../../types/transactions';
import { useDispatch, useSelector } from 'react-redux';
import { updateTransaction, fetchTransactions } from '../../store/transactionsSlice';
import type { AppDispatch, RootState } from '../../store/store';


export default function Edit() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector((s: RootState) => s.transactions.items);
  const { id } = useLocalSearchParams<{ id: string }>();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [createdAt, setCreatedAt] = useState('');
  const [type, setType] = useState<TransactionType>('Chi');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Prefill từ store; nếu chưa có thì fetch rồi fill
  useEffect(() => {
    setLoading(true);
    const found = items.find((t) => t.id === id);
    if (found) {
      setTitle(found.title ?? '');
      setAmount(String(found.amount ?? ''));
      setCreatedAt(found.createdAt ?? new Date().toISOString());
      setType((found.type as TransactionType) ?? 'Chi');
      setLoading(false);
    } else {
      dispatch(fetchTransactions())
        .unwrap()
        .then((list) => {
          const after = list.find((t) => t.id === id);
          if (after) {
            setTitle(after.title ?? '');
            setAmount(String(after.amount ?? ''));
            setCreatedAt(after.createdAt ?? new Date().toISOString());
            setType((after.type as TransactionType) ?? 'Chi');
          } else {
            setError('Không tìm thấy dữ liệu');
          }
        })
        .catch(() => setError('Không thể tải dữ liệu'))
        .finally(() => setLoading(false));
    }
  }, [id, items, dispatch]);

  // Save qua Redux (PUT), thành công thì quay về
  async function handleSave() {
    try {
      setSaving(true);
      setError(null);
      const amt = Number(amount);
      if (!title.trim() || Number.isNaN(amt)) {
        setError('Vui lòng nhập tiêu đề và số tiền hợp lệ');
        setSaving(false);
        return;
      }
      const payload = {
        title: title.trim(),
        amount: amt,
        createdAt,
        type,
        deletedAt: null,
      };
      await dispatch(updateTransaction({ id: String(id), data: payload })).unwrap();
      Alert.alert('Thành công', 'Đã cập nhật giao dịch');
      router.back();
    } catch (e) {
      setError('Không thể cập nhật dữ liệu');
    } finally {
      setSaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <View style={styles.centerRow}><ActivityIndicator color="#fff" /></View>
      ) : (
        <View style={styles.card}>
          <Text style={styles.heading}>Cập nhật giao dịch</Text>

          <Text style={styles.label}>Tên khoản</Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="Ví dụ: Ăn sáng"
            placeholderTextColor="#9FA4B2"
            style={styles.input}
          />

          <Text style={styles.label}>Số tiền (VND)</Text>
          <TextInput
            value={amount}
            onChangeText={setAmount}
            keyboardType="numeric"
            placeholder="Ví dụ: 25000"
            placeholderTextColor="#9FA4B2"
            style={styles.input}
          />

          <Text style={styles.label}>Ngày tạo (ISO)</Text>
          <TextInput
            value={createdAt}
            onChangeText={setCreatedAt}
            placeholder="YYYY-MM-DDTHH:mm:ss.sssZ"
            placeholderTextColor="#9FA4B2"
            style={styles.input}
          />

          <Text style={styles.label}>Loại</Text>
          <View style={styles.typeRow}>
            <Pressable
              style={[styles.typeBtn, type === 'Thu' && styles.typeActiveThu]}
              onPress={() => setType('Thu')}
            >
              <Text style={styles.typeText}>Thu</Text>
            </Pressable>
            <Pressable
              style={[styles.typeBtn, type === 'Chi' && styles.typeActiveChi]}
              onPress={() => setType('Chi')}
            >
              <Text style={styles.typeText}>Chi</Text>
            </Pressable>
          </View>

          {error && <Text style={styles.error}>{error}</Text>}

          <Pressable style={styles.submit} onPress={handleSave} disabled={saving}>
            {saving ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Save</Text>}
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#25292e', padding: 24 },
  centerRow: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  card: { backgroundColor: '#2f3340', borderRadius: 12, padding: 16 },
  heading: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 12 },
  label: { color: '#9FA4B2', fontSize: 12, marginTop: 12 },
  input: {
    color: '#fff',
    backgroundColor: '#1f2230',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginTop: 6,
  },
  typeRow: { flexDirection: 'row', gap: 12, marginTop: 8 },
  typeBtn: { backgroundColor: '#1f2230', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 8 },
  typeActiveThu: { backgroundColor: '#203a2a' },
  typeActiveChi: { backgroundColor: '#3a2020' },
  typeText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  submit: { marginTop: 16, backgroundColor: '#007AFF', paddingVertical: 12, borderRadius: 8, alignItems: 'center' },
  submitText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  error: { color: '#FF3B30', marginTop: 10 },
});
