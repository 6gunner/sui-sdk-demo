import { useCurrentAccount, useSuiClient } from '@mysten/dapp-kit'
import { useState } from 'react'

/**
 * ContractInteraction Component
 *
 * This component demonstrates how to:
 * - Query objects on the Sui blockchain
 * - Read object details
 * - Interact with Move smart contracts
 * - Parse and display on-chain data
 */
export function ContractInteraction() {
  const currentAccount = useCurrentAccount()
  const suiClient = useSuiClient()

  const [objectId, setObjectId] = useState('')
  const [objectData, setObjectData] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string>('')

  const handleQueryObject = async () => {
    if (!objectId) {
      setError('Please enter an object ID')
      return
    }

    try {
      setIsLoading(true)
      setError('')
      setObjectData(null)

      // Query the object from the blockchain
      const object = await suiClient.getObject({
        id: objectId,
        options: {
          showContent: true,
          showOwner: true,
          showType: true,
          showDisplay: true,
        },
      })

      console.log('Object data:', object)
      setObjectData(object)
    } catch (err) {
      console.error('Error querying object:', err)
      setError(err instanceof Error ? err.message : 'Failed to query object')
    } finally {
      setIsLoading(false)
    }
  }

  const handleQueryDynamicFields = async () => {
    if (!objectId) {
      setError('Please enter an object ID')
      return
    }

    try {
      setIsLoading(true)
      setError('')

      // Query dynamic fields of the object
      const dynamicFields = await suiClient.getDynamicFields({
        parentId: objectId,
      })

      console.log('Dynamic fields:', dynamicFields)
      alert(`Found ${dynamicFields.data.length} dynamic fields. Check console for details.`)
    } catch (err) {
      console.error('Error querying dynamic fields:', err)
      setError(err instanceof Error ? err.message : 'Failed to query dynamic fields')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div style={{ padding: '20px', border: '1px solid #ccc', borderRadius: '8px', marginBottom: '20px' }}>
      <h2>Contract Interaction - Object Query</h2>

      <div style={{ marginTop: '15px' }}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '5px' }}>
            <strong>Object ID:</strong>
          </label>
          <input
            type="text"
            value={objectId}
            onChange={(e) => setObjectId(e.target.value)}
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

        <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
          <button
            onClick={handleQueryObject}
            disabled={isLoading || !objectId}
            style={{
              flex: 1,
              padding: '10px 20px',
              backgroundColor: isLoading ? '#ccc' : '#9C27B0',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
            }}
          >
            {isLoading ? 'Loading...' : 'Query Object'}
          </button>

          <button
            onClick={handleQueryDynamicFields}
            disabled={isLoading || !objectId}
            style={{
              flex: 1,
              padding: '10px 20px',
              backgroundColor: isLoading ? '#ccc' : '#FF9800',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isLoading ? 'not-allowed' : 'pointer',
            }}
          >
            Query Dynamic Fields
          </button>
        </div>

        {currentAccount && (
          <button
            onClick={() => setObjectId(currentAccount.address)}
            style={{
              width: '100%',
              padding: '8px',
              backgroundColor: '#f0f0f0',
              border: '1px solid #ccc',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px',
            }}
          >
            Use My Address as Object ID
          </button>
        )}
      </div>

      {error && (
        <div
          style={{
            marginTop: '15px',
            padding: '10px',
            backgroundColor: '#ffebee',
            borderRadius: '4px',
            color: '#c62828',
          }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      {objectData && (
        <div style={{ marginTop: '15px' }}>
          <h3>Object Details</h3>
          <div
            style={{
              padding: '15px',
              backgroundColor: '#f5f5f5',
              borderRadius: '4px',
              maxHeight: '400px',
              overflow: 'auto',
            }}
          >
            <div style={{ marginBottom: '10px' }}>
              <strong>Object ID:</strong>
              <p style={{ fontFamily: 'monospace', fontSize: '12px', wordBreak: 'break-all' }}>
                {objectData.data?.objectId}
              </p>
            </div>

            {objectData.data?.type && (
              <div style={{ marginBottom: '10px' }}>
                <strong>Type:</strong>
                <p style={{ fontFamily: 'monospace', fontSize: '12px', wordBreak: 'break-all' }}>
                  {objectData.data.type}
                </p>
              </div>
            )}

            {objectData.data?.owner && (
              <div style={{ marginBottom: '10px' }}>
                <strong>Owner:</strong>
                <pre style={{ fontFamily: 'monospace', fontSize: '12px', backgroundColor: 'white', padding: '10px', borderRadius: '4px', overflow: 'auto' }}>
                  {JSON.stringify(objectData.data.owner, null, 2)}
                </pre>
              </div>
            )}

            {objectData.data?.content && (
              <div style={{ marginBottom: '10px' }}>
                <strong>Content:</strong>
                <pre style={{ fontFamily: 'monospace', fontSize: '12px', backgroundColor: 'white', padding: '10px', borderRadius: '4px', overflow: 'auto' }}>
                  {JSON.stringify(objectData.data.content, null, 2)}
                </pre>
              </div>
            )}

            <div style={{ marginTop: '15px' }}>
              <strong>Full Response:</strong>
              <pre style={{ fontFamily: 'monospace', fontSize: '11px', backgroundColor: 'white', padding: '10px', borderRadius: '4px', overflow: 'auto', maxHeight: '200px' }}>
                {JSON.stringify(objectData, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}

      <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#e3f2fd', borderRadius: '4px', fontSize: '14px' }}>
        <p><strong>Tip:</strong> Try querying your own address as an object, or use object IDs from your owned objects.</p>
        <p style={{ marginTop: '5px' }}>Example object IDs can be found in the "Account Information" section above.</p>
      </div>
    </div>
  )
}
