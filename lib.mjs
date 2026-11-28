// lib.mjs · Umi + Bubblegum V2 + DAS API.
// Taller04 · Día 4 · Compressed NFTs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import "dotenv/config";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { keypairIdentity } from "@metaplex-foundation/umi";
import { mplBubblegum } from "@metaplex-foundation/mpl-bubblegum";
import { dasApi } from "@metaplex-foundation/digital-asset-standard-api";

export function crearUmi() {
  // IMPORTANTE: consultar cNFTs (DAS API) requiere un RPC compatible con DAS.
  // El RPC público de Solana no lo ofrece: usa el que se indicó en el taller o un proveedor.
  const umi = createUmi(process.env.RPC_URL || "https://api.devnet.solana.com").use(mplBubblegum()).use(dasApi());
  const ruta = (process.env.KEYPAIR_PATH || path.join(os.homedir(), ".config", "solana", "id.json")).replace(/^~/, os.homedir());
  const secreto = Uint8Array.from(JSON.parse(fs.readFileSync(ruta, "utf-8")));
  umi.use(keypairIdentity(umi.eddsa.createKeypairFromSecretKey(secreto)));
  return umi;
}

const ESTADO = new URL("./estado.json", import.meta.url);
export const leerEstado = () => (fs.existsSync(ESTADO) ? JSON.parse(fs.readFileSync(ESTADO, "utf-8")) : {});
export const guardarEstado = (e) => fs.writeFileSync(ESTADO, JSON.stringify({ ...leerEstado(), ...e }, null, 2));
