import { Text, View, StyleSheet, Pressable, FlatList, ActivityIndicator, TextInput, RefreshControl, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { useEffect, useState, useMemo, useRef, useCallback } from 'react';
import { Ionicons } from '@expo/vector-icons';
import type { TransactionType, TransactionItemProps } from '../../types/transactions';
import { useFocusEffect } from '@react-navigation/native';
import TypeFilter from '../../components/TypeFilter';
import { useSelector, useDispatch } from 'react-redux';
import { fetchTransactions, deleteTransaction } from '../../store/transactionsSlice';
import type { RootState, AppDispatch } from '../../store/store';


function formatCurrency(n: number) {
  return n.toLocaleString('vi-VN', { style: 'currency', currency: 'VND' });
}

function formatDate(d: Date) {
  return new Intl.DateTimeFormat('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(d);
}

function TransactionItem({ title, amount, createdAt, type, onDelete, onPress }: TransactionItemProps & { onDelete?: () => void; onPress?: () => void }) {
  const isThu = type === 'Thu';
  return (
    <View style={[styles.txItem, isThu ? styles.txThu : styles.txChi]}>
      {/* Nhấn vùng trái để mở màn Edit */}
      <Pressable style={styles.txLeft} onPress={onPress}>
        <View style={[styles.txBadge, isThu ? styles.badgeThu : styles.badgeChi]}>
          <Text style={styles.badgeText}>{type}</Text>
        </View>
        <View style={styles.txTextBlock}>
          <Text style={styles.txTitle}>{title}</Text>
          <Text style={styles.txDate}>{formatDate(createdAt)}</Text>
        </View>
      </Pressable>
      <View style={styles.txRight}>
        <Text style={[styles.txAmount, isThu ? styles.amountThu : styles.amountChi]}>{formatCurrency(amount)}</Text>
        {/* Thùng rác bên phải để xóa nhanh */}
        <Pressable onPress={onDelete} hitSlop={8}>
          <Ionicons name="trash-outline" size={18} color="#FF3B30" />
        </Pressable>
      </View>
    </View>
  );
}

export default function TrangChu() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const transactions = useSelector((s: RootState) => s.transactions.items);
  const loading = useSelector((s: RootState) => s.transactions.loading);
  const error = useSelector((s: RootState) => s.transactions.error);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const debounceRef = useRef<number | null>(null); // Debounce để search mượt
  const [typeFilter, setTypeFilter] = useState<'all' | TransactionType>('all');
  const [refreshing, setRefreshing] = useState(false);

  // Tải danh sách qua Redux thunk
  const doFetch = useCallback(() => {
    dispatch(fetchTransactions());
  }, [dispatch]);

  // Debounce cho ô tìm kiếm
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 300) as unknown as number;
    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
        debounceRef.current = null;
      }
    };
  }, [search]);

  // Tải lần đầu khi mount
  useEffect(() => {
    doFetch();
  }, [doFetch]);

  // Refetch khi màn Home được focus (quay về từ màn Them/Edit)
  useFocusEffect(
    useCallback(() => {
      doFetch();
    }, [doFetch])
  );

  // Pull-to-refresh
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await dispatch(fetchTransactions()).unwrap().catch(() => {});
    setRefreshing(false);
  }, [dispatch]);

  const filteredTransactions = useMemo(() => {
    const q = debouncedSearch.toLowerCase();
    const qNum = Number(q);
    const isNum = !Number.isNaN(qNum);
    return transactions.filter((t) => {
      const byType = typeFilter === 'all' ? true : t.type === typeFilter;
      if (!q) return byType;
      const titleMatch = t.title.toLowerCase().includes(q);
      const amountMatch = isNum ? t.amount.toString().includes(q) : false;
      return byType && (titleMatch || amountMatch);
    });
  }, [transactions, debouncedSearch, typeFilter]);

  function handleAdd() {
    router.push('/Them');
  }

  function handleOpenEdit(id: string) {
    router.push({ pathname: '/Edit', params: { id } });
  }

  function handleDelete(id: string) {
    dispatch(deleteTransaction(id))
      .unwrap()
      .then(() => Alert.alert('Thành công', 'Đã xóa giao dịch'))
      .catch(() => Alert.alert('Lỗi', 'Không thể xóa giao dịch'));
  }

  
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <View style={{ height: 8 }} />
        <View style={styles.searchRow}>
          <Ionicons name="search-outline" size={18} color="#9FA4B2" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Tìm theo tên hoặc số tiền"
            placeholderTextColor="#9FA4B2"
            style={styles.searchInput}
          />
          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')} hitSlop={8}>
              <Ionicons name="close-circle" size={18} color="#9FA4B2" />
            </Pressable>
          )}
        </View>
        <View style={{ height: 12 }} />
        <View style={[styles.filterRow]}>
          <TypeFilter value={typeFilter} onChange={setTypeFilter} />
        </View>
        <View style={{ height: 12 }} />
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : error ? (
          <Text style={{ color: '#FF3B30' }}>{error}</Text>
        ) : (
          <FlatList
            style={{ width: '100%' }}
            data={filteredTransactions}
            keyExtractor={(item) => item.id}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            renderItem={({ item }) => (
              <TransactionItem
                title={item.title}
                amount={item.amount}
                createdAt={new Date(item.createdAt)}
                type={item.type}
                onDelete={() => handleDelete(item.id)}
                onPress={() => handleOpenEdit(item.id)}
              />
            )}
            contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 96 }}
            refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#fff" />}
          />
        )}
      </View>
      <Pressable style={styles.refreshFab} onPress={onRefresh}>
        <Text style={styles.fabText}>Refresh</Text>
      </Pressable>
      <Pressable style={styles.fab} onPress={handleAdd}>
        <Text style={styles.fabText}>Add</Text>
      </Pressable>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
  },
  content: {
    flex: 1,
    paddingTop: 8,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1f2230',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    marginHorizontal: 16,
  },
  searchInput: {
    flex: 1,
    color: '#fff',
    marginLeft: 8,
  },
  filterRow: {
    marginHorizontal: 16,
  },
  txItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2f3340',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 14,
    width: '100%',
  },
  txThu: {
    borderLeftWidth: 3,
    borderLeftColor: '#34C759',
  },
  txChi: {
    borderLeftWidth: 3,
    borderLeftColor: '#FF3B30',
  },
  txLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },
  txRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  txBadge: {
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 6,
  },
  badgeThu: {
    backgroundColor: '#203a2a',
  },
  badgeChi: {
    backgroundColor: '#3a2020',
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  txTextBlock: {
    flex: 1,
  },
  txTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  txDate: {
    color: '#9FA4B2',
    fontSize: 12,
    marginTop: 2,
  },
  txAmount: {
    fontSize: 16,
    fontWeight: '700',
  },
  amountThu: {
    color: '#34C759',
  },
  amountChi: {
    color: '#FF3B30',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  refreshFab: {
    position: 'absolute',
    left: 16,
    bottom: 16,
    backgroundColor: '#2f3340',
    paddingVertical: 12,
    paddingHorizontal: 18,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  fabText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
