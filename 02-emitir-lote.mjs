// Paso 2 · Emitir un certificado por participante (lectura de participantes.csv).
// Taller: Bubblegum V2 -> mintV2 crea una hoja nueva en el árbol.
// Formato del CSV (con encabezado): nombre,wallet
import fs from "node:fs";
import { none, publicKey } from "@metaplex-foundation/umi";
import { mintV2, parseLeafFromMintV2Transaction } from "@metaplex-foundation/mpl-bubblegum";
import { crearUmi, leerEstado, guardarEstado } from "./lib.mjs";

const umi = crearUmi();
const arbol = publicKey(leerEstado().arbol);
const URI = process.env.URI_CERTIFICADO; // JSON de metadata público (ver metadata/certificado.json)
if (!URI) throw new Error("Define URI_CERTIFICADO en .env");

const archivo = process.argv[2] || "participantes.csv";
const filas = fs.readFileSync(archivo, "utf-8").trim().split(/\r?\n/).slice(1)
  .map((l) => l.split(",").map((x) => x.trim()));

const emitidos = [];
for (const [nombre, wallet] of filas) {
  const { signature } = await mintV2(umi, {
    leafOwner: publicKey(wallet),
    merkleTree: arbol,
    metadata: {
      name: `Certificado · ${nombre}`.slice(0, 32), // el nombre admite máx. 32 caracteres
      uri: URI,
      sellerFeeBasisPoints: 0,
      collection: none(),
      creators: [],
    },
  }).sendAndConfirm(umi);

  // El identificador del activo permite consultarlo luego con la DAS API.
  let id = null;
  try { id = (await parseLeafFromMintV2Transaction(umi, signature)).id.toString(); } catch { /* ver README */ }
  emitidos.push({ nombre, wallet, id });
  console.log(`Emitido a ${nombre}`, id ? `| id: ${id}` : "");
}
guardarEstado({ emitidos });
