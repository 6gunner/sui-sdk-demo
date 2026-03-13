import { useState } from 'react'
import Safe from '@safe-global/protocol-kit'
import SafeApiKit from '@safe-global/api-kit'
import { createWalletClient, custom } from 'viem'
import { sepolia } from 'viem/chains'

const CHAIN_ID = 688689n
// const CHAIN_ID_HEX = '0xaa36a7'

interface FormState {
  safeAddress: string
  toAddress: string
  value: string // ETH 数量（字符串）
  data: string // 可选 calldata hex
}

interface TxResult {
  safeTxHash: string
  safeUiUrl: string
}

export function SafePropose() {
  const [account, setAccount] = useState<string>('')
  const [form, setForm] = useState<FormState>({
    safeAddress: '0xdDbb16e4473fda238a7176d4d94FDa2389d955F7',
    toAddress: '0x35D4A3Bd19382e5180824823E90312Be405c3707',
    value: '0.001',
    data: '0x',
  })
  const [status, setStatus] = useState<string>('')
  const [error, setError] = useState<string>('')
  const [result, setResult] = useState<TxResult | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  // ── 连接 MetaMask ──────────────────────────────────────────────
  async function connectWallet() {
    const ethereum = (window as any).ethereum
    if (!ethereum) {
      setError('未检测到 MetaMask，请先安装 MetaMask 扩展')
      return
    }

    try {
      setError('')
      setStatus('正在连接 MetaMask...')

      // 切换到 Sepolia
      await ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0xaa36a7' }],
      })

      // 通过 viem WalletClient 获取账户
      const walletClient = createWalletClient({
        chain: sepolia,
        transport: custom(ethereum),
      })
      const [address] = await walletClient.requestAddresses()
      setAccount(address)
      setStatus('MetaMask 已连接')
    } catch (err: any) {
      setError(err?.message ?? String(err))
      setStatus('')
    }
  }

  // ── 提案交易 ───────────────────────────────────────────────────
  async function proposeTransaction() {
    const ethereum = (window as any).ethereum
    if (!account) {
      setError('请先连接 MetaMask')
      return
    }

    const { safeAddress, toAddress, value, data } = form
    if (!safeAddress || !toAddress) {
      setError('Safe 地址和目标地址不能为空')
      return
    }

    try {
      setIsLoading(true)
      setError('')
      setResult(null)

      // 1. 将 ETH 数量转换为 wei 字符串
      const valueInWei = BigInt(Math.round(parseFloat(value || '0') * 1e18)).toString()

      setStatus('正在初始化 Protocol Kit...')

      // 2. 初始化 Protocol Kit（无需私钥，MetaMask 作为 provider）
      const protocolKit = await Safe.init({
        provider: ethereum,
        signer: account,
        safeAddress,
      })

      setStatus('正在构建 Safe 交易...')

      const nonce = await protocolKit.getNonce();
      console.log("nonce = ", nonce);
      // 3. 创建交易
      const safeTransaction = await protocolKit.createTransaction({
        transactions: [
          {
            to: toAddress,
            value: valueInWei,
            data: data || '0x',
          },
        ],
        options: {
          nonce: nonce
        }
      })

      // 4. 获取交易 Hash
      const safeTxHash = await protocolKit.getTransactionHash(safeTransaction)

      setStatus('等待 MetaMask 签名（EthSignMessage）...')

      // 5. 触发 MetaMask 签名弹窗
      const signature = await protocolKit.signHash(safeTxHash)

      setStatus('正在通过 Safe API Kit 提案交易...')

      // 6. 初始化 API Kit 并提案
      const apiKit = new SafeApiKit({ chainId: CHAIN_ID,
        apiKey: import.meta.env.VITE_SAFE_API_KEY, // 可选，取决于 Safe API 服务是否需要 API Key
       })
   
      await apiKit.proposeTransaction({
        safeAddress,
        safeTransactionData: safeTransaction.data,
        safeTxHash,
        senderAddress: account,
        senderSignature: signature.data,
      })

      const safeUiUrl = `https://app.safe.global/transactions/queue?safe=sep:${safeAddress}`
      setResult({ safeTxHash, safeUiUrl })
      setStatus('✅ 交易提案已成功提交！')
    } catch (err: any) {
      console.error('Safe propose error:', err)
      setError(err?.message ?? String(err))
      setStatus('')
    } finally {
      setIsLoading(false)
    }
  }

  function handleInput(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
    }
  }

  // ── 样式常量 ───────────────────────────────────────────────────
  const cardStyle: React.CSSProperties = {
    padding: '20px',
    border: '1px solid #ccc',
    borderRadius: '8px',
    marginBottom: '16px',
    backgroundColor: '#fafafa',
  }
  const inputStyle: React.CSSProperties = {
    width: '100%',
    padding: '8px 10px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    fontFamily: 'monospace',
    fontSize: '13px',
    boxSizing: 'border-box',
  }
  const labelStyle: React.CSSProperties = {
    display: 'block',
    marginBottom: '4px',
    fontWeight: 'bold',
    fontSize: '14px',
  }
  const fieldWrap: React.CSSProperties = { marginBottom: '14px' }

  return (
    <div style={{ padding: '20px', maxWidth: '720px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '4px' }}>Safe 多签交易提案</h2>
      <p style={{ color: '#666', fontSize: '14px', marginBottom: '20px' }}>
        无需私钥，通过 MetaMask 签名向 Safe Transaction Service 提案一笔交易。（Sepolia 测试网）
      </p>

      {/* MetaMask 连接 */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>1. 连接 MetaMask</h3>
        {account ? (
          <div
            style={{
              padding: '10px',
              backgroundColor: '#e8f5e9',
              borderRadius: '4px',
              fontSize: '13px',
              fontFamily: 'monospace',
              wordBreak: 'break-all',
            }}
          >
            ✅ 已连接：{account}
          </div>
        ) : (
          <button
            onClick={connectWallet}
            style={{
              padding: '10px 24px',
              backgroundColor: '#1976D2',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '15px',
            }}
          >
            连接 MetaMask
          </button>
        )}
      </div>

      {/* 交易表单 */}
      <div style={cardStyle}>
        <h3 style={{ marginTop: 0 }}>2. 填写交易信息</h3>

        <div style={fieldWrap}>
          <label style={labelStyle}>Safe 地址</label>
          <input
            style={inputStyle}
            placeholder="0x..."
            value={form.safeAddress}
            onChange={handleInput('safeAddress')}
          />
        </div>

        <div style={fieldWrap}>
          <label style={labelStyle}>目标地址（to）</label>
          <input
            style={inputStyle}
            placeholder="0x..."
            value={form.toAddress}
            onChange={handleInput('toAddress')}
          />
        </div>

        <div style={fieldWrap}>
          <label style={labelStyle}>转账金额（ETH）</label>
          <input
            style={inputStyle}
            placeholder="0"
            type="number"
            min="0"
            step="any"
            value={form.value}
            onChange={handleInput('value')}
          />
        </div>

        <div style={fieldWrap}>
          <label style={labelStyle}>Calldata（可选，默认 0x）</label>
          <textarea
            style={{ ...inputStyle, height: '80px', resize: 'vertical' }}
            placeholder="0x"
            value={form.data}
            onChange={handleInput('data')}
          />
        </div>

        <button
          onClick={proposeTransaction}
          disabled={isLoading || !account}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: isLoading || !account ? '#b0bec5' : '#1976D2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: isLoading || !account ? 'not-allowed' : 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
          }}
        >
          {isLoading ? '处理中...' : '提案交易'}
        </button>
      </div>

      {/* 状态信息 */}
      {status && (
        <div
          style={{
            padding: '12px',
            backgroundColor: '#e3f2fd',
            borderRadius: '4px',
            marginBottom: '12px',
            fontSize: '14px',
            color: '#1565c0',
          }}
        >
          {status}
        </div>
      )}

      {/* 错误信息 */}
      {error && (
        <div
          style={{
            padding: '12px',
            backgroundColor: '#ffebee',
            borderRadius: '4px',
            marginBottom: '12px',
            fontSize: '14px',
            color: '#c62828',
            wordBreak: 'break-all',
          }}
        >
          ❌ {error}
        </div>
      )}

      {/* 成功结果 */}
      {result && (
        <div
          style={{
            padding: '16px',
            backgroundColor: '#e8f5e9',
            borderRadius: '4px',
            marginBottom: '12px',
          }}
        >
          <p style={{ margin: '0 0 8px', fontWeight: 'bold', color: '#2e7d32' }}>
            交易提案已提交
          </p>
          <div style={fieldWrap}>
            <label style={{ ...labelStyle, color: '#555' }}>Safe Tx Hash</label>
            <code
              style={{
                display: 'block',
                padding: '8px',
                backgroundColor: '#fff',
                borderRadius: '4px',
                fontSize: '12px',
                wordBreak: 'break-all',
                border: '1px solid #c8e6c9',
              }}
            >
              {result.safeTxHash}
            </code>
          </div>
          <a
            href={result.safeUiUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-block',
              marginTop: '8px',
              padding: '8px 16px',
              backgroundColor: '#2e7d32',
              color: 'white',
              borderRadius: '4px',
              textDecoration: 'none',
              fontSize: '14px',
            }}
          >
            在 Safe UI 中查看 →
          </a>
        </div>
      )}
    </div>
  )
}
