import { SafeAreaView, Text, View, FlatList, Pressable, StyleSheet } from "react-native";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../store/store";
import { clear, removeItem } from "../../store/cartSlice";

export default function CartScreen() {
  const items = useSelector((s: RootState) => s.cart.items);
  const total = items.reduce((a, i) => a + i.price * i.qty, 0);
  const dispatch = useDispatch();
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, padding: 16 }}>
        <FlatList
          data={items}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => (
            <View style={styles.row}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.qty}>x{item.qty}</Text>
              <Text style={styles.price}>${(item.price * item.qty).toFixed(2)}</Text>
              <Pressable onPress={() => dispatch(removeItem({ id: item.id }))}>
                <Text style={styles.remove}>Remove</Text>
              </Pressable>
            </View>
          )}
          ListEmptyComponent={<Text>Cart empty</Text>}
        />
        <View style={styles.footer}>
          <Text style={styles.total}>Total: ${total.toFixed(2)}</Text>
          <Pressable style={styles.clear} onPress={() => dispatch(clear())}>
            <Text style={{ color: "#fff", fontWeight: "700" }}>Clear</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingVertical: 8 },
  name: { fontWeight: "700" },
  qty: { color: "#6b7280" },
  price: { },
  remove: { color: "#ef4444" },
  footer: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 12 },
  total: { fontWeight: "800" },
  clear: { backgroundColor: "#111827", paddingVertical: 10, paddingHorizontal: 16, borderRadius: 8 },
});
