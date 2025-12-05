import { useLocalSearchParams, useRouter } from "expo-router";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "../../store/cartSlice";
import type { RootState } from "../../store/store";
import { fetchProductById, type ApiProduct } from "../../lib/api";

export default function DetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useDispatch();
  const count = useSelector((s: RootState) => s.cart.items.reduce((a, i) => a + i.qty, 0));
  const [p, setP] = useState<ApiProduct | null>(null);

  useEffect(() => {
    let mounted = true;
    // Fetch chi tiết theo id từ module chung; đảm bảo cleanup khi unmount
    (async () => {
      if (!id) return;
      try {
        const prod = await fetchProductById(String(id));
        if (mounted) setP(prod);
      } catch {
        if (mounted) setP(null);
      }
    })();
    return () => { mounted = false; };
  }, [id]);

  

  if (!p) {
    return (
      <SafeAreaView style={{ flex: 1 }}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text>Không tìm thấy sản phẩm</Text>
          <Pressable onPress={() => router.back()} style={{ marginTop: 12 }}>
            <Text>Quay lại</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#fff" }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={{ uri: p.images[0] }} style={styles.hero} />

        <View style={styles.section}>
          <Text style={styles.title}>{p.name}</Text>
          <Text style={styles.sub}>{String(p.price)}</Text>
        </View>

        <View style={styles.section}>
          {!!p.category && <Text style={styles.sectionTitle}>Category: {p.category}</Text>}
          {!!p.rating && <Text style={styles.sub}>Rating: {p.rating}</Text>}
          {!!p.description && <Text style={styles.sub}>{p.description}</Text>}
        </View>

        <View style={styles.cartBar}>
          <Text style={styles.cartInfo}>Cart: {count} item(s)</Text>
          <Pressable
            style={styles.addBtn}
            // Chuyển chuỗi giá thành số an toàn trước khi đưa vào Redux cart
            onPress={() => {
              const m = String(p.price).match(/([0-9]+(?:\.[0-9]+)?)/);
              const priceNum = m ? parseFloat(m[1]) : 0;
              dispatch(addItem({ id: p.id, name: p.name, price: priceNum }));
            }}
          >
            <Text style={styles.addText}>Add to cart</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  hero: { height: 220, borderRadius: 16 },
  section: { marginTop: 16 },
  title: { fontSize: 24, fontWeight: "800" },
  sub: { color: "#6b7280", marginTop: 6 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 8 },
  cartBar: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cartInfo: { color: "#6b7280" },
  addBtn: { backgroundColor: "#111827", paddingVertical: 12, paddingHorizontal: 16, borderRadius: 12 },
  addText: { color: "#fff", fontWeight: "700" },
});
