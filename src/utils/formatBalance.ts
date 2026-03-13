import type { Balance } from "@mysten/sui/jsonRpc";
import { MIST_PER_SUI } from "@mysten/sui/utils";

// Convert MIST to Sui
export const balance = (balance: Balance) => {
  return Number.parseInt(balance.totalBalance) / Number(MIST_PER_SUI);
};