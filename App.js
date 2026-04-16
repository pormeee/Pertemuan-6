import { useState } from 'react';
import { View, Text } from 'react-native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import HomeScreen from './app/(tabs)/index';
import BookmarkScreen from './screens/BookmarkScreen';
import { ThemeProvider } from './context/ThemeContext';

const queryClient = new QueryClient();

export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        {screen === 'home' ? <HomeScreen /> : <BookmarkScreen />}

        {/* Button Home dan Bookmark */}
        <View style={{ flexDirection: 'row', justifyContent: 'space-around', padding: 10, backgroundColor: '#ddd' }}>
          <Text onPress={() => setScreen('home')}>Home</Text>
          <Text onPress={() => setScreen('bookmark')}>Bookmark</Text>
        </View>
      </ThemeProvider>
    </QueryClientProvider>
  );
}