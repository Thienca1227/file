import { Drawer } from 'expo-router/drawer';
import Menu from './(tab)/menu';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store } from '../store/store';
// Provider bọc toàn bộ app: cho phép mọi màn hình truy cập Redux store

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <Drawer
          drawerContent={Menu}
          screenOptions={{
            drawerStyle: { backgroundColor: '#1f2230', width: 300 },
          }}
        >
          <Drawer.Screen name="(tab)" options={{ headerShown: false }} />
        </Drawer>
      </SafeAreaProvider>
    </Provider>
  );
}
