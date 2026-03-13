import { getFaucetHost, requestSuiFromFaucetV2 } from '@mysten/sui/faucet';
import { SuiGrpcClient } from '@mysten/sui/grpc';
import { MIST_PER_SUI } from '@mysten/sui/utils';

// replace <YOUR_SUI_ADDRESS> with your actual address, which is in the form 0x123...
const MY_ADDRESS = '0xea3b3cea4154e884fd341148b117c4d6985a17f7a44ef86c627c326e35f2d191';

// create a new SuiGrpcClient object pointing to the network you want to use
const suiClient = new SuiGrpcClient({
  network: 'devnet',
  baseUrl: 'https://fullnode.devnet.sui.io:443',
});


await requestSuiFromFaucetV2({
  // use getFaucetHost to make sure you're using correct faucet address
  // you can also just use the address (see Sui TypeScript SDK Quick Start for values)
  host: getFaucetHost('devnet'),
  recipient: MY_ADDRESS,
});