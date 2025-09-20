# Main WalletKit - BASE Integration

A React Native mobile application that demonstrates the integration of WalletKit with BASE blockchain. This project showcases wallet connection, network switching, and balance management using modern Web3 technologies.

## 🚀 Technologies

- [React Native](https://reactnative.dev/) - Mobile application framework
- [Expo](https://expo.dev/) - React Native development platform
- [WalletKit](https://www.reown.com/walletkit) - Wallet integration SDK
- [WalletConnect](https://walletconnect.com/) - Web3 communications protocol
- [BASE](https://base.org/) - Ethereum L2 blockchain solution

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development) or Android Emulator (for Android development)

## 🛠 Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd Main_WalletKit
```

2. Install dependencies:
```bash
npm install
```

3. Install specific dependencies for WalletKit:
```bash
npm install @reown/walletkit @walletconnect/react-native-compat
npm install @react-native-async-storage/async-storage @react-native-community/netinfo react-native-get-random-values fast-text-encoding
npx expo install expo-application
```

4. Install development dependencies:
```bash
npm install --save-dev @walletconnect/jsonrpc-types
```

## ⚙️ Configuration

Before running the app, you need to:

1. Get your WalletConnect Project ID from [WalletConnect Cloud](https://cloud.walletconnect.com/)
2. Update the `src/config/wallet.ts` file with your:
   - WalletConnect Project ID
   - RPC URLs (from providers like Alchemy or Infura)

## 🚀 Running the App

Start the development server:
```bash
npx expo start
```

This will give you options to:
- Press `i` to run on iOS simulator
- Press `a` to run on Android emulator
- Press `w` to run in web browser
- Scan QR code with Expo Go app on your physical device

## 🌟 Features

- Wallet Connection/Disconnection
- Network Switching (BASE, Ethereum, etc.)
- Balance Display
- Address Management
- Chain Selection
- Modern UI/UX Design

## 🔒 Security

- Secure key management through WalletConnect
- No private keys stored in the application
- Secure communication protocols

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- [BASE](https://base.org/) - For providing the L2 infrastructure
- [WalletKit](https://www.reown.com/walletkit) - For the wallet integration SDK
- [WalletConnect](https://walletconnect.com/) - For the Web3 communication protocol
