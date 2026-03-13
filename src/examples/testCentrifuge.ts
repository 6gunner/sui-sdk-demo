import Centrifuge, { AssetId, PoolId, ShareClassId } from "@centrifuge/sdk";

const centrifuge = new Centrifuge({
  environment: "testnet",
})

const provider = (window as any).ethereum;
await provider.request({ method: "eth_requestAccounts" });
centrifuge.setSigner(provider);


const poolId = new PoolId(1);
const pool = await centrifuge.pool(poolId);
const scId = ShareClassId.from(poolId, 1);

const assetId = AssetId.from(centId, 1);
const centrifugeId = 1; // Centrifuge network ID
const vault = await pool.vault(centrifugeId, scId, assetId);


