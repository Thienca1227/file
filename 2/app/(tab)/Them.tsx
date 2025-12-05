import { useState } from 'react';
import { View, Text, StyleSheet, TextInput, Pressable, ActivityIndicator, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import type { TransactionType } from '../../types/transactions';
import { useDispatch } from 'react-redux';
import { addTransaction } from '../../store/transactionsSlice';
import type { AppDispatch } from '../../store/store';


export default function Them() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('100');
  const [createdAt, setCreatedAt] = useState(new Date().toISOString());
  const [type, setType] = useState<TransactionType>('Chi');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Submit qua Redux (POST), sau đó quay về Home
  async function handleSubmit() {
    try {
      setLoading(true);
      setError(null);
      const amt = Number(amount);
      if (!title.trim() || Number.isNaN(amt)) {
        setError('Vui lòng nhập tiêu đề và số tiền hợp lệ');
        setLoading(false);
        return;
      }
      const payload = {
        title: title.trim(),
        amount: amt,
        createdAt,
        type,
        deletedAt: null,
      };
      await dispatch(addTransaction(payload)).unwrap();
      Alert.alert('Thành công', 'Đã thêm giao dịch');
      router.back();
    } catch (e) {
      setError('Không thể thêm dữ liệu');
    } finally {
      setLoading(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Thêm giao dịch</Text>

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

        <Pressable style={styles.submit} onPress={handleSubmit} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitText}>Thêm</Text>}
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#25292e', padding: 24 },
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
