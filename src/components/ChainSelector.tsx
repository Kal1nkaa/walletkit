import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useWallet } from '../hooks/useWallet';
import { SUPPORTED_CHAINS } from '../config/wallet';

export const ChainSelector: React.FC = () => {
  const { chainId, switchChain } = useWallet();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Network</Text>
      {SUPPORTED_CHAINS.map((chain) => (
        <TouchableOpacity
          key={chain.id}
          style={[
            styles.chainButton,
            chainId === chain.id && styles.activeChain,
          ]}
          onPress={() => switchChain(chain.id)}
        >
          <Text
            style={[
              styles.chainText,
              chainId === chain.id && styles.activeChainText,
            ]}
          >
            {chain.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  chainButton: {
    padding: 12,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#f5f5f5',
  },
  activeChain: {
    backgroundColor: '#2196F3',
  },
  chainText: {
    fontSize: 16,
    color: '#000',
  },
  activeChainText: {
    color: '#fff',
  },
});
