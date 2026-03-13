import { useState } from 'react'
import './App.css'
import { WalletConnect } from './components/WalletConnect'
import { AccountInfo } from './components/AccountInfo'
import { TransactionDemo } from './components/TransactionDemo'
import { ContractInteraction } from './components/ContractInteraction'

// Import example functions (uncomment to use in console)
import * as walletExamples from './examples/wallet'
import * as transactionExamples from './examples/transaction'
import * as queryExamples from './examples/query'

// Make examples available in browser console for testing
;(window as any).walletExamples = walletExamples
;(window as any).transactionExamples = transactionExamples
;(window as any).queryExamples = queryExamples

function App() {
  const [activeTab, setActiveTab] = useState<'wallet' | 'account' | 'transaction' | 'contract'>('wallet')

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <header style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1>Sui SDK Test Application</h1>
        <p style={{ color: '#666' }}>
          Comprehensive testing environment for @mysten/sui SDK
        </p>
        <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#fff3cd', borderRadius: '4px' }}>
          <p style={{ margin: 0, fontSize: '14px' }}>
            <strong>Pro Tip:</strong> Open your browser console and try the example functions:
          </p>
          <code style={{ fontSize: '12px' }}>
            walletExamples.generateKeypair(), queryExamples.runAllQueryExamples()
          </code>
        </div>
      </header>

      {/* Tab Navigation */}
      <div style={{ marginBottom: '30px', borderBottom: '2px solid #e0e0e0' }}>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={() => setActiveTab('wallet')}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === 'wallet' ? '#4CAF50' : 'transparent',
              color: activeTab === 'wallet' ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === 'wallet' ? '3px solid #4CAF50' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Wallet
          </button>
          <button
            onClick={() => setActiveTab('account')}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === 'account' ? '#2196F3' : 'transparent',
              color: activeTab === 'account' ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === 'account' ? '3px solid #2196F3' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Account Info
          </button>
          <button
            onClick={() => setActiveTab('transaction')}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === 'transaction' ? '#FF9800' : 'transparent',
              color: activeTab === 'transaction' ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === 'transaction' ? '3px solid #FF9800' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Transactions
          </button>
          <button
            onClick={() => setActiveTab('contract')}
            style={{
              padding: '10px 20px',
              backgroundColor: activeTab === 'contract' ? '#9C27B0' : 'transparent',
              color: activeTab === 'contract' ? 'white' : '#333',
              border: 'none',
              borderBottom: activeTab === 'contract' ? '3px solid #9C27B0' : '3px solid transparent',
              cursor: 'pointer',
              fontSize: '16px',
            }}
          >
            Contract
          </button>

        </div>
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === 'wallet' && (
          <div>
            <WalletConnect />
          </div>
        )}

        {activeTab === 'account' && (
          <div>
            <AccountInfo />
          </div>
        )}

        {activeTab === 'transaction' && (
          <div>
            <TransactionDemo />
          </div>
        )}

        {activeTab === 'contract' && (
          <div>
            <ContractInteraction />
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ marginTop: '60px', textAlign: 'center', color: '#999', fontSize: '14px' }}>
        <p>Built with Vite + React + TypeScript + @mysten/sui SDK</p>
        <p>
          Network: <strong>Devnet</strong> |
          <a
            href="https://docs.sui.io/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ marginLeft: '10px', color: '#4CAF50' }}
          >
            Sui Documentation
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App

