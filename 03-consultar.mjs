// Paso 3 · Consultar certificados con la DAS API.
// Uso: node 03-consultar.mjs <ID_DEL_ACTIVO>      (un certificado)
//      node 03-consultar.mjs dueno <WALLET>        (todos los de una persona)
import { publicKey } from "@metaplex-foundation/umi";
import { crearUmi } from "./lib.mjs";

const umi = crearUmi();
const [a, b] = process.argv.slice(2);
if (a === "dueno") {
  const r = await umi.rpc.getAssetsByOwner({ owner: publicKey(b) });
  r.items.forEach((x) => console.log(x.id, "|", x.content.metadata.name));
} else {
  const x = await umi.rpc.getAsset(publicKey(a));
  console.log("Nombre:", x.content.metadata.name);
  console.log("Dueño :", x.ownership.owner);
  console.log("Comprimido:", x.compression.compressed);
}
