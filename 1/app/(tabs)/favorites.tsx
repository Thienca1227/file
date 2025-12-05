import { SafeAreaView, Text, View } from "react-native";

export default function FavoritesScreen() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <Text>Favorites</Text>
      </View>
    </SafeAreaView>
  );
}

