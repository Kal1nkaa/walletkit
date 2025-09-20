import React from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import { WalletProvider } from './src/providers/WalletProvider';
import { WalletScreen } from './src/screens/WalletScreen';

// Polyfills
import 'react-native-get-random-values';
import 'fast-text-encoding';

const App = () => {
  return (
    <WalletProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />
        <WalletScreen />
      </SafeAreaView>
    </WalletProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default App;
