import { View, Text, StyleSheet, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function TaiKhoan() {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require('../../assets/images/avatar_2.jpg')}
          style={styles.avatar}
        />
        <View style={styles.info}>
          <Text style={styles.label}>Họ và tên</Text>
          <Text style={styles.value}>Nguyễn Văn A</Text>

          <Text style={styles.label}>Mã số sinh viên</Text>
          <Text style={styles.value}>SV2025001</Text>

          <Text style={styles.label}>Lớp</Text>
          <Text style={styles.value}>KTPM-2025</Text>

          <Text style={styles.label}>Học phần</Text>
          <Text style={styles.value}>Lập trình di động</Text>

          <Text style={styles.label}>Số thứ tự</Text>
          <Text style={styles.value}>12</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#25292e',
    padding: 24,
  },
  card: {
    backgroundColor: '#2f3340',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },
  info: {
    flex: 1,
  },
  label: {
    color: '#9FA4B2',
    fontSize: 12,
    marginTop: 8,
  },
  value: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
