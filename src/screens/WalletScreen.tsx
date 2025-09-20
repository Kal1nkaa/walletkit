import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { WalletConnect } from '../components/WalletConnect';
import { ChainSelector } from '../components/ChainSelector';
import { useWallet } from '../hooks/useWallet';

export const WalletScreen: React.FC = () => {
  const { isConnected } = useWallet();

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wallet</Text>
      </View>
      
      <WalletConnect />
      
      {isConnected && (
        <>
          <View style={styles.divider} />
          <ChainSelector />
        </>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderBottomWidth: 1,
    borderBottomColor: '#e9ecef',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  divider: {
    height: 1,
    backgroundColor: '#e9ecef',
    marginVertical: 16,
  },
});
