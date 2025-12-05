import { SafeAreaView } from 'react-native-safe-area-context';
import { View, Text, StyleSheet, Pressable, Image } from 'react-native';
import { usePathname, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

type Item = {
  key: 'home' | 'account';
  label: string;
  icon: 'home-outline' | 'person-outline';
  href: '/Home' | '/Account';
  active: boolean;
};

export default function Menu() {
  const pathname = usePathname();
  const router = useRouter();

  const items: readonly Item[] = [
    { key: 'home', label: 'Em của ngày hôm qua', icon: 'home-outline', href: '/Home', active: pathname === '/Home' },
    { key: 'account', label: 'Tài khoản', icon: 'person-outline', href: '/Account', active: pathname === '/Account' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Image source={require('../../assets/images/avatar_2.jpg')} style={styles.avatar} />
        <View style={styles.headerInfo}>
          <Pressable onPress={() => router.push('/Account')}>
            <Text style={styles.name}>Nguyễn Văn A</Text>
          </Pressable>
          <Pressable onPress={() => router.push('/Account')}>
            <Text style={styles.id}>SV2025001</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        {items.map((item) => (
          <Pressable
            key={item.key}
            style={[styles.item, item.active && styles.itemActive]}
            onPress={() => router.push(item.href as any)}
          >
            <Ionicons name={item.icon} size={20} color={item.active ? '#007AFF' : '#9FA4B2'} />
            <View style={{ width: 12 }} />
            <Text style={[styles.itemText, item.active && styles.itemTextActive]}>{item.label}</Text>
          </Pressable>
        ))}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1f2230', padding: 16 },
  header: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 8 },
  avatar: { width: 56, height: 56, borderRadius: 28, marginRight: 12 },
  headerInfo: { flex: 1 },
  name: { color: '#fff', fontSize: 16, fontWeight: '600' },
  id: { color: '#9FA4B2', fontSize: 12, marginTop: 4 },
  section: { marginTop: 16 },
  item: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, paddingHorizontal: 12, borderRadius: 8, marginBottom: 8 },
  itemActive: { backgroundColor: '#2a2d3a' },
  itemText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  itemTextActive: { color: '#007AFF' },
});
