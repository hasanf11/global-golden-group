# Convert the site's variable web fonts to static TTFs for the Blender board text.
#   python fonts.py   -> out/fonts/Fraunces-380.ttf, out/fonts/Manrope-700.ttf
import os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

HERE = os.path.dirname(os.path.abspath(__file__))
NM = os.path.join(HERE, '..', '..', 'node_modules', '@fontsource-variable')
OUT = os.path.join(HERE, 'out', 'fonts')
os.makedirs(OUT, exist_ok=True)

for fam, file, axes, name in [
    ('fraunces', 'fraunces-latin-wght-normal.woff2', {'wght': 380}, 'Fraunces-380.ttf'),
    ('manrope', 'manrope-latin-wght-normal.woff2', {'wght': 700}, 'Manrope-700.ttf'),
]:
    f = TTFont(os.path.join(NM, fam, 'files', file))
    f.flavor = None
    present = {a.axisTag for a in f['fvar'].axes}
    static = instantiateVariableFont(f, {k: v for k, v in axes.items() if k in present} |
                                     {a.axisTag: a.defaultValue for a in f['fvar'].axes if a.axisTag not in axes})
    static.save(os.path.join(OUT, name))
    print('wrote', name)
