import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { createNetworkConfig, SuiClientProvider, WalletProvider } from '@mysten/dapp-kit'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { getJsonRpcFullnodeUrl, SuiJsonRpcClient, JsonRpcHTTPTransport } from '@mysten/sui/jsonRpc';
import './index.css'
import App from './App.tsx'
import { SafePropose } from './components/SafePropose.tsx'

// Import Sui dapp-kit styles
import '@mysten/dapp-kit/dist/index.css'

// Create a QueryClient instance for React Query
const queryClient = new QueryClient()

// Config options for the networks you want to connect to
const devnetTransport = new JsonRpcHTTPTransport({
						url: getJsonRpcFullnodeUrl('devnet'),
					});
const { networkConfig } = createNetworkConfig({
	devnet: {transport: devnetTransport, network: 'devnet' as const },
});


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Routes>
          {/* Safe 多签提案页面：独立路由，不需要 Sui Wallet Provider */}
          <Route path="/safe" element={<SafePropose />} />

          {/* Sui SDK 测试主页面 */}
          <Route
            path="/*"
            element={
              <SuiClientProvider networks={networkConfig} defaultNetwork="devnet">
                <WalletProvider>
                  <App />
                </WalletProvider>
              </SuiClientProvider>
            }
          />
        </Routes>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
)
