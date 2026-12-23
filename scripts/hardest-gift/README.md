# Her room: how its files are made

The code is in `src/hardest-gift/` (bundled by `npm run build`). The models, pictures and light in
`static/rooms/hardest-gift/` are made from `source/hardest-gift/`, in four steps:

1. `furniture.py` / `gramophone.py`: get the supplied furniture ready (`ascii-fbx.mjs` first, for text-form FBX files).
2. `room.mjs`: takes furniture out of the room, simplifies and joins its meshes. `gone.mjs` keeps what was taken out, for step 3.
3. `bake.py` (Blender's `bpy` module): corrects the light maps for the furniture that went and lights the furniture that came. Where things stand: `extras.json`.
4. `assets.mjs`: KTX2 pictures and packed meshes, in two sizes (`models`, `tex`, `lm` for laptops; `..._l` for phones). Needs the `ktx` tool from KTX-Software.

Needs, besides Node: `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp`, and `pip install bpy opencv-python pillow`.

## The letter, the feathers and her face

- `letter-fall.c`: the sheet let go over the fire, as cloth that keeps its creases. `gcc -O3 -march=native -ffast-math letter-fall.c -o paper -lm`, then `GA=8 HX=-.03 ./paper 0.98 0.28 0.96 0.94 2.4 1 letter-fall.bin 0.88 -3.06 x` writes `models/letter-fall.bin`.
- `feathers.py` (Blender's `bpy`): the open drawer from above, the same nearer for the last shot (`hero`), the map that lets the loose barbs move (`FLOW=1`), and the robin's black feather (`quill`).
- `face/`: her face as the robin sees it. In order, in one folder with her model unpacked (`unpack.mjs`): `look.py`, `front.py`, `face.py` (the open eyes, then thirteen steps of the closing lids), `retouch.py` and `eyes.py` (they mend the parting and the corners of the eyes), and `prep.py`, which writes the pictures, `face.json` (where the lids and tears are) and `face-depth.bin`.
- `tex.sh`: any of these pictures to KTX2 in both sizes.

The finished pictures, before they were packed, are in `source/hardest-gift/pictures/`.
