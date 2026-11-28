// Paso 1 · Crear el árbol que guardará todos los certificados.
// Taller: un cNFT es una hoja; la cadena guarda solo la raíz del árbol.
// Capacidad = 2 ** maxDepth (14 -> 16.384 certificados).
import { generateSigner } from "@metaplex-foundation/umi";
import { createTreeV2 } from "@metaplex-foundation/mpl-bubblegum";
import { crearUmi, guardarEstado } from "./lib.mjs";

const umi = crearUmi();
const maxDepth = Number(process.env.TREE_DEPTH || 14);
const maxBufferSize = Number(process.env.TREE_BUFFER || 64); // (14, 64) es una combinación válida

const merkleTree = generateSigner(umi);
const builder = await createTreeV2(umi, { merkleTree, maxDepth, maxBufferSize });
await builder.sendAndConfirm(umi);

guardarEstado({ arbol: merkleTree.publicKey.toString(), capacidad: 2 ** maxDepth });
console.log("Árbol creado:", merkleTree.publicKey.toString(), "| capacidad:", 2 ** maxDepth);
