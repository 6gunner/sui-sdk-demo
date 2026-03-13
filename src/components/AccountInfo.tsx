import { useCurrentAccount, useSuiClientQuery } from '@mysten/dapp-kit'
import { useState } from 'react'

/**
 * AccountInfo Component
 *
 * This component demonstrates how to:
 * - Query account balance
 * - Display SUI balance
 * - Query owned objects
 * - Show account information
 */
export function AccountInfo() {
  const currentAccount = useCurrentAccount()
  const [showObjects, setShowObjects] = useState(false)

  // Query the account balance
  const { data: balance, isLoading: balanceLoading } = useSuiClientQuery(
    'getBalance',
    {
      owner: currentAccount?.address || '',
    },
    {
      enabled: !!currentAccount,
    }
  )

  // Query owned objects
  const { data: objects, isLoading: objectsLoading } = useSuiClientQuery(
    'getOwnedObjects',
    {
      owner: currentAccount?.address || '',
    },
    {
      enabled: !!currentAccount && showObjects,
    }
  )

  if (!currentAccount) {
    return (
      <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
        <h2>Account Information</h2>
        <p>Please connect your wallet to view account information.</p>
      </div>
    )
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Account Information</h2>

      <div style={{ marginTop: '15px' }}>
        <h3>Balance</h3>
        {balanceLoading ? (
          <p>Loading balance...</p>
        ) : (
          <div style={{ padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
            <p>
              <strong>SUI Balance:</strong> {balance ? (Number(balance.totalBalance) / 1e9).toFixed(4) : '0'} SUI
            </p>
            <p style={{ fontSize: '12px', color: '#666' }}>
              ({balance?.totalBalance || '0'} MIST)
            </p>
          </div>
        )}
      </div>

      <div style={{ marginTop: '20px' }}>
        <button
          onClick={() => setShowObjects(!showObjects)}
          style={{
            padding: '8px 16px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          {showObjects ? 'Hide' : 'Show'} Owned Objects
        </button>

        {showObjects && (
          <div style={{ marginTop: '10px' }}>
            {objectsLoading ? (
              <p>Loading objects...</p>
            ) : (
              <div style={{ padding: '10px', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
                <p>
                  <strong>Total Objects:</strong> {objects?.data.length || 0}
                </p>
                {objects && objects.data.length > 0 && (
                  <div style={{ marginTop: '10px', maxHeight: '200px', overflow: 'auto' }}>
                    {objects.data.slice(0, 5).map((obj, index) => (
                      <div
                        key={index}
                        style={{
                          padding: '8px',
                          marginBottom: '5px',
                          backgroundColor: 'white',
                          borderRadius: '4px',
                          fontSize: '12px',
                        }}
                      >
                        <span style={{ fontFamily: 'monospace', wordBreak: 'break-all' }}>
                          {obj.data?.objectId}
                        </span>
                      </div>
                    ))}
                    {objects.data.length > 5 && (
                      <p style={{ fontSize: '12px', color: '#666', marginTop: '5px' }}>
                        ...and {objects.data.length - 5} more
                      </p>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
