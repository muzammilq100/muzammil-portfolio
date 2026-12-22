# Her room: how its files are made

The code is in `src/hardest-gift/` (bundled by `npm run build`). The models, pictures and light in
`static/rooms/hardest-gift/` are made from `source/hardest-gift/`, in four steps:

1. `furniture.py` / `gramophone.py`: get the supplied furniture ready (`ascii-fbx.mjs` first, for text-form FBX files).
2. `room.mjs`: takes furniture out of the room, simplifies and joins its meshes. `gone.mjs` keeps what was taken out, for step 3.
3. `bake.py` (Blender's `bpy` module): corrects the light maps for the furniture that went and lights the furniture that came. Where things stand: `extras.json`.
4. `assets.mjs`: KTX2 pictures and packed meshes, in two sizes (`models`, `tex`, `lm` for laptops; `..._l` for phones). Needs the `ktx` tool from KTX-Software.

Needs, besides Node: `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer sharp`, and `pip install bpy opencv-python pillow`.
