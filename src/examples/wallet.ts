/**
 * Wallet Examples
 *
 * This file demonstrates how to use the Sui SDK for wallet operations
 * including keypair generation, address derivation, and account management.
 */

import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519'


/**
 * Example 1: Generate a new keypair
 */
export function generateKeypair() {
  // Create a new Ed25519 keypair
  const keypair = new Ed25519Keypair()

  // Get the public key
  const publicKey = keypair.getPublicKey()

  // Get the Sui address derived from the public key
  const address = publicKey.toSuiAddress()

  console.log('Generated Keypair:')
  console.log('Address:', address)
  console.log('Public Key:', publicKey.toBase64())

  return { keypair, address, publicKey }
}

/**
 * Example 2: Import keypair from private key
 */
export function importKeypairFromPrivateKey(privateKeyBase64: string) {
  try {
    // Import keypair from a base64 encoded private key
    const keypair = Ed25519Keypair.fromSecretKey(
      Uint8Array.from(Buffer.from(privateKeyBase64, 'base64'))
    )

    const address = keypair.getPublicKey().toSuiAddress()

    console.log('Imported Keypair:')
    console.log('Address:', address)

    return { keypair, address }
  } catch (error) {
    console.error('Failed to import keypair:', error)
    throw error
  }
}

/**
 * Example 3: Get account balance
 */
export async function getAccountBalance(address: string) {
  // Create a Sui client connected to devnet
  const client = new SuiClient({ url: getFullnodeUrl('devnet') })

  try {
    // Get the SUI balance for the address
    const balance = await client.getBalance({
      owner: address,
    })

    console.log('Account Balance:')
    console.log('Total Balance:', balance.totalBalance, 'MIST')
    console.log('Total Balance:', Number(balance.totalBalance) / 1e9, 'SUI')

    return balance
  } catch (error) {
    console.error('Failed to get balance:', error)
    throw error
  }
}

/**
 * Example 4: Get all coins owned by an address
 */
export async function getAllCoins(address: string) {
  const client = new SuiClient({ url: getFullnodeUrl('devnet') })

  try {
    // Get all coin objects owned by the address
    const coins = await client.getAllCoins({
      owner: address,
    })

    console.log('All Coins:')
    console.log('Total coins:', coins.data.length)
    coins.data.forEach((coin, index) => {
      console.log(`Coin ${index + 1}:`, {
        coinType: coin.coinType,
        balance: coin.balance,
        objectId: coin.coinObjectId,
      })
    })

    return coins
  } catch (error) {
    console.error('Failed to get coins:', error)
    throw error
  }
}

/**
 * Example 5: Get all objects owned by an address
 */
export async function getOwnedObjects(address: string) {
  const client = new SuiClient({ url: getFullnodeUrl('devnet') })

  try {
    // Get all objects owned by the address
    const objects = await client.getOwnedObjects({
      owner: address,
      options: {
        showType: true,
        showContent: true,
        showOwner: true,
      },
    })

    console.log('Owned Objects:')
    console.log('Total objects:', objects.data.length)

    return objects
  } catch (error) {
    console.error('Failed to get owned objects:', error)
    throw error
  }
}

/**
 * Example 6: Check if address has objects
 */
export async function hasObjects(address: string): Promise<boolean> {
  const client = new SuiClient({ url: getFullnodeUrl('devnet') })

  try {
    const objects = await client.getOwnedObjects({
      owner: address,
      limit: 1,
    })

    return objects.data.length > 0
  } catch (error) {
    console.error('Failed to check objects:', error)
    return false
  }
}
