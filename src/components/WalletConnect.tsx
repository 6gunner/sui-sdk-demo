import { ConnectButton, useCurrentAccount } from '@mysten/dapp-kit'

/**
 * WalletConnect Component
 *
 * This component demonstrates how to:
 * - Connect to Sui wallets (Sui Wallet, Suiet, Ethos, etc.)
 * - Display wallet connection status
 * - Show connected account address
 */
export function WalletConnect() {
  const currentAccount = useCurrentAccount()

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Wallet Connection</h2>

      <div style={{ marginTop: '10px' }}>
        <ConnectButton />
      </div>

      {currentAccount && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
          <p><strong>Connected Account:</strong></p>
          <p style={{ wordBreak: 'break-all', fontSize: '14px', fontFamily: 'monospace' }}>
            {currentAccount.address}
          </p>
        </div>
      )}

      {!currentAccount && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3cd', borderRadius: '4px' }}>
          <p>No wallet connected. Please connect a wallet to continue.</p>
        </div>
      )}
    </div>
  )
}
