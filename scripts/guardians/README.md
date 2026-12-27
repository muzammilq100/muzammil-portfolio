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
`?look` opens the room without the story. `film.py out/ 960 540 x cake:7 choose:1` photographs moments; `play.py laptop|phone <toy>` plays it through.
The light is not baked again for scene one (cupboard, cake and key are lit live); that waits until all scenes are approved. In the baked pictures only the shadows of things no longer standing there (old key on the table, things on the desk, the first crayon) were painted out. Noor's closed hand round a crayon is the shape key `Grip` (`grip.py`). `sq.py` takes stills at given moments, `seen.py` checks she is out of the picture when she changes place.

## The hand and the playing

The visitor's hand is the scanned hand of The Hardest Gift. `hand/solve*.py` find finger bends for every width of pinch (`src/guardians/grips.json`),
`hand/sleeve.py` and `hand.mjs` give it a cuff. In the code a hold is `hold(at, axis, aim, elbow, width)`: where, thumb to finger, the way the finger ends point, the way back to the elbow.
`touch.py 'lite&wide' <toy> play:0..1/16` measures whether the hand, a toy or Noor passes through anything, and how near things are to the camera (`lite` alone: the phone's two shelves).
With `--dump` it writes the moment to a file, and `hand/search.py` tries thousands of holds there and names those that touch nothing.
The key is three Dobermans traced from the painting (`room/dogkey.py`). Jointed clown and monkey: `toys/rig2.py`; the book with figures that stand up: `toys/booktex.py`, `toys/book2.py`; the train: `toys/train2.py`.

## Scene two (fifteen)
`src/guardians/scene2.js`. Open it straight away with `?scene=2&toy=clown|elephant|train|monkey|book`. Noor at fifteen: `dec.py 15` → `hair.py` (no cap, only the band) → `rig15.py` → `act15.py export`. Candles, charcoal, sketchbook, computer, books: `room2/props2.py`. The charcoal drawings are made from the painting and from pictures of the room itself: `room2/charcoal.py`. The light is not baked again: the baked shadows are scene one's.

The clown and elephant of scene two are the supplied `clown15.glb` and `elephant15.glb` with their own clips (`src/guardians/toys15.js` shows them at any moment and holds the head on the camera). `toys15/`: `a.py` finds the clown's parts, `cl.py` lays the collar over the shoulders, `cl2.py` checks where his hands touch him, `build.py` writes the file. The elephant's plates are pushed the last millimetres together at each strike.

The monkey of scene two is the supplied `monkey15.glb`; `monkey15/grin.py` adds his shapes Grin and Long, `src/guardians/monkey15.js` moves him. The words are in Cinzel and come letter by letter (`spell` in the page).

## Scene three (twenty-two)

`src/guardians/scene3.js`. Open it with `?scene=3&toy=clown|elephant|train|monkey|book`. Noor at 22: `noor22/` (`rig22`, `act22`, `icp22`, `col22`). Easel, painting, phone, flowers, her drawing, and the train and storybook of scenes two and three: `room3/`.

### Her faces at twenty-two

`face22/f.py`, from the Facial Action Coding System: Smile (6+12), Painted (12 alone), Sad (1+4+15+17), Fright, Down. Her mouth and eyes are 4 mm off the middle of the model (`XC`). `face22.mjs dump`, `imp.py`, `mk.py`, `face22.mjs write` puts them into the packed file.
Black paint on the walls: `room3/mania.py` -> `mania.ktx2`, drawn in `tearable()` in `room.js`. In both3 his eyes light, and lightning follows (`lightEyes`, `strike` in `scene3.js`).

## Checks

A page opened with `?hold` stands still. `pictures.py` takes pictures of chosen moments (`S=1|2|3`), `touch.py` measures what passes through what, `playf.py laptop|phone <toy> <scene>` plays everything to the end.
On the bed in scene one everything is written as if she sat square to the room; three frames (`rigs` in `scene1.js`) turn it into the corner. Her laughs, the knock and the blow are recordings he supplied, cut by `sounds.py`. At twenty-two the wallpaper tears are the list `TEARS` in `room.js`, and the unmade bed, hanging paper and drawn curtains are `decay()` in `scene3.js`. The clock: `room/clocks.py`.

## The years outside

`src/guardians/weather.js`: `age` is 0 in scene one, .4 in scene two, 1 from scene three; `weathered()` peels the paint, `overgrown()` adds the dead rose, leaves, fallen shingles and webs. `moon` is a little cold light on the shut house.
The two halves of the front were modelled open: what is put on them is placed in a group turned back by 104 degrees.
Her pictures at twenty-two are his own paintings: `hers1`..`hers6` and `painting22` (the easel). `fx.laugh(v)`, called every picture, plays his laugh recordings whole and lowers the music; `laughlong.py` made them.

## The monkey's story, and scene four with him

One thread: he counts. Three at seven (`PLAY.monkey.words`), ten at fifteen, 5477 to 5481 at twenty-two (`COUNT22` in `scene3.js`), 8397 to 8401 at thirty: one for every day since she was seven. When the counting is over he comes looking.
- `src/guardians/scene4ape.js`: dark4 open4 hands4 count4 ready4 seek4 scream4 cry4, then ask4 choose4 and give4 or free4, back4 last4 from `scene4.js` with what is his put in (`MONKEY`, `K4`). From count4 to scream4 the picture is what Noor sees.
- Him: `monkey30/sculpt.py` works him out as a distance field on the bones of the big clown (so `makeScary` and the clips serve both), with teeth, nails and fur as thin blades; `monkey30/pack.mjs` packs him (`coarse` for phones). He has no pictures: his skin is `src/guardians/ape30.js`. He faces along his yaw, but his hips are about .7 behind the place he is given.
- `shut` (his hands over a face), `bend` (bent until his eyes are at a height), `plant` (a foot on the floor), `climb` (hand over hand along the ceiling), `own` (over his own eyes), `beside` (behind her at the door), `toy` (the small one covers the child's eyes).
- His voice: `monkey30/whisper.py`, a public domain voice with the throat taken out; `fx.whisper(name, loudness, where)`, fetched by `fx.counting()` when he is chosen.
- `uShut` in `actors30.js`: the marks of his fingers on her face.
- Checks: `check4/whole.py monkey open|give` plays everything from the first picture, `flow.py open|give|time monkey`, `hit30.py hands4@9 ...` his hands against her, `TOY=monkey hear.py`.

## Scene four (thirty, the clown)

Open it with `?scene=4` (the clown) or `?scene=4&toy=monkey`. The clown and the monkey have a scene four; the other toys stop after scene three. Its files are asked for once the toy is chosen (`story.picked` in `room.js`). If its files do not arrive, the story ends after scene three.
- `src/guardians/scene4.js`: the moments, in order: dark4 open4 hands4 laugh4 stop4 cry4 ask4 choose4, then give4 or free4, then back4 last4. Ten seconds to choose; when they run out he chooses, and it is give4.
- `actors30.js`: Noor at thirty (`makeDoll`), the scary clown (`makeScary`), her daughter (`makeChild`), the lamps of the dark (`night`, `LAMPS`; also what lights the child in the corridor).
- `storm.js`: rain, lightning, four leaks, the bowl, the water on the floor. `corridor.js`: what is outside the door, only there while the door is open.
- Who knocks is a secret: at the door there are only three knocks, no words. `WHOLE` ("Happy 30th Birthday, Mama.") is said once, when she is seen.
- Nobody jumps. The clown has one size (`CR`) and named places (`BACK`, `NEAR`, `HIM`), she too (`SEAT`, `HANG`, `MID`); `follow(secs, who)` carries camera and clown, bone by bone, out of the last picture into the next. `check4/flow.py open|give` plays a road and lists everything that moves faster than it could; what is left is the scream, and cuts of the camera at the door.
- Her canvases are painted over in black: `room3/black.py` -> `hers1b`..`hers6b`, `painting22b`; `blackened()` puts them up.
- `finale.js`: the ending. Six measures are a metre (`M`). `around(k)` in scene4.js turns the camera from behind her to before her; the lamp in the house dies on the way and everything but her is hidden (`clear`). `last(t)`: a lamp comes on over the painting and the camera goes back until all of it is seen. The wall has its own measure in metres, `at(u, y, w)`: right, up, out of the wall. The gilded frame is worked out point by point (`carve`), the silk on the wall is `room3/damask.py`. The key lamp throws shadows (`SHADE` in `actors30.js`). She is still the doll in the pose `chair`, standing in for the lifelike woman he is making; `skirtOf` lets her skirt down. (The Dobermans were taken out on 27 December; they are in the history before that.)
- Recordings (all CC0, `cut30.py`): laughlong30, sobs30, weep30, clown30_1..3, thunder30. The rain steps back (`aside` in `sound.js`) while a voice is heard. `check4/hear.py` records what the page plays and measures it.

How it was made: Noor at thirty `noor30/` (`rig30`, `act30`, `col30`). The daughter is the doll of scene one, unchanged as a file: `girl7/` paints her clothes (`unpack.mjs`, `look.py`, `paint.py` -> `girl7.ktx2`), and `makeChild` makes her thinner, tears the hem and lets the hair out. The clown: `clown30/`.
Checks: `check4/`: `chrome.sh` starts a browser, `q.py open 'scene=4&nodof'`, `q.py shot name choose4@4 ...` (`SIZE=390x844`, `scene=4&lite` for the phone), `hit2.py` the clown against her, `e2e.js` all three roads.
