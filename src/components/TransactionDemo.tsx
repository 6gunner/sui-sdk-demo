import { useCurrentAccount, useSignAndExecuteTransaction, useSuiClient } from '@mysten/dapp-kit'
import { Transaction } from '@mysten/sui/transactions'
import { useState } from 'react'

/**
 * TransactionDemo Component
 *
 * This component demonstrates how to:
 * - Create a transaction block
 * - Sign and execute transactions
 * - Transfer SUI tokens
 * - Display transaction results
 */
export function TransactionDemo() {
  const currentAccount = useCurrentAccount()
  const { mutate: signAndExecute } = useSignAndExecuteTransaction()
  const suiClient = useSuiClient()

  const [recipient, setRecipient] = useState('')
  const [amount, setAmount] = useState('0.01')
  const [txStatus, setTxStatus] = useState<string>('')
  const [txDigest, setTxDigest] = useState<string>('')
  const [isProcessing, setIsProcessing] = useState(false)

  const handleTransfer = async () => {
    if (!currentAccount || !recipient) {
      setTxStatus('Error: Please connect wallet and provide recipient address')
      return
    }

    try {
      setIsProcessing(true)
      setTxStatus('Creating transaction...')

      // Create a new transaction block
      const tx = new Transaction()

      // Split coins for the transfer amount (converting SUI to MIST: 1 SUI = 1e9 MIST)
      const amountInMist = Math.floor(parseFloat(amount) * 1e9)
      const [coin] = tx.splitCoins(tx.gas, [amountInMist])

      // Transfer the coin to the recipient
      tx.transferObjects([coin], recipient)

      setTxStatus('Signing and executing transaction...')

      // Sign and execute the transaction
      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: async (result) => {
            console.log('Transaction successful:', result)
            setTxDigest(result.digest)
            setTxStatus('Transaction successful!')

            // Wait for the transaction to be confirmed
            await suiClient.waitForTransaction({
              digest: result.digest,
            })

            setTxStatus('Transaction confirmed!')
          },
          onError: (error) => {
            console.error('Transaction failed:', error)
            setTxStatus(`Transaction failed: ${error.message}`)
          },
        }
      )
    } catch (error) {
      console.error('Error creating transaction:', error)
      setTxStatus(`Error: ${error instanceof Error ? error.message : 'Unknown error'}`)
    } finally {
      setIsProcessing(false)
    }
  }

  if (!currentAccount) {
    return (
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
        <h2>Transaction Demo</h2>
        <p>Please connect your wallet to create transactions.</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Transaction Demo - SUI Transfer</h2>

      <div style={{ marginTop: '15px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            <strong>Recipient Address:</strong>
          </label>
          <input
            type="text"
            value={recipient}
            onChange={(e) => setRecipient(e.target.value)}
            placeholder="0x..."
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              fontFamily: 'monospace',
              fontSize: '14px',
            }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            <strong>Amount (SUI):</strong>
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            step="0.01"
            min="0.001"
            style={{
              width: '100%',
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          />
        </div>

        <button
          onClick={handleTransfer}
          disabled={isProcessing || !recipient}
          style={{
            padding: '10px 20px',
            backgroundColor: isProcessing ? '#ccc' : '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isProcessing ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            width: '100%',
          }}
        >
          {isProcessing ? 'Processing...' : 'Send SUI'}
        </button>
      </div>

      {txStatus && (
        <div
          style={{
            marginTop: '15px',
            padding: '10px',
            backgroundColor: txStatus.includes('Error') || txStatus.includes('failed') ? '#ffebee' : '#e8f5e9',
            borderRadius: '4px',
          }}
        >
          <p style={{ margin: 0 }}>{txStatus}</p>
        </div>
      )}

      {txDigest && (
        <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
          <p><strong>Transaction Digest:</strong></p>
          <p style={{ wordBreak: 'break-all', fontSize: '12px', fontFamily: 'monospace' }}>
            {txDigest}
          </p>
          <a
            href={`https://suiscan.xyz/devnet/tx/${txDigest}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#2196F3', fontSize: '14px' }}
          >
            View on Suiscan Explorer
          </a>
        </div>
      )}
    </div>
  )
}
