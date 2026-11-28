# certificados-a-escala

> Taller04 - Dia 4 Compressed NFTs - Certificados masivos con cNFTs

Emisión por lotes de certificados de participación como Compressed NFTs (Bubblegum V2), para talleres y ferias con muchas personas.

## Taller de origen
**Taller 04 · Día 4: Compressed NFTs** · Solana Engineering Track (WayLearn × Solana Foundation).
Guía del taller: [agrega aquí el enlace a la guía del Día 4]

## Lo visto en el taller y cómo lo uso aquí
| Visto en el taller | Cómo lo uso en este proyecto | Dónde |
|---|---|---|
| NFT tradicional vs cNFT | Un solo árbol guarda todos los certificados en vez de una cuenta por cada uno | `01-crear-arbol.mjs` |
| Árbol, hojas y pruebas | `maxDepth` define la capacidad: 2^14 = 16.384 hojas | `01-crear-arbol.mjs` |
| Bubblegum V2 | `createTreeV2` crea el árbol y `mintV2` emite cada certificado | `02-emitir-lote.mjs` |
| DAS API | `getAsset` y `getAssetsByOwner` consultan certificados por ID o dueño | `03-consultar.mjs` |

## Del taller a la idea
En el taller aprendimos que emitir miles de NFTs uno a uno es caro. Un taller o una feria necesita certificar a todas las personas sin que el costo sea una barrera, así que uso un árbol por evento y leo una lista de participantes.

## Requisitos
- Node.js 18+
- Wallet de devnet con SOL
- Un RPC compatible con la DAS API (el público de Solana no la ofrece)
- Metadata JSON e imagen en una URL pública

## Paso a paso
1. **Instalar dependencias**
   ```bash
   npm install
   ```
2. **Configurar el entorno**
   ```bash
   cp .env.example .env
   # RPC_URL debe ser compatible con DAS
   ```
3. **Preparar participantes**
   ```bash
   cp participantes.example.csv participantes.csv
   # nombre,wallet
   ```
4. **Crear el árbol**
   ```bash
   npm run arbol
   ```
5. **Emitir el lote**
   ```bash
   npm run lote
   ```
6. **Consultar certificados**
   ```bash
   npm run consultar -- <ID_DEL_ACTIVO>
   npm run consultar -- dueno <WALLET>
   ```

## Estructura
```
lib.mjs                   # Umi + Bubblegum + DAS
01-crear-arbol.mjs
02-emitir-lote.mjs
03-consultar.mjs
participantes.example.csv
metadata/
```

## Resultado
- Captura o demo: _agrega aquí tu captura_
- Transacciones o direcciones en el explorador (devnet): _agrega aquí los enlaces_
- Qué funcionó: _…_
- Qué sigue: Un formulario que reciba la wallet de cada participante y genere el CSV.

## Preguntas para revisar (taller ↔ proyecto)
- [ ] ¿Cuántos certificados caben si `maxDepth` es 10?
- [ ] ¿Por qué el `name` se recorta a 32 caracteres?
- [ ] ¿Qué cambia entre consultar con DAS y leer una cuenta normal?
- [ ] Probado en Devnet de principio a fin

## Notas
- Solo Devnet: no uses claves ni fondos reales. Nunca subas tu `keypair` ni tu `.env` (están en `.gitignore`).
- Las versiones de paquetes y comandos se escribieron a partir del temario del taller; si algo cambió, revisa la guía y ajusta.
- Proyecto de aprendizaje: JavaScript (Node).
