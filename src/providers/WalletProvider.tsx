import React from 'react';
import { WalletKitProvider } from '@reown/walletkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { SUPPORTED_CHAINS, PROJECT_ID } from '../config/wallet';

interface WalletProviderProps {
  children: React.ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  return (
    <WalletKitProvider
      projectId={PROJECT_ID}
      chains={SUPPORTED_CHAINS}
      storage={AsyncStorage}
    >
      {children}
    </WalletKitProvider>
  );
};
