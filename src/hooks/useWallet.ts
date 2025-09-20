import { useCallback } from 'react';
import { useWalletKit } from '@reown/walletkit';

export const useWallet = () => {
  const {
    connect,
    disconnect,
    isConnected,
    address,
    chainId,
    balance,
    switchChain,
  } = useWalletKit();

  const handleConnect = useCallback(async () => {
    try {
      await connect();
    } catch (error) {
      console.error('Failed to connect wallet:', error);
    }
  }, [connect]);

  const handleDisconnect = useCallback(async () => {
    try {
      await disconnect();
    } catch (error) {
      console.error('Failed to disconnect wallet:', error);
    }
  }, [disconnect]);

  const handleSwitchChain = useCallback(async (newChainId: number) => {
    try {
      await switchChain(newChainId);
    } catch (error) {
      console.error('Failed to switch chain:', error);
    }
  }, [switchChain]);

  return {
    connect: handleConnect,
    disconnect: handleDisconnect,
    switchChain: handleSwitchChain,
    isConnected,
    address,
    chainId,
    balance,
  };
};
