# Home scroll film (Blender)

The home page intro (`src/components/ScrollStory.jsx`) scrubs a 200-frame film rendered in Blender.

- `scene.py` builds the whole scene (classroom, curriculum board, companies, AI core), the camera path and the render settings.
- `post.py` adds a soft gold bloom and writes the WebP frames.

```bash
pip install bpy                                  # Blender as a Python module (5.x)
python scene.py -- still 1,52,128,200            # quick preview stills → out/
python scene.py -- anim 1 200 26                 # final frames → out/ (CPU Cycles, ~15 s/frame)
python post.py out ../../public/media/story      # → public/media/story/d (1280px) and /m (800px)
```

Camera shots and the act timings are in the `SHOTS` list; the captions are timed in `WINDOWS` in `ScrollStory.jsx`.
