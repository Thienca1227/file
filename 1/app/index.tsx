import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View } from "react-native";
import { fetchProducts, type ApiProduct } from "../lib/api";


export default function Index() {
  const router = useRouter();
  const [apiProducts, setApiProducts] = useState<ApiProduct[]>([]);

  useEffect(() => {
    let mounted = true;
    // Lấy danh sách từ API chung; chỉ hiển thị 2 item Popular
    (async () => {
      try {
        const list = await fetchProducts();
        if (mounted) setApiProducts(list);
      } catch {}
    })();
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Renovate your interior</Text>
          <Pressable style={styles.cta} onPress={() => router.push("/(tabs)")}>
            <Text style={styles.ctaText}>Go to catalog</Text>
          </Pressable>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular products</Text>
          <Text style={styles.sectionAction}>View all</Text>
        </View>

        <View style={styles.duoRow}>
          {apiProducts.slice(0, 2).map((it) => (
            <PopularCard key={it.id} item={it} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#ffffff" },
  container: { padding: 16 },
  hero: {
    backgroundColor: "#171717",
    borderRadius: 20,
    padding: 20,
    height: 200,
    justifyContent: "space-between",
  },
  heroTitle: { color: "#ffffff", fontSize: 28, fontWeight: "800" },
  cta: {
    alignSelf: "flex-start",
    backgroundColor: "#ffffff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
  },
  ctaText: { color: "#171717", fontWeight: "700" },
  sectionHeader: {
    marginTop: 24,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 18, fontWeight: "700" },
  sectionAction: { color: "#6b7280", fontWeight: "600" },
  listContent: { paddingVertical: 12 },
  duoRow: { flexDirection: "row", justifyContent: "space-between", paddingVertical: 12 },
  card: { width: "48%", backgroundColor: "#f4f4f5", borderRadius: 16, padding: 12 },
  cardImage: { height: 110, borderRadius: 12 },
  dotRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  dot: { width: 8, height: 8, borderRadius: 8, marginRight: 6, backgroundColor: "#d1d5db" },
  dotActive: { backgroundColor: "#111827" },
  cardTitle: { marginTop: 8, fontWeight: "700" },
  cardPrice: { color: "#6b7280", marginTop: 4 },
});

function PopularCard({ item }: { item: ApiProduct }) {
  const [idx, setIdx] = useState(0);
  const [width, setWidth] = useState(0);
  // Cho phép vuốt trái/phải để đổi ảnh sản phẩm
  const imgs = item.images && item.images.length
    ? item.images
    : [
        "https://images.unsplash.com/photo-1503602642458-232111445657?q=80&w=800&auto=format&fit=crop",
      ];

  return (
    <View style={styles.card} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onScroll={(ev) => {
          const x = ev.nativeEvent.contentOffset.x;
          if (width > 0) setIdx(Math.round(x / width));
        }}
      >
        {imgs.map((uri, i) => (
          <Image key={i} source={{ uri }} style={[styles.cardImage, { width: width || 170 }]} resizeMode="cover" />
        ))}
      </ScrollView>
      <View style={styles.dotRow}>
        {imgs.map((_, i) => (
          <View key={i} style={[styles.dot, i === idx && styles.dotActive]} />
        ))}
      </View>
      <Text style={styles.cardTitle}>{item.name}</Text>
      <Text style={styles.cardPrice}>{item.price}</Text>
    </View>
  );
}
