// /**
//  * Transaction Examples
//  *
//  * This file demonstrates how to use the Sui SDK for transaction operations
//  * including creating, signing, and executing transactions.
//  */

// import { SuiClient, getFullnodeUrl } from '@mysten/sui/client'
// import { Transaction } from '@mysten/sui/transactions'
// import { Ed25519Keypair } from '@mysten/sui/keypairs/ed25519'

// /**
//  * Example 1: Create a simple SUI transfer transaction
//  */
// export async function createTransferTransaction(
//   recipientAddress: string,
//   amountInSui: number
// ) {
//   // Create a new transaction block
//   const tx = new Transaction()

//   // Convert SUI to MIST (1 SUI = 1,000,000,000 MIST)
//   const amountInMist = Math.floor(amountInSui * 1e9)

//   // Split coins from gas to create a coin with the desired amount
//   const [coin] = tx.splitCoins(tx.gas, [amountInMist])

//   // Transfer the coin to the recipient
//   tx.transferObjects([coin], recipientAddress)

//   console.log('Created transfer transaction')
//   return tx
// }

// /**
//  * Example 2: Create a transaction to merge coins
//  */
// export async function createMergeCoinsTransaction(
//   destinationCoinId: string,
//   sourceCoinsIds: string[]
// ) {
//   const tx = new Transaction()

//   // Merge multiple coins into one
//   tx.mergeCoins(destinationCoinId, sourceCoinsIds)

//   console.log('Created merge coins transaction')
//   return tx
// }

// /**
//  * Example 3: Create and execute a transaction
//  */
// export async function executeTransaction(
//   tx: Transaction,
//   keypair: Ed25519Keypair
// ) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     // Set sender
//     tx.setSender(keypair.getPublicKey().toSuiAddress())

//     // Sign and execute the transaction
//     const result = await client.signAndExecuteTransaction({
//       transaction: tx,
//       signer: keypair,
//       options: {
//         showEffects: true,
//         showObjectChanges: true,
//         showEvents: true,
//       },
//     })

//     console.log('Transaction executed successfully')
//     console.log('Digest:', result.digest)
//     console.log('Effects:', result.effects)

//     // Wait for transaction to be confirmed
//     const txResponse = await client.waitForTransaction({
//       digest: result.digest,
//     })

//     console.log('Transaction confirmed:', txResponse)

//     return result
//   } catch (error) {
//     console.error('Failed to execute transaction:', error)
//     throw error
//   }
// }

// /**
//  * Example 4: Get transaction details
//  */
// export async function getTransaction(digest: string) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const tx = await client.getTransactionBlock({
//       digest,
//       options: {
//         showEffects: true,
//         showInput: true,
//         showEvents: true,
//         showObjectChanges: true,
//         showBalanceChanges: true,
//       },
//     })

//     console.log('Transaction Details:')
//     console.log('Digest:', tx.digest)
//     console.log('Effects:', tx.effects)
//     console.log('Events:', tx.events)
//     console.log('Object Changes:', tx.objectChanges)

//     return tx
//   } catch (error) {
//     console.error('Failed to get transaction:', error)
//     throw error
//   }
// }

// /**
//  * Example 5: Create a batch transfer transaction (send to multiple recipients)
//  */
// export async function createBatchTransferTransaction(
//   transfers: Array<{ recipient: string; amount: number }>
// ) {
//   const tx = new Transaction()

//   // Create transfers for each recipient
//   for (const transfer of transfers) {
//     const amountInMist = Math.floor(transfer.amount * 1e9)
//     const [coin] = tx.splitCoins(tx.gas, [amountInMist])
//     tx.transferObjects([coin], transfer.recipient)
//   }

//   console.log(`Created batch transfer transaction for ${transfers.length} recipients`)
//   return tx
// }

// /**
//  * Example 6: Estimate transaction gas fees
//  */
// export async function estimateGasFee(
//   tx: Transaction,
//   senderAddress: string
// ) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     // Set sender
//     tx.setSender(senderAddress)

//     // Dry run to get gas estimation
//     const dryRunResult = await client.dryRunTransactionBlock({
//       transactionBlock: await tx.build({ client }),
//     })

//     console.log('Gas Estimation:')
//     console.log('Status:', dryRunResult.effects.status)
//     console.log('Gas Used:', dryRunResult.effects.gasUsed)

//     return dryRunResult.effects.gasUsed
//   } catch (error) {
//     console.error('Failed to estimate gas:', error)
//     throw error
//   }
// }

// /**
//  * Example 7: Query transactions for an address
//  */
// export async function queryTransactions(address: string, limit: number = 10) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     // Get transactions where the address is either sender or recipient
//     const txs = await client.queryTransactionBlocks({
//       filter: {
//         FromAddress: address,
//       },
//       limit,
//       options: {
//         showEffects: true,
//         showInput: true,
//       },
//     })

//     console.log(`Found ${txs.data.length} transactions`)
//     txs.data.forEach((tx, index) => {
//       console.log(`Transaction ${index + 1}:`, {
//         digest: tx.digest,
//         checkpoint: tx.checkpoint,
//         timestampMs: tx.timestampMs,
//       })
//     })

//     return txs
//   } catch (error) {
//     console.error('Failed to query transactions:', error)
//     throw error
//   }
// }

// /**
//  * Example 8: Build transaction bytes for offline signing
//  */
// export async function buildTransactionBytes(
//   tx: Transaction,
//   senderAddress: string
// ) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     tx.setSender(senderAddress)

//     const txBytes = await tx.build({ client })

//     console.log('Transaction bytes:', Buffer.from(txBytes).toString('base64'))

//     return txBytes
//   } catch (error) {
//     console.error('Failed to build transaction bytes:', error)
//     throw error
//   }
// }
