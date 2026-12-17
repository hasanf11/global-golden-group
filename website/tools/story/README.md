# Home scroll film (Blender)

The home page intro (`src/components/ScrollStory.jsx`) scrubs a 300-frame film rendered in Blender.
Frames live in `public/media/story2/d` (1920px) and `public/media/story2/m` (960px).

- `fonts.py` converts the site's variable web fonts (Fraunces wght 380, Manrope wght 700) to static TTFs for the board text.
- `scene.py` builds the whole scene in code: the classroom (glass walls with gold mullions, ring pendants,
  taupe rug, plants, laptops with dashboards, mixed faceless participants and the presenter), the
  curriculum board, the 12 company towers with streets, trees and the roof network, the AI core with
  orbiting data cubes and floor ring, and the gold dust. It also holds the camera path (`SHOTS`) and the render settings.
- `post.py` adds a soft gold bloom and writes the WebP frames.

Acts (frame numbers): establishing 1–30 · classroom 30–90 · board 90–150 (tiles 100–140) ·
companies 150–215 (towers rise 168–200, network 196–214) · AI 215–265 (core 214–232, beams 232–254) ·
finale pull-back 265–300.

```bash
pip install fonttools brotli pillow numpy
python fonts.py                                              # → out/fonts/*.ttf
BLENDER="C:/Program Files/Blender Foundation/Blender 5.3/blender.exe"
"$BLENDER" -b -P scene.py -- still 1,70,136,206,246,300 192  # preview stills → out/
"$BLENDER" -b -P scene.py -- anim 1 300 192                  # final frames → out/f_###.png (GPU, ~10 s/frame on an RTX 4050)
python post.py out ../../public/media/story2                 # → story2/d (1920px, q70) and story2/m (960px)
```

Render: Cycles on the GPU (OptiX), 1920×1080, f/8 so almost nothing is blurred, OptiX denoise with
albedo + normal passes, Khronos PBR Neutral view transform (keeps the amber gold from washing to white).
The camera uses a small lens shift so the subject sits right of centre, clear of the captions.

When frames change, put them in a new folder (`story3`, …) and update `SRC` in `ScrollStory.jsx`:
the live site caches images for a year. Captions are timed in `WINDOWS` with `at(frame)`.
