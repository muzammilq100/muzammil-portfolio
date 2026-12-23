import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS } from '@gltf-transform/extensions'; import { dequantize } from '@gltf-transform/functions'; import { MeshoptDecoder } from 'meshoptimizer'; import sharp from 'sharp';
const [,,a,b]=process.argv; await MeshoptDecoder.ready;
const io=new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({'meshopt.decoder':MeshoptDecoder});
const d=await io.read(a); await d.transform(dequantize());
for(const t of d.getRoot().listTextures()){ t.setImage(await sharp(Buffer.from(t.getImage())).png().toBuffer()).setMimeType('image/png'); console.log(t.getName(),t.getSize()); }
for(const e of d.getRoot().listExtensionsUsed()) if(/meshopt|webp|quant/.test(e.extensionName)) e.dispose();
await io.write(b,d);
