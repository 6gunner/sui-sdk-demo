# Sui SDK Test Application

A comprehensive testing environment for the @mysten/sui SDK built with Vite, React, and TypeScript.

## Features

This application provides a full-featured testing environment for the Sui SDK, including:

### 1. Wallet Connection & Management
- Connect to Sui wallets (Sui Wallet, Suiet, Ethos, etc.)
- Display connected account address
- Generate new keypairs programmatically
- View account balances

### 2. Account Information
- Query account balance (SUI)
- View owned objects
- Display detailed object information

### 3. Transaction Demo
- Create and send SUI transfer transactions
- Sign transactions with connected wallet
- View transaction status and results
- Track transaction on explorer

### 4. Contract Interaction
- Query on-chain objects
- Read object details
- Query dynamic fields
- Interact with Move smart contracts

### 5. Code Examples
The application includes comprehensive TypeScript examples in the `src/examples/` folder:
- `wallet.ts` - Keypair generation, address management, balance queries
- `transaction.ts` - Transaction creation, signing, and execution
- `query.ts` - On-chain data queries, events, checkpoints

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn
- A Sui wallet extension (optional, for wallet connection features)

### Installation

1. Navigate to the project directory:
   ```bash
   cd sui-sdk-test
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment (optional):
   ```bash
   cp .env.example .env
   # Edit .env to change network settings if needed
   ```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is in use).

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
sui-sdk-test/
├── src/
│   ├── components/          # React components
│   │   ├── WalletConnect.tsx       # Wallet connection UI
│   │   ├── AccountInfo.tsx         # Account information display
│   │   ├── TransactionDemo.tsx     # Transaction creation UI
│   │   └── ContractInteraction.tsx # Contract query UI
│   ├── examples/            # SDK usage examples
│   │   ├── wallet.ts               # Wallet API examples
│   │   ├── transaction.ts          # Transaction API examples
│   │   └── query.ts                # Query API examples
│   ├── App.tsx              # Main application component
│   └── main.tsx             # Application entry point
├── .env                     # Environment configuration
├── vite.config.ts           # Vite configuration
└── package.json
```

## Using the Example Functions

The application exposes example functions in the browser console for easy testing:

Open the browser console and try:

```javascript
// Wallet examples
walletExamples.generateKeypair()
walletExamples.getAccountBalance('0x...')

// Transaction examples
transactionExamples.createTransferTransaction('0x...', 0.1)
transactionExamples.getTransaction('tx_digest_here')

// Query examples
queryExamples.runAllQueryExamples()
queryExamples.getChainIdentifier()
queryExamples.getReferenceGasPrice()
```

## Network Configuration

The application is configured to use the Sui **devnet** by default. You can change this in:

1. Environment variables (`.env` file):
   ```
   VITE_SUI_NETWORK=devnet  # or testnet, mainnet
   ```

2. Or directly in [src/main.tsx](src/main.tsx#L15-L19)

## SDK Features Covered

This application demonstrates:

- ✅ Wallet connection and management
- ✅ Account balance queries
- ✅ Object queries (owned objects, object details)
- ✅ Transaction creation (PTB - Programmable Transaction Blocks)
- ✅ Transaction signing and execution
- ✅ On-chain data queries
- ✅ Event queries
- ✅ Dynamic fields
- ✅ Checkpoint information
- ✅ Gas estimation
- ✅ Chain metadata

## Learn More

- [Sui Documentation](https://docs.sui.io/)
- [@mysten/sui SDK Documentation](https://sdk.mystenlabs.com/typescript)
- [@mysten/dapp-kit Documentation](https://sdk.mystenlabs.com/dapp-kit)
- [Sui Developer Portal](https://sui.io/developers)

## Troubleshooting

### Wallet Connection Issues
- Make sure you have a Sui wallet extension installed
- Try refreshing the page after installing the wallet
- Check that your wallet is configured for the correct network (devnet)

### Transaction Failures
- Ensure you have sufficient SUI balance in your devnet wallet
- Get devnet SUI from the [Sui Devnet Faucet](https://discord.com/channels/916379725201563759/971488439931392130)
- Check that the recipient address is valid

### Build Errors
- Delete `node_modules` and `package-lock.json`, then run `npm install` again
- Make sure you're using Node.js v18 or higher

## License

MIT

## Contributing

This is a testing application for learning purposes. Feel free to modify and extend it for your needs.

