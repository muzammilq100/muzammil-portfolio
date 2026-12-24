# The dollhouse: how its files are made

The code is in `src/guardians/` (bundled by `npm run build`), the page in `static/rooms/guardians/`.
The models, pictures and light there are made in these steps. The scripts name the folders they
were run from (`/home/claude/w/...`); change those first.

1. `room/tex.py` paints the materials, `room/build.py` builds the furnished room (`source/guardians/room.blend`),
   `room/addnoor.py` seats Noor in it. Her model: `dec.py`, `rig.py`, `sit.py`.
2. `prep.py`: joins what never moves, drops faces nobody can see, gives everything a second set of coordinates for the light.
   What may move keeps its own node: the door, toy box lid, curtains, crayons, colouring book, house fronts, winding key and others (the list `MOVE`).
3. `bake.py <day0|sun|warm> <A B C V P> <size> <samples> <folder/>`: the light, in Cycles.
   `A` walls and floor, `B` furniture, `C` outside, `V` small things (light per corner), `P` a lattice of points in the air for whatever moves.
   For new light, change the lamps in `room/light.py` or `room.blend`, then run this again. `lo/` at 512 px and 16 samples takes 4 minutes and is good enough to judge by.
4. `env.py` (what shiny things reflect), `noor.py`, `export.py <lo|hi> [--geo]`.
5. `pack.mjs <static/rooms/guardians> [light,probes,room,noor,clown,...]`: KTX2 pictures and packed meshes, for laptops and (`..._l`) phones.
6. `toys/`: the drummer elephant (`eltex`, `elephant`, `anim`), the storybook (`booktex`, `t2`), and the supplied toys slimmed down (`t1`, `t2`).

`see.py` opens the room in a test browser and takes pictures: `python3 see.py out/ 1280 720 x room noor toys`.
In the page's console, `__room.shot('door')` does the same; `?hold` stops the clock, `?lite` gives the phone version.

The light has two layers, `U.uDay` and `U.uWarm` in `src/guardians/light.js`, and a live sun, `U.uSunC`. A scene can turn
each up, down or to another colour without baking again.

## Scene one

`src/guardians/scene1.js` holds the whole scene in order (the list `BEATS`: words, timings, cameras, how much scrolling each part takes),
`sound.js` the tune and every sound, `crayon.js` the child's writing. Noor's poses and faces: `act.py`. Cake, match, lock and key, cupboard, clock: `room/props.py`.
`?look` opens the room without the story. `film.py out/ 960 540 x cake:7 choose:1` photographs moments; `play.py laptop|phone` plays it through.
The light is not baked again for scene one (cupboard, cake and key are lit live); that waits until all scenes are approved.
