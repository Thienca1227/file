import { useEffect, useMemo, useState } from "react";
import { FlatList, Image, Pressable, SafeAreaView, ScrollView, StyleSheet, Text, View, TextInput } from "react-native";
import { useRouter } from "expo-router";
import { fetchProducts, type ApiProduct } from "../../lib/api";

// use mockapi exclusively
// Lưu ý: Màn hình Shop hiển thị lưới 2 cột, có tìm kiếm và chip danh mục.
// Quy tắc: "ALL" hiển thị toàn bộ; các danh mục khác chỉ hiển thị 2 item đầu.
const categories = ["All", "Sofas", "Chairs", "Tables", "Kitchen"] as const;

export default function ShowScreen() {
  const router = useRouter();
  const [apiProducts, setApiProducts] = useState<ApiProduct[]>([]);
  // Trạng thái chip danh mục và ô tìm kiếm
  const [selected, setSelected] = useState<(typeof categories)[number]>("All");
  const [query, setQuery] = useState("");
  // useMemo để tránh lọc lại không cần thiết khi danh sách lớn
  const filtered = useMemo(() => {
    const base = selected === "All" ? apiProducts : apiProducts.filter((p) => String(p.category || "").toLowerCase() === selected.toLowerCase());
    const q = query.trim().toLowerCase();
    const byQuery = q ? base.filter((p) => p.name.toLowerCase().includes(q)) : base;
    return selected === "All" ? byQuery : byQuery.slice(0, 2);
  }, [apiProducts, selected, query]);

  useEffect(() => {
    let mounted = true;
    // Fetch sản phẩm từ mockapi và map sẵn tại lib/api
    (async () => {
      try {
        const list = await fetchProducts();
        if (mounted) setApiProducts(list);
      } catch {
        if (mounted) setApiProducts([]);
      }
    })();
    return () => { mounted = false; };
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Anh của</Text>
        </View>
        <View style={styles.searchRow}>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search products..."
            placeholderTextColor="#9ca3af"
            style={styles.searchInput}
          />
        </View>

        {/* Chip danh mục: hiển thị chữ in hoa cho dễ nhìn */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow}>
          {categories.map((c) => (
            <Pressable key={c} onPress={() => setSelected(c)} style={[styles.catChip, selected === c && styles.catChipActive]}>
              <Text style={[styles.catText, selected === c && styles.catTextActive]}>{c.toUpperCase()}</Text>
            </Pressable>
          ))}
        </ScrollView>
        

        {/* Lưới 2 cột: đảm bảo mỗi item có width ~48% để đều hai bên */}
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => (
            <View style={styles.gridItem}>
              <Pressable onPress={() => router.push({ pathname: "/detail/[id]", params: { id: item.id } })}>
                <ProductCard item={item} />
              </Pressable>
            </View>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fff" },
  container: { padding: 16 },
  header: { marginBottom: 8 },
  title: { fontSize: 22, fontWeight: "800" },
  searchRow: { marginBottom: 8 },
  searchInput: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: "#fff",
  },
  catRow: { paddingVertical: 12 },
  catChip: {
    borderWidth: 1,
    borderColor: "#e5e7eb",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    marginRight: 10,
    backgroundColor: "#fff",
  },
  catChipActive: { backgroundColor: "#111827" },
  catText: { color: "#111827", fontWeight: "600" },
  catTextActive: { color: "#fff" },
  grid: { paddingVertical: 8 },
  gridRow: { justifyContent: "space-between", marginBottom: 12 },
  gridItem: { width: "48%" },
  card: { width: "100%", backgroundColor: "#f4f4f5", borderRadius: 16, padding: 10 },
  image: { height: 120, borderRadius: 12 },
  dotRow: { flexDirection: "row", alignItems: "center", marginTop: 8 },
  dot: { width: 8, height: 8, borderRadius: 8, marginRight: 6, backgroundColor: "#d1d5db" },
  dotActive: { backgroundColor: "#111827" },
  cardTitle: { marginTop: 8, fontWeight: "700" },
  cardPrice: { color: "#6b7280", marginTop: 4 },
});

type ProductItem = ApiProduct;

function ProductCard({ item }: { item: ProductItem }) {
  const [idx, setIdx] = useState(0);
  const [width, setWidth] = useState(0);
  // Fallback ảnh nếu API trả mảng rỗng (được xử lý sẵn trong lib, nhưng vẫn an toàn)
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
        // Tính index ảnh từ khoảng trượt để hiển thị dot đúng vị trí
        onScroll={(ev) => {
          const x = ev.nativeEvent.contentOffset.x;
          if (width > 0) setIdx(Math.round(x / width));
        }}
      >
        {imgs.map((uri, i) => (
          <Image key={i} source={{ uri }} style={[styles.image, { width: width || 300 }]} />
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
