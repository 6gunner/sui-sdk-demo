// /**
//  * Query Examples
//  *
//  * This file demonstrates how to use the Sui SDK for querying on-chain data
//  * including objects, events, transactions, and blockchain state.
//  */

// import { SuiClient, getFullnodeUrl } from '@mysten/sui/client'

// /**
//  * Example 1: Get object details
//  */
// export async function getObjectDetails(objectId: string) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const object = await client.getObject({
//       id: objectId,
//       options: {
//         showType: true,
//         showOwner: true,
//         showContent: true,
//         showDisplay: true,
//         showPreviousTransaction: true,
//       },
//     })

//     console.log('Object Details:')
//     console.log('Object ID:', object.data?.objectId)
//     console.log('Type:', object.data?.type)
//     console.log('Owner:', object.data?.owner)
//     console.log('Content:', object.data?.content)

//     return object
//   } catch (error) {
//     console.error('Failed to get object:', error)
//     throw error
//   }
// }

// /**
//  * Example 2: Get multiple objects
//  */
// export async function getMultipleObjects(objectIds: string[]) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const objects = await client.multiGetObjects({
//       ids: objectIds,
//       options: {
//         showType: true,
//         showOwner: true,
//         showContent: true,
//       },
//     })

//     console.log(`Retrieved ${objects.length} objects`)
//     return objects
//   } catch (error) {
//     console.error('Failed to get multiple objects:', error)
//     throw error
//   }
// }

// /**
//  * Example 3: Query events
//  */
// export async function queryEvents(eventType?: string) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const events = await client.queryEvents({
//       query: eventType ? { MoveEventType: eventType } : { All: [] },
//       limit: 10,
//     })

//     console.log(`Found ${events.data.length} events`)
//     events.data.forEach((event, index) => {
//       console.log(`Event ${index + 1}:`, {
//         id: event.id,
//         type: event.type,
//         timestampMs: event.timestampMs,
//       })
//     })

//     return events
//   } catch (error) {
//     console.error('Failed to query events:', error)
//     throw error
//   }
// }

// /**
//  * Example 4: Get latest checkpoint
//  */
// export async function getLatestCheckpoint() {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const checkpoint = await client.getLatestCheckpointSequenceNumber()

//     console.log('Latest Checkpoint:', checkpoint)

//     // Get checkpoint details
//     const checkpointDetails = await client.getCheckpoint({
//       id: checkpoint,
//     })

//     console.log('Checkpoint Details:', {
//       epoch: checkpointDetails.epoch,
//       sequenceNumber: checkpointDetails.sequenceNumber,
//       timestampMs: checkpointDetails.timestampMs,
//       transactions: checkpointDetails.transactions.length,
//     })

//     return checkpointDetails
//   } catch (error) {
//     console.error('Failed to get checkpoint:', error)
//     throw error
//   }
// }

// /**
//  * Example 5: Get chain identifier
//  */
// export async function getChainIdentifier() {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const chainId = await client.getChainIdentifier()

//     console.log('Chain Identifier:', chainId)

//     return chainId
//   } catch (error) {
//     console.error('Failed to get chain identifier:', error)
//     throw error
//   }
// }

// /**
//  * Example 6: Get protocol config
//  */
// export async function getProtocolConfig() {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const config = await client.getProtocolConfig()

//     console.log('Protocol Config:')
//     console.log('Protocol Version:', config.protocolVersion)
//     console.log('Max Transaction Size:', config.maxTransactionSizeBytes)

//     return config
//   } catch (error) {
//     console.error('Failed to get protocol config:', error)
//     throw error
//   }
// }

// /**
//  * Example 7: Get reference gas price
//  */
// export async function getReferenceGasPrice() {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const gasPrice = await client.getReferenceGasPrice()

//     console.log('Reference Gas Price:', gasPrice, 'MIST')

//     return gasPrice
//   } catch (error) {
//     console.error('Failed to get gas price:', error)
//     throw error
//   }
// }

// /**
//  * Example 8: Get total transaction count
//  */
// export async function getTotalTransactionCount() {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const count = await client.getTotalTransactionBlocks()

//     console.log('Total Transaction Blocks:', count)

//     return count
//   } catch (error) {
//     console.error('Failed to get transaction count:', error)
//     throw error
//   }
// }

// /**
//  * Example 9: Get dynamic fields of an object
//  */
// export async function getDynamicFields(parentId: string) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const fields = await client.getDynamicFields({
//       parentId,
//     })

//     console.log(`Found ${fields.data.length} dynamic fields`)
//     fields.data.forEach((field, index) => {
//       console.log(`Field ${index + 1}:`, {
//         name: field.name,
//         objectType: field.objectType,
//       })
//     })

//     return fields
//   } catch (error) {
//     console.error('Failed to get dynamic fields:', error)
//     throw error
//   }
// }

// /**
//  * Example 10: Get coin metadata
//  */
// export async function getCoinMetadata(coinType: string) {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const metadata = await client.getCoinMetadata({
//       coinType,
//     })

//     if (metadata) {
//       console.log('Coin Metadata:')
//       console.log('Name:', metadata.name)
//       console.log('Symbol:', metadata.symbol)
//       console.log('Decimals:', metadata.decimals)
//       console.log('Description:', metadata.description)
//     }

//     return metadata
//   } catch (error) {
//     console.error('Failed to get coin metadata:', error)
//     throw error
//   }
// }

// /**
//  * Example 11: Get validator APY
//  */
// export async function getValidatorAPY() {
//   const client = new SuiClient({ url: getFullnodeUrl('devnet') })

//   try {
//     const validators = await client.getLatestSuiSystemState()

//     console.log('Validator System State:')
//     console.log('Active Validators:', validators.activeValidators.length)
//     console.log('Epoch:', validators.epoch)

//     return validators
//   } catch (error) {
//     console.error('Failed to get validators:', error)
//     throw error
//   }
// }

// /**
//  * Example 12: Try out all query functions
//  */
// export async function runAllQueryExamples() {
//   console.log('=== Running All Query Examples ===')

//   try {
//     // Chain info
//     await getChainIdentifier()
//     await getReferenceGasPrice()
//     await getTotalTransactionCount()
//     await getLatestCheckpoint()

//     // Get coin metadata for SUI
//     await getCoinMetadata('0x2::sui::SUI')

//     console.log('All query examples completed successfully!')
//   } catch (error) {
//     console.error('Error running examples:', error)
//   }
// }
