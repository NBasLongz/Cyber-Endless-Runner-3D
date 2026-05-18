# Cyber Endless Runner 3D

Three.js/WebGL endless runner project upgraded from `threejs-endless-runner` for a Computer Graphics assignment.

## Highlights

- Three-lane endless runner with jump, dodge, coins, combo, score, high score, pause and restart.
- Cyber city scene with moving road texture, looped road segments, city props, fog, bloom, real shadow mapping and responsive HUD.
- Procedural mascot runner built from basic geometry, with run, jump, lane-lean, landing animation, backpack jets and strong silhouette.
- City depth props: skyline, emissive windows, neon billboards, hologram boards, street lamps and cyber trees.
- Collectibles include coins, energy orbs and shield items.
- Obstacle and coin pooling so gameplay objects do not grow without limit.
- GLB/GLTF model loading with `GLTFLoader`; Draco is not enabled by default.
- Demo Gallery for the graphics checklist: box, sphere, cone, cylinder, wheel, teapot glTF model and player GLB model.
- Perspective camera demo via dat.GUI when opening the app with `#debug`.
- Affine transform demo in Gallery mode: translate, rotate and scale selected objects.
- Texture mapping demo with bitmap upload applied to the selected gallery object.

## Run

```bash
npm install
npm run build
python -m http.server 5173 --bind 127.0.0.1
```

Open:

```text
http://127.0.0.1:5173
```

Open with camera/light/debug GUI:

```text
http://127.0.0.1:5173/#debug
```

Open directly in running mode for quick visual testing:

```text
http://127.0.0.1:5173/#play
```

## Controls

- `A/D` or `Left/Right`: change lane.
- `Space` or `Up`: jump.
- `P` or `Esc`: pause/resume.
- `G`: open/close Demo Gallery.
- Mobile: swipe left/right/up or use the touch buttons.

Demo Gallery:

- `[` and `]`: select previous/next object.
- Arrow keys: translate selected object.
- `PageUp/PageDown`: move selected object on Y.
- `R`: rotate selected object.
- `+/-`: scale selected object.

## Graphics Checklist

- Basic geometry: box, sphere, cone, cylinder.
- Wheel object.
- Teapot loaded from a glTF file.
- GLB model loading for player and obstacle.
- Perspective camera with editable `x`, `y`, `z`, `fov`, `near`, `far` in debug GUI.
- Affine transforms: translation, rotation and scaling.
- Keyboard, touch and GUI controls.
- Ambient, directional and point lights.
- Shadow mapping using `castShadow` and `receiveShadow`.
- Texture mapping with procedural road texture and user bitmap upload.
- Realtime animation: runner animation, jumping, moving obstacles, spinning coins, rolling wheels and scrolling city.
