import { Stack } from 'expo-router';
import { Text } from 'react-native';
import { useFonts } from 'expo-font';

import {
  MarckScript_400Regular,
} from '@expo-google-fonts/marck-script';

import {
  Andika_400Regular,
  Andika_700Bold,
} from '@expo-google-fonts/andika';

import { AuthProvider } from '../context/AuthContext';
import { firebaseReady } from '../config/firebase';
import { Sayfa, Baslik, Kart, Yazi, Yukleniyor } from '../components/UI';

export default function RootLayout() {
  const [fontsLoaded, error] = useFonts({
    MarckScript_400Regular,
    Andika_400Regular,
    Andika_700Bold,
  });

  if (error) {
    return <Text>Fontlar yüklenemedi.</Text>;
  }

  if (!fontsLoaded) {
    return <Yukleniyor />;
  }

  if (!firebaseReady) return <Sayfa style={{ paddingTop: 80 }}><Baslik>FitTrack</Baslik><Kart><Baslik>Bağlantıyı tamamla</Baslik><Yazi>Firebase Web uygulaması ayarlarını .env.example dosyasından oluşturacağınız .env dosyasına girin. Email/Password girişini etkinleştirin, firestore.rules kurallarını yayımlayın ve Expo sunucusunu yeniden başlatın.</Yazi></Kart></Sayfa>;
  return (
    <AuthProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="(auth)" />
        <Stack.Screen name="(main)" />
      </Stack>
    </AuthProvider>
  );
}
