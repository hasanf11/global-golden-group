# Global Golden Group — home scroll film (300 frames), built entirely in code with bpy.
#
# Command line (Blender 5.x, GPU):
#   blender -b -P scene.py -- still 1,60,120,200,250,300 [samples] [pct]   -> out/still_###.png
#   blender -b -P scene.py -- anim 1 300 [samples]                          -> out/f_###.png
#   blender -b -P scene.py -- save                                          -> out/ggg_scene.blend
# Inside a running Blender (e.g. over the MCP socket):
#   exec(open(path).read(), {'__name__': '__main__', '__file__': path, 'SCENE_MODE': 'build'})
# Fonts: run `python fonts.py` first (writes out/fonts/*.ttf from the site's web fonts).
import bpy, bmesh, math, sys, os, random
from mathutils import Vector, Matrix

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, 'out')
FONTS = os.path.join(OUT, 'fonts')
FRAMES = 300

if 'SCENE_MODE' in globals():
    args = [globals()['SCENE_MODE']]
else:
    args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['build']
MODE = args[0]
random.seed(7)

# ---------------- clean slate (without a factory reset, so add-ons stay alive) ----------------
S = bpy.context.scene
for coll in (bpy.data.objects, bpy.data.meshes, bpy.data.curves, bpy.data.materials, bpy.data.lights,
             bpy.data.cameras, bpy.data.images, bpy.data.fonts, bpy.data.worlds, bpy.data.actions):
    if len(coll): bpy.data.batch_remove(list(coll))
for c in list(S.collection.children): bpy.data.collections.remove(c)
S.frame_start, S.frame_end = 1, FRAMES
S.frame_set(1)

def bsdf(m): return next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')

# ---------------- materials ----------------
def mat(name, color, rough=0.5, metal=0.0, emit=None, strength=0.0, coat=0.0, transmission=0.0, spec=None, ior=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = bsdf(m)
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat: b.inputs['Coat Weight'].default_value = coat
    if transmission: b.inputs['Transmission Weight'].default_value = transmission
    if spec is not None: b.inputs['Specular IOR Level'].default_value = spec
    if ior is not None: b.inputs['IOR'].default_value = ior
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = strength
    return m

def key_emission(m, pairs):
    b = bsdf(m)
    for f, v in pairs:
        b.inputs['Emission Strength'].default_value = v
        b.inputs['Emission Strength'].keyframe_insert('default_value', frame=f)

def smooth_keys(idblock):
    ad = idblock.animation_data
    if not ad or not ad.action: return
    for fc in getattr(ad.action, 'fcurves', []):
        for k in fc.keyframe_points: k.interpolation = 'BEZIER'; k.easing = 'AUTO'

IVORY = mat('ivory', (0.86, 0.82, 0.75), 0.38)
IVORY2 = mat('ivory2', (0.58, 0.545, 0.49), 0.5)
WHITE = mat('white', (0.92, 0.91, 0.88), 0.55)
CREAM = mat('cream', (0.85, 0.77, 0.62), 0.6)
BEIGE = mat('beige', (0.66, 0.55, 0.42), 0.65)
BLACK = mat('abaya', (0.018, 0.017, 0.017), 0.55, spec=0.35)
NAVY = mat('navy', (0.022, 0.035, 0.075), 0.55)
HAIR = mat('hair', (0.03, 0.022, 0.018), 0.6)
SKIN = mat('skin', (0.58, 0.40, 0.29), 0.55)
CHAR = mat('charcoal', (0.035, 0.032, 0.03), 0.45)
GOLD = mat('gold', (1.0, 0.72, 0.32), 0.2, 1.0)
GOLDM = mat('goldmatte', (0.9, 0.64, 0.3), 0.38, 1.0)
TAUPE = mat('rug', (0.10, 0.082, 0.068), 0.95, spec=0.2)
FLOOR = mat('floor', (0.006, 0.0055, 0.005), 0.85, spec=0.18)
def _floor_grain(m):  # a faint stone grain so the denoiser has detail to hold on to (no blotches)
    nt = m.node_tree; nz = nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value = 3.0
    nz.inputs['Detail'].default_value = 8
    ramp = nt.nodes.new('ShaderNodeMapRange'); ramp.inputs['To Min'].default_value = 0.6; ramp.inputs['To Max'].default_value = 0.9
    nt.links.new(nz.outputs['Fac'], ramp.inputs['Value']); nt.links.new(ramp.outputs['Result'], bsdf(m).inputs['Roughness'])
    mx = nt.nodes.new('ShaderNodeMix'); mx.data_type = 'RGBA'; mx.inputs['A'].default_value = (0.004, 0.0037, 0.0034, 1); mx.inputs['B'].default_value = (0.009, 0.008, 0.007, 1)
    nt.links.new(nz.outputs['Fac'], mx.inputs['Factor']); nt.links.new(mx.outputs['Result'], bsdf(m).inputs['Base Color'])
_floor_grain(FLOOR)
BOARD = mat('boardglass', (0.006, 0.0055, 0.005), 0.6, spec=0.06)
PAPER = mat('paper', (0.95, 0.94, 0.9), 0.7)
LEAF = mat('leaf', (0.07, 0.12, 0.06), 0.55)
TRUNK = mat('trunk', (0.12, 0.08, 0.05), 0.7)
POT = mat('pot', (0.06, 0.055, 0.05), 0.35)
BOTTLE = mat('bottle', (0.9, 0.95, 1.0), 0.04, transmission=1.0, ior=1.33)
WALLGLASS = mat('wallglass', (0.92, 0.9, 0.86), 0.03, transmission=1.0, ior=1.2, spec=0.4)
SHELL = mat('shell', (0.95, 0.9, 0.8), 0.05, transmission=1.0)
STREET = mat('street', (1.0, 0.75, 0.35), 0.3, 0.6, emit=(1.0, 0.68, 0.3), strength=0)
key_emission(STREET, [(1, 0.0), (160, 0.0), (180, 3.5), (FRAMES, 3.5)])
LAMP = mat('lamp', (1.0, 0.85, 0.6), 0.3, emit=(1.0, 0.8, 0.52), strength=6)
CORE = mat('core', (1, 0.7, 0.35), 0.2, emit=(1.0, 0.5, 0.14), strength=0)
key_emission(CORE, [(1, 0.0), (214, 0.0), (232, 4.0), (FRAMES, 3.6)])
BEAM = mat('beam', (1, 0.7, 0.3), 0.3, emit=(1.0, 0.55, 0.15), strength=3.0)
NET = mat('network', (1, 0.75, 0.35), 0.3, emit=(1.0, 0.62, 0.22), strength=3.0)
CUBE = mat('datacube', (1, 0.75, 0.4), 0.25, 0.5, emit=(1.0, 0.66, 0.28), strength=0)
key_emission(CUBE, [(1, 0.0), (220, 0.0), (236, 3.0), (FRAMES, 3.0)])
FLOORRING = mat('floorring', (1, 0.7, 0.3), 0.3, emit=(1.0, 0.6, 0.22), strength=0)
key_emission(FLOORRING, [(1, 0.0), (218, 0.0), (236, 5.0), (FRAMES, 4.0)])
DUST = mat('dust', (1, 0.8, 0.5), 0.3, emit=(1.0, 0.72, 0.38), strength=0)
key_emission(DUST, [(1, 0.0), (236, 0.0), (270, 9.0), (FRAMES, 9.0)])
for f, v in [(1, 0.0), (236, 0.0), (262, 1.0)]:  # invisible until the finale
    bsdf(DUST).inputs['Alpha'].default_value = v; bsdf(DUST).inputs['Alpha'].keyframe_insert('default_value', frame=f)

# laptop screen: a small dark dashboard drawn into an image (bars, line chart, KPI tiles)
def ui_image(name, seed):
    import numpy as np
    rng = np.random.default_rng(seed)
    W, H = 320, 200
    a = np.zeros((H, W, 4), np.float32); a[..., :3] = (0.025, 0.022, 0.02); a[..., 3] = 1
    gold = np.array([1.0, 0.7, 0.3]); ivory = np.array([0.9, 0.85, 0.75])
    a[H - 18:H - 12, 12:120, :3] = ivory * 0.8          # title bar (rows are bottom-up)
    for k in range(3):                                   # KPI tiles
        x0 = 12 + k * 100; a[H - 60:H - 28, x0:x0 + 90, :3] = (0.08, 0.07, 0.06)
        a[H - 40:H - 34, x0 + 8:x0 + 8 + int(rng.integers(30, 70)), :3] = gold
    for k in range(9):                                   # bar chart
        h = int(rng.integers(20, 85)); x0 = 14 + k * 16
        a[14:14 + h, x0:x0 + 10, :3] = gold * (0.55 + 0.45 * (k % 3 == 2))
    pts = np.cumsum(rng.normal(1.6, 3.5, 140)) + 30       # line chart
    for i in range(140):
        y = int(np.clip(pts[i], 8, 110)) + 12; x = 168 + i
        a[y:y + 3, x:x + 2, :3] = ivory
    img = bpy.data.images.new(name, W, H); img.pixels.foreach_set(a.ravel()); img.pack()
    return img

def screen_mat(i):
    m = mat(f'screen{i}', (0.02, 0.02, 0.02), 0.15)
    nt = m.node_tree; b = bsdf(m)
    tex = nt.nodes.new('ShaderNodeTexImage'); tex.image = ui_image(f'ui{i}', i); tex.interpolation = 'Closest'
    uv = nt.nodes.new('ShaderNodeTexCoord'); nt.links.new(uv.outputs['Generated'], tex.inputs['Vector'])
    nt.links.new(tex.outputs['Color'], b.inputs['Emission Color'])
    b.inputs['Emission Strength'].default_value = 2.2
    return m
SCREENS = [screen_mat(i) for i in range(4)]

# towers: ivory with a world-space grid of warm windows that light up as the city grows
def building_mat(name, base, win_on, glass=False):
    m = mat(name, base, 0.18 if glass else 0.4, 0.0, spec=0.6 if glass else 0.5)
    nt = m.node_tree; n = nt.nodes; l = nt.links; b = bsdf(m)
    geo = n.new('ShaderNodeNewGeometry'); sep = n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Position'], sep.inputs[0])
    def op(kind, a, bb=None, v=None):
        x = n.new('ShaderNodeMath'); x.operation = kind
        l.new(a, x.inputs[0])
        if bb is not None: l.new(bb, x.inputs[1])
        if v is not None: x.inputs[1].default_value = v
        return x.outputs[0]
    u = op('ADD', sep.outputs['X'], sep.outputs['Y'])
    col = op('LESS_THAN', op('FRACT', op('MULTIPLY', u, v=3.4)), v=0.55 if not glass else 0.85)
    row = op('LESS_THAN', op('FRACT', op('MULTIPLY', sep.outputs['Z'], v=3.2)), v=0.42 if not glass else 0.12)
    win = op('MULTIPLY', col, row)
    nz = n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Normal'], nz.inputs[0])
    win = op('MULTIPLY', win, op('LESS_THAN', op('ABSOLUTE', nz.outputs['Z']), v=0.5))
    st = n.new('ShaderNodeMath'); st.operation = 'MULTIPLY'; l.new(win, st.inputs[0])
    for f, v in win_on:
        st.inputs[1].default_value = v; st.inputs[1].keyframe_insert('default_value', frame=f)
    b.inputs['Emission Color'].default_value = (1.0, 0.55, 0.18, 1)
    l.new(st.outputs[0], b.inputs['Emission Strength'])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    l.new(win, mix.inputs['Factor'])
    mix.inputs['A'].default_value = (*base, 1); mix.inputs['B'].default_value = (0.05, 0.045, 0.04, 1)
    l.new(mix.outputs['Result'], b.inputs['Base Color'])
    return m
BUILD = building_mat('building', (0.86, 0.81, 0.72), [(1, 0), (176, 0), (204, 2.6), (FRAMES, 2.6)])
DARKG = building_mat('darkglass', (0.02, 0.019, 0.018), [(1, 0), (180, 0), (208, 3.2), (FRAMES, 3.2)], glass=True)

# ---------------- geometry helpers ----------------
def active(): return bpy.context.view_layer.objects.active

def finish(o, m, bevel=0.0, smooth=False, seg=3):
    if m: o.data.materials.append(m)
    if bevel:
        md = o.modifiers.new('bev', 'BEVEL'); md.width = bevel; md.segments = seg; md.limit_method = 'ANGLE'
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    return o

def box(loc, size, m, bevel=0.03, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = active(); o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return finish(o, m, bevel)

def cyl(loc, r, h, m, verts=48, rot=(0, 0, 0), bevel=0.0, r2=None):
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc, rotation=rot)
    else:
        bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r, radius2=r2, depth=h, location=loc, rotation=rot)
    return finish(active(), m, bevel, smooth=True)

def sph(loc, r, m, scale=(1, 1, 1), rot=(0, 0, 0), seg=32):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=seg // 2, radius=r, location=loc, rotation=rot)
    o = active(); o.scale = scale
    return finish(o, m, smooth=True)

def limb(a, b, r1, m, r2=None, joints=True):
    """Tapered limb between points a and b (cone + sphere caps)."""
    a, b = Vector(a), Vector(b); d = b - a; r2 = r1 if r2 is None else r2
    bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=r1, radius2=r2, depth=d.length, location=(a + b) / 2)
    o = active(); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y')
    finish(o, m, smooth=True)
    if joints: sph(a, r1, m, seg=20); sph(b, r2, m, seg=20)
    return o

def curve(points, m, depth, name, f_from=None, f_to=None, handle='AUTO'):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = depth; cu.bevel_resolution = 4
    cu.resolution_u = 24
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(points) - 1)
    for p, co in zip(sp.bezier_points, points):
        p.co = co; p.handle_left_type = p.handle_right_type = handle
    o = bpy.data.objects.new(name, cu); S.collection.objects.link(o); o.data.materials.append(m)
    if f_from is not None:
        cu.bevel_factor_end = 0.0; cu.keyframe_insert('bevel_factor_end', frame=1); cu.keyframe_insert('bevel_factor_end', frame=f_from)
        cu.bevel_factor_end = 1.0; cu.keyframe_insert('bevel_factor_end', frame=f_to)
    return o

def text(body, font, size, loc, m, rot=(math.pi / 2, 0, 0), align='CENTER', spacing=1.0, extrude=0.0):
    cu = bpy.data.curves.new('txt', 'FONT'); cu.body = body; cu.font = font; cu.size = size
    cu.align_x = align; cu.align_y = 'CENTER'; cu.space_character = spacing; cu.extrude = extrude
    o = bpy.data.objects.new('txt_' + body[:12], cu); S.collection.objects.link(o)
    o.location = loc; o.rotation_euler = rot; o.data.materials.append(m)
    return o

def grow(o, f0, f1):
    """Scale an object up from nothing (keyframed, eased)."""
    s = tuple(o.scale)
    o.scale = (0, 0, 0); o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=f0)
    o.scale = s; o.keyframe_insert('scale', frame=f1)

# local → world helper for things built facing +Y
def frame_at(x, y, face):
    c, s = math.cos(face), math.sin(face)
    return lambda dx, dy, z: (x + dx * c - dy * s, y + dx * s + dy * c, z)

def font(name):
    p = os.path.join(FONTS, name)
    return bpy.data.fonts.load(p) if os.path.exists(p) else None
F_TITLE = font('Fraunces-380.ttf')
F_CAPS = font('Manrope-700.ttf')

# ---------------- world & floor ----------------
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
wn = w.node_tree.nodes; wl = w.node_tree.links
bg = next(n for n in wn if n.type == 'BACKGROUND'); bg.inputs['Color'].default_value = (0.010, 0.0085, 0.007, 1)
studio = wn.new('ShaderNodeBackground'); studio.inputs['Color'].default_value = (0.55, 0.48, 0.4, 1); studio.inputs['Strength'].default_value = 0.18
lp = wn.new('ShaderNodeLightPath'); mx = wn.new('ShaderNodeMixShader')
wl.new(lp.outputs['Is Glossy Ray'], mx.inputs['Fac'])
wl.new(bg.outputs['Background'], mx.inputs[1]); wl.new(studio.outputs['Background'], mx.inputs[2])
wl.new(mx.outputs['Shader'], next(n for n in wn if n.type == 'OUTPUT_WORLD').inputs['Surface'])

bpy.ops.mesh.primitive_plane_add(size=3000, location=(0, 0, -0.32)); finish(active(), FLOOR)

# =====================================================================
# CLASSROOM
# =====================================================================
box((0, 0, -0.17), (12, 13, 0.3), IVORY2, 0.08)
box((0, 0, -0.33), (12.3, 13.3, 0.04), GOLD, 0.01)
box((0, -1.35, 0.0), (9.4, 8.6, 0.02), TAUPE, 0.01)            # rug under the tables
for dy in (-5.62, 2.92):
    box((0, dy, 0.012), (9.4, 0.03, 0.006), GOLDM, 0)

# glass walls with gold mullions (back and right)
WALL_H = 3.4
def glass_wall(a, b, n):
    a, b = Vector(a), Vector(b); d = b - a; L = d.length; ang = math.atan2(d.y, d.x)
    mid = (a + b) / 2
    box((mid.x, mid.y, WALL_H / 2), (L, 0.025, WALL_H), WALLGLASS, 0, rot=(0, 0, ang))
    for k in range(n + 1):
        p = a + d * (k / n)
        box((p.x, p.y, WALL_H / 2), (0.05, 0.07, WALL_H), GOLD, 0.008, rot=(0, 0, ang))
    for z in (0.03, WALL_H, 1.05):
        box((mid.x, mid.y, z), (L, 0.07, 0.045 if z != 1.05 else 0.025), GOLD, 0.008, rot=(0, 0, ang))
glass_wall((-5.9, 6.3), (5.9, 6.3), 8)
glass_wall((5.9, 6.3), (5.9, -6.3), 8)

# the board
box((0, 4.6, 1.95), (6.2, 0.16, 3.0), BOARD, 0.06)
box((0, 4.56, 0.42), (6.4, 0.3, 0.06), GOLD, 0.02)
for x in (-3.08, 3.08): box((x, 4.62, 1.95), (0.07, 0.2, 3.08), GOLD, 0.02)
box((0, 4.62, 3.47), (6.23, 0.2, 0.05), GOLD, 0.015)

y = 4.505  # board face
HEAD_M = mat('boardhead', (1.0, 0.74, 0.36), 0.25, 1.0, emit=(1.0, 0.7, 0.32), strength=0.6)
TITLE_M = mat('boardtitle', (0.95, 0.92, 0.86), 0.5, emit=(0.95, 0.9, 0.8), strength=1.2)
if F_CAPS:
    text('GLOBAL GOLDEN GROUP', F_CAPS, 0.13, (0, y - 0.01, 3.26), HEAD_M, spacing=1.45)
    box((-1.55, y - 0.005, 3.26), (0.5, 0.01, 0.008), GOLD, 0); box((1.55, y - 0.005, 3.26), (0.5, 0.01, 0.008), GOLD, 0)
if F_TITLE:
    text('Building future-ready companies', F_TITLE, 0.25, (0, y - 0.01, 2.93), TITLE_M)

# six tiles, each lighting up in turn (frames 100 → 140)
TILE_C = [(-1.98, 2.2), (0, 2.2), (1.98, 2.2), (-1.98, 1.04), (0, 1.04), (1.98, 1.04)]
LABELS = ['STRATEGY', 'STRUCTURE', 'PROCESSES', 'AI & COPILOT', 'KPIs', 'LEADERSHIP']
tm = []
for i, (tx, tz) in enumerate(TILE_C):
    m = mat(f'tile{i}', (0.55, 0.36, 0.12), 0.3, 0.9, emit=(1.0, 0.52, 0.14), strength=0.0)
    f0 = 100 + i * 7
    key_emission(m, [(1, 0.15), (f0, 0.15), (f0 + 4, 4.5), (f0 + 12, 2.0), (FRAMES, 2.0)])
    tm.append(m)
    box((tx, y + 0.005, tz), (1.82, 0.02, 1.0), mat(f'tilebg{i}', (0.009, 0.008, 0.007), 0.85, spec=0.05), 0.03)
    for dz in (-0.5, 0.5): box((tx, y - 0.006, tz + dz), (1.82, 0.012, 0.018), m, 0)
    for dx in (-0.91, 0.91): box((tx + dx, y - 0.006, tz), (0.018, 0.012, 1.0), m, 0)
    if F_CAPS: text(LABELS[i], F_CAPS, 0.1, (tx, y - 0.012, tz - 0.36), m, spacing=1.3)
yi = y - 0.02
def icon_z(i): return TILE_C[i][1] + 0.1
# 1 strategy: rising bars
for k, hh in enumerate([0.16, 0.27, 0.38, 0.5]):
    box((-2.4 + k * 0.2, yi, icon_z(0) - 0.25 + hh / 2), (0.12, 0.03, hh), tm[0], 0.01)
curve([(-2.5, yi - 0.01, icon_z(0) - 0.05), (-2.1, yi - 0.01, icon_z(0) + 0.05), (-1.65, yi - 0.01, icon_z(0) + 0.28)], tm[0], 0.012, 'arrow1')
# 2 structure: org chart
for (dx, dz) in [(0, 0.2), (-0.36, -0.06), (0, -0.06), (0.36, -0.06), (-0.5, -0.26), (-0.22, -0.26), (0.22, -0.26), (0.5, -0.26)]:
    box((dx, yi, icon_z(1) + dz), (0.13, 0.03, 0.09), tm[1], 0.01)
box((0, yi, icon_z(1) + 0.1), (0.02, 0.03, 0.18), tm[1], 0); box((0, yi, icon_z(1) + 0.04), (0.74, 0.03, 0.018), tm[1], 0)
# 3 processes: gear
bpy.ops.mesh.primitive_torus_add(major_radius=0.17, minor_radius=0.045, location=(1.98, yi, icon_z(2)), rotation=(math.pi / 2, 0, 0)); finish(active(), tm[2], smooth=True)
for k in range(8):
    a = k * math.pi / 4
    box((1.98 + math.cos(a) * 0.24, yi, icon_z(2) + math.sin(a) * 0.24), (0.08, 0.03, 0.08), tm[2], 0.01, rot=(0, -a, 0))
# 4 AI: chip
box((-1.98, yi, icon_z(3)), (0.36, 0.03, 0.36), tm[3], 0.025)
box((-1.98, yi - 0.02, icon_z(3)), (0.2, 0.03, 0.2), mat('chipcore', (0.05, 0.04, 0.03), 0.3), 0.015)
for k in range(4):
    for s in (-1, 1):
        box((-2.11 + k * 0.087, yi, icon_z(3) + s * 0.24), (0.03, 0.03, 0.1), tm[3], 0)
        box((-1.98 + s * 0.24, yi, icon_z(3) - 0.13 + k * 0.087), (0.1, 0.03, 0.03), tm[3], 0)
# 5 KPIs: target
for r in (0.27, 0.18, 0.09):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=0.02, location=(0, yi, icon_z(4)), rotation=(math.pi / 2, 0, 0)); finish(active(), tm[4], smooth=True)
sph((0, yi, icon_z(4)), 0.04, tm[4])
# 6 leadership: three people
for dx, s in [(-0.22, 0.8), (0, 1.0), (0.22, 0.8)]:
    sph((1.98 + dx, yi, icon_z(5) + 0.08 * s), 0.065 * s, tm[5])
    box((1.98 + dx, yi, icon_z(5) - 0.13 + 0.02 * s), (0.15 * s, 0.03, 0.18 * s), tm[5], 0.04)

# flip chart easel
for dx in (-0.35, 0.35): limb((-4.3 + dx, 3.3, 0), (-4.3 + dx * 0.6, 3.45, 2.0), 0.022, GOLD)
limb((-4.3, 3.7, 0), (-4.3, 3.5, 1.9), 0.022, GOLD)
box((-4.3, 3.36, 1.5), (0.95, 0.03, 1.2), PAPER, 0.01, rot=(math.radians(-6), 0, 0))
for k, ww in enumerate([0.6, 0.45, 0.7, 0.35]):
    box((-4.45 + ww / 2 - 0.25, 3.33, 1.85 - k * 0.2), (ww, 0.01, 0.03), GOLD, 0, rot=(math.radians(-6), 0, 0))

# plants
def plant(x, yy, h=1.2):
    cyl((x, yy, 0.25), 0.24, 0.5, POT, r2=0.2)
    cyl((x, yy, 0.5), 0.245, 0.03, GOLD)
    for k in range(9):
        a = k * 2.399; r = 0.12 + 0.05 * (k % 3); hz = 0.5 + h * (0.35 + 0.6 * random.random())
        tip = (x + math.cos(a) * r * 2.2, yy + math.sin(a) * r * 2.2, hz)
        limb((x, yy, 0.5), tip, 0.008, TRUNK, joints=False)
        sph(tip, 0.16, LEAF, scale=(1.0, 0.45, 0.22), rot=(random.uniform(-0.4, 0.4), random.uniform(-0.5, 0.5), a))
        sph(((x + tip[0]) / 2, (yy + tip[1]) / 2, (0.5 + tip[2]) / 2 + 0.1), 0.12, LEAF, scale=(1.0, 0.45, 0.22), rot=(0.3, 0.2, a + 1))
for px, py in [(-5.2, 5.5), (5.1, 5.5), (-5.2, -5.6), (5.1, -1.0)]:
    plant(px, py)

# pendant gold rings over each table
TABLES = [(-2.1, 0.4), (2.1, 0.4), (-2.1, -3.2), (2.1, -3.2)]
for tx, ty in TABLES:
    bpy.ops.mesh.primitive_torus_add(major_radius=0.62, minor_radius=0.035, location=(tx, ty, 2.55)); finish(active(), GOLD, smooth=True)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.62, minor_radius=0.014, location=(tx, ty, 2.515)); finish(active(), LAMP, smooth=True)
    for k in range(3):
        a = k * 2 * math.pi / 3
        limb((tx + math.cos(a) * 0.62, ty + math.sin(a) * 0.62, 2.58), (tx, ty, 4.6), 0.004, GOLD, joints=False)
    bpy.ops.object.light_add(type='POINT', location=(tx, ty, 2.45)); L = active()
    L.data.energy = 60; L.data.color = (1.0, 0.82, 0.6); L.data.shadow_soft_size = 0.6

# ---------------- people ----------------
# Faceless "architect-model" figures. Kinds: dish (white dishdasha + cap), suit (navy),
# abaya (black, hijab), beige (beige dress, cream hijab).
OUTFIT = {
    'dish':  dict(body=WHITE, legs=WHITE, head='cap', skirt=True),
    'suit':  dict(body=NAVY, legs=NAVY, head='hair', skirt=False),
    'abaya': dict(body=BLACK, legs=BLACK, head='hijab', hijab=BLACK, skirt=True),
    'beige': dict(body=BEIGE, legs=BEIGE, head='hijab', hijab=CREAM, skirt=True),
}

def head_dress(P, kind, o, hz, standing=False):
    """Head at height hz, centred on local (0, hy)."""
    hy = -0.04
    sph(P(0, -0.04, hz - 0.14), 0.045, SKIN, scale=(1, 1, 1.6))                     # neck
    sph(P(0, hy, hz), 0.1, SKIN, scale=(0.92, 1.0, 1.2))                            # head
    if o['head'] == 'cap':
        sph(P(0, hy - 0.004, hz + 0.045), 0.103, WHITE, scale=(0.94, 1.03, 0.72))
        cyl(P(0, hy - 0.004, hz + 0.04), 0.096, 0.012, GOLDM)
    elif o['head'] == 'hair':
        sph(P(0, hy - 0.02, hz + 0.025), 0.103, HAIR, scale=(0.95, 1.0, 1.08))
    else:
        hj = o['hijab']
        sph(P(0, hy - 0.03, hz + 0.008), 0.116, hj, scale=(0.95, 1.0, 1.2))          # hijab around the face
        cyl(P(0, hy - 0.03, hz - 0.15), 0.18, 0.2, hj, r2=0.1, verts=40)      # drape over the shoulders

def seated(x, yy, face, kind):
    o = OUTFIT[kind]; P = frame_at(x, yy, face); rot = (0, 0, face)
    # chair (ivory shell, gold stem)
    box(P(0, -0.05, 0.44), (0.5, 0.48, 0.05), IVORY2, 0.03, rot=rot)
    box(P(0, -0.3, 0.74), (0.48, 0.05, 0.55), IVORY2, 0.03, rot=(math.radians(-8), 0, face))
    cyl(P(0, -0.05, 0.21), 0.025, 0.42, GOLD); cyl(P(0, -0.05, 0.015), 0.22, 0.02, GOLD)
    B = o['body']; Lg = o['legs']
    # torso: pelvis + chest, shoulders
    sph(P(0, -0.07, 0.56), 0.17, B, scale=(1.05, 0.9, 0.6))
    limb(P(0, -0.07, 0.6), P(0, -0.06, 0.98), 0.15, B, r2=0.175, joints=False)
    sph(P(0, -0.06, 0.99), 0.175, B, scale=(1.08, 0.7, 0.45))
    for s in (-1, 1): sph(P(s * 0.18, -0.06, 0.99), 0.058, B)
    # legs: thigh forward, shin down
    for s in (-1, 1):
        limb(P(s * 0.1, -0.02, 0.53), P(s * 0.11, 0.36, 0.53), 0.075, Lg, r2=0.06)
        limb(P(s * 0.11, 0.36, 0.53), P(s * 0.12, 0.4, 0.08), 0.055, Lg, r2=0.045)
        box(P(s * 0.12, 0.46, 0.03), (0.09, 0.2, 0.06), CHAR if kind == 'suit' else (BLACK if kind == 'abaya' else IVORY2), 0.03, rot=rot)
    if o['skirt']:  # long garment covering the shins
        cyl(P(0, 0.36, 0.3), 0.2, 0.48, B, r2=0.17, verts=32, rot=(0, 0, 0))
    if kind == 'suit':
        box(P(0, 0.05, 0.93), (0.1, 0.02, 0.18), WHITE, 0.01, rot=(math.radians(8), 0, face))
        box(P(0, 0.06, 0.92), (0.025, 0.02, 0.14), mat('tie', (0.45, 0.3, 0.12), 0.4, 0.6) if 'tie' not in bpy.data.materials else bpy.data.materials['tie'], 0.005, rot=(math.radians(8), 0, face))
    # arms: upper arm down/forward, forearm to the table, hands resting
    for s in (-1, 1):
        sh = P(s * 0.2, -0.06, 0.99); el = P(s * 0.23, 0.12, 0.8); ha = P(s * 0.13, 0.42, 0.8)
        limb(sh, el, 0.044, B, r2=0.038)
        limb(el, ha, 0.037, B, r2=0.03)
        sph(P(s * 0.12, 0.47, 0.795), 0.04, SKIN, scale=(0.9, 1.3, 0.55))
    head_dress(P, kind, o, 1.27)

KINDS_CYCLE = [['dish', 'abaya', 'suit', 'beige'], ['suit', 'beige', 'dish', 'abaya'],
               ['abaya', 'dish', 'beige', 'suit'], ['beige', 'suit', 'abaya', 'dish']]
NOTE = mat('notebook', (0.9, 0.87, 0.8), 0.6)
for t, (tx, ty) in enumerate(TABLES):
    cyl((tx, ty, 0.37), 0.06, 0.74, GOLD)
    cyl((tx, ty, 0.02), 0.32, 0.04, GOLD)
    cyl((tx, ty, 0.765), 0.82, 0.05, IVORY, bevel=0.015, verts=64)
    cyl((tx, ty, 0.738), 0.83, 0.02, GOLD, verts=64)
    for k, kind in enumerate(KINDS_CYCLE[t]):
        a = k * (math.pi / 2) + math.pi / 4
        px, py = tx + math.cos(a) * 1.22, ty + math.sin(a) * 1.22
        face = math.atan2(ty - py, tx - px) - math.pi / 2
        seated(px, py, face, kind)
        # laptop: base + screen with dashboard, tilted back
        Q = frame_at(tx + math.cos(a) * 0.5, ty + math.sin(a) * 0.5, face)
        box(Q(0, 0, 0.797), (0.34, 0.24, 0.012), GOLDM, 0.004, rot=(0, 0, face))
        scr = box(Q(0, 0.13, 0.905), (0.34, 0.01, 0.22), CHAR, 0.004, rot=(math.radians(-14), 0, face))
        bpy.ops.mesh.primitive_plane_add(size=1, location=Q(0, 0.122, 0.906), rotation=(math.radians(90 - 14), 0, face + math.pi))
        sp = active(); sp.scale = (0.31, 0.2, 1); finish(sp, SCREENS[(t + k) % 4])
        # notebook + pen, water bottle
        N = frame_at(tx + math.cos(a + 0.42) * 0.56, ty + math.sin(a + 0.42) * 0.56, face + 0.2)
        box(N(0, 0, 0.798), (0.16, 0.22, 0.014), NOTE, 0.003, rot=(0, 0, face + 0.2))
        box(N(-0.08, 0, 0.799), (0.006, 0.22, 0.016), GOLD, 0, rot=(0, 0, face + 0.2))
        limb(N(0.05, -0.08, 0.81), N(0.05, 0.08, 0.81), 0.005, GOLD, joints=False)
        bx, by = tx + math.cos(a - 0.45) * 0.58, ty + math.sin(a - 0.45) * 0.58
        cyl((bx, by, 0.9), 0.032, 0.22, BOTTLE, verts=24)
        cyl((bx, by, 1.025), 0.018, 0.03, GOLD, verts=16)
    # centre piece
    cyl((tx, ty, 0.81), 0.1, 0.04, GOLD, verts=32)

# presenter — Dr. Joumana (stylised, no face): cream blazer with gold buttons, long white skirt,
# white hijab, pointing at the board and holding a tablet.
PX, PY = 3.75, 3.55
face_p = math.radians(200)          # turned toward the audience, slightly to the board
P = frame_at(PX, PY, face_p)
cyl(P(0, 0, 0.47), 0.3, 0.94, WHITE, r2=0.165, verts=48)                   # long skirt
cyl(P(0, 0, 0.015), 0.305, 0.03, WHITE, verts=48)
limb(P(0, 0, 0.92), P(0, 0.0, 1.34), 0.165, CREAM, r2=0.19, joints=False)   # blazer
sph(P(0, 0, 1.36), 0.19, CREAM, scale=(1.08, 0.7, 0.4))
sph(P(0, 0, 0.95), 0.18, CREAM, scale=(1.05, 0.8, 0.45))
for s in (-1, 1): sph(P(s * 0.19, 0, 1.37), 0.07, CREAM)
box(P(0, 0.14, 1.2), (0.07, 0.02, 0.2), WHITE, 0.01, rot=(0, 0, face_p))   # blouse
for k in range(3): sph(P(0.045, 0.16, 1.12 - k * 0.09), 0.016, GOLD)
cyl(P(0, 0, 0.93), 0.182, 0.03, GOLD)
head_dress(P, 'abaya', dict(head='hijab', hijab=WHITE), 1.64, True)
# pointing arm toward the board tiles
sh = Vector(P(0.2, 0, 1.36)); aim = Vector((1.6, 4.45, 2.15))
dirv = (aim - sh).normalized()
el = sh + dirv * 0.3 + Vector((0, 0, -0.04)); ha = sh + dirv * 0.6
limb(sh, el, 0.046, CREAM, r2=0.04); limb(el, ha, 0.04, CREAM, r2=0.032)
sph(ha + dirv * 0.05, 0.038, SKIN, scale=(1.0, 1.0, 0.7))
limb(ha + dirv * 0.06, ha + dirv * 0.15, 0.011, SKIN)
# other arm: holding a tablet at the waist
sh2 = Vector(P(-0.2, 0, 1.36)); el2 = Vector(P(-0.24, 0.05, 1.05)); ha2 = Vector(P(-0.08, 0.27, 1.06))
limb(sh2, el2, 0.046, CREAM, r2=0.04); limb(el2, ha2, 0.04, CREAM, r2=0.032)
sph(ha2, 0.04, SKIN, scale=(1.0, 1.2, 0.6))
tab = box(P(-0.02, 0.3, 1.09), (0.26, 0.18, 0.014), CHAR, 0.006, rot=(math.radians(-35), 0, face_p))
bpy.ops.mesh.primitive_plane_add(size=1, location=P(-0.02, 0.297, 1.098), rotation=(math.radians(-35), 0, face_p)); tp = active(); tp.scale = (0.23, 0.155, 1); finish(tp, SCREENS[1])

# =====================================================================
# COMPANIES — towers rise, windows light, roofs link up
# =====================================================================
CX, CY = 17.0, 8.0
box((CX, CY, -0.17), (13, 11, 0.3), IVORY2, 0.08)
box((CX, CY, -0.33), (13.3, 11.3, 0.04), GOLD, 0.01)
box((CX, CY, 0.0), (12.2, 10.2, 0.02), mat('plaza', (0.05, 0.045, 0.04), 0.7), 0.01)
# 4 x 3 grid of plots; streets in between
TOWERS = [  # (col,row, kind, height, width)
    (0, 0, 'ivory', 2.6, 1.6), (1, 0, 'dark', 3.8, 1.5), (2, 0, 'stepped', 3.2, 1.8), (3, 0, 'ivory', 2.2, 1.5),
    (0, 1, 'stepped', 4.2, 1.7), (1, 1, 'ivory', 5.6, 1.7), (2, 1, 'dark', 7.2, 1.9), (3, 1, 'ivory', 3.4, 1.6),
    (0, 2, 'dark', 3.0, 1.5), (1, 2, 'stepped', 4.8, 1.8), (2, 2, 'ivory', 4.0, 1.6), (3, 2, 'dark', 5.4, 1.6),
]
GX = [CX - 4.5, CX - 1.5, CX + 1.5, CX + 4.5]; GY = [CY - 3.0, CY, CY + 3.0]
ORDER = [4, 0, 8, 2, 6, 10, 11, 3, 9, 1, 7, 5]
roofs = []
def tower_block(gx, gy, wdt, z0, h, m, edges):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 0))
    o = active(); o.scale = (wdt, wdt, h)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    for v in o.data.vertices: v.co.z += h / 2 + z0
    o.location = (gx, gy, 0)
    finish(o, m, 0.03)
    parts = [o]
    cap = box((0, 0, 0), (wdt + 0.06, wdt + 0.06, 0.07), GOLD, 0.02); cap.location = (gx, gy, z0 + h + 0.03); parts.append(cap)
    if edges:
        for sx in (-1, 1):
            for sy in (-1, 1):
                e = box((gx + sx * wdt / 2, gy + sy * wdt / 2, z0 + h / 2), (0.05, 0.05, h), GOLD, 0.01); parts.append(e)
    return parts

for i, (c, r, kind, h, wdt) in enumerate(TOWERS):
    gx, gy = GX[c], GY[r]
    root = bpy.data.objects.new(f'tower{i}', None); S.collection.objects.link(root); root.location = (gx, gy, 0)
    parts = []
    if kind == 'stepped':
        h1, h2, h3 = h * 0.5, h * 0.3, h * 0.2
        parts += tower_block(gx, gy, wdt, 0, h1, BUILD, False)
        parts += tower_block(gx, gy, wdt * 0.76, h1, h2, BUILD, False)
        parts += tower_block(gx, gy, wdt * 0.5, h1 + h2, h3, DARKG, True)
    elif kind == 'dark':
        parts += tower_block(gx, gy, wdt, 0, h, DARKG, True)
    else:
        parts += tower_block(gx, gy, wdt, 0, h, BUILD, False)
    for p in parts:
        mw = p.matrix_world.copy(); p.parent = root; p.matrix_parent_inverse = root.matrix_world.inverted()
    f0 = 168 + ORDER[i] * 1.6
    root.scale = (1, 1, 0.02); root.keyframe_insert('scale', frame=1); root.keyframe_insert('scale', frame=int(f0))
    root.scale = (1, 1, 1); root.keyframe_insert('scale', frame=int(f0) + 14)
    roofs.append(Vector((gx, gy, h + 0.12)))

# streets (glowing) and trees along them
for x in (GX[0] + 1.5, GX[1] + 1.5, GX[2] + 1.5):
    box((x, CY, 0.02), (0.05, 9.6, 0.012), STREET, 0)
for yv in (GY[0] + 1.5, GY[1] + 1.5):
    box((CX, yv, 0.02), (12.0, 0.05, 0.012), STREET, 0)
def tree(x, yy, s=1.0):
    cyl((x, yy, 0.2 * s), 0.025 * s, 0.4 * s, TRUNK, verts=12)
    sph((x, yy, 0.55 * s), 0.22 * s, LEAF, scale=(1, 1, 1.25), seg=16)
for x in (GX[0] + 1.5, GX[1] + 1.5, GX[2] + 1.5):
    for k in range(7):
        tree(x + 0.32, CY - 4.5 + k * 1.5, 0.9 + 0.2 * random.random())
for yv in (GY[0] + 1.5, GY[1] + 1.5):
    for k in range(8):
        tree(CX - 5.6 + k * 1.6, yv - 0.32, 0.9 + 0.2 * random.random())

# growth line over the city
curve([(CX - 6.5, CY - 5.5, 1.5), (CX - 3, CY - 2.5, 4.4), (CX + 0.5, CY + 0.5, 8.2), (CX + 5, CY + 4.5, 10.4)], BEAM, 0.03, 'growth', 186, 206)
bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.22, depth=0.5, location=(CX + 5.1, CY + 4.6, 10.6), rotation=(math.radians(-35), math.radians(35), 0))
arrow = active(); finish(arrow, BEAM, smooth=True); grow(arrow, 204, 209)

# gold network linking the roofs (196 → 214)
links = []
for i in range(len(TOWERS)):
    c, r = TOWERS[i][0], TOWERS[i][1]
    for j in range(len(TOWERS)):
        c2, r2 = TOWERS[j][0], TOWERS[j][1]
        if (c2 == c + 1 and r2 == r) or (r2 == r + 1 and c2 == c) or (c2 == c + 1 and r2 == r + 1 and (c + r) % 2 == 0):
            links.append((i, j))
for k, (i, j) in enumerate(links):
    a, b = roofs[i], roofs[j]; mid = (a + b) / 2 + Vector((0, 0, 0.9 + (a - b).length * 0.15))
    f0 = 196 + (k * 13 % len(links)) * 0.5
    curve([tuple(a), tuple(mid), tuple(b)], NET, 0.016, f'net{k}', int(f0), int(f0) + 8)
for i, rp in enumerate(roofs):
    n = sph(tuple(rp + Vector((0, 0, 0.04))), 0.07, NET, seg=16); grow(n, 194 + i % 5, 199 + i % 5)

# =====================================================================
# AI CORE — appears 214–232, beams 232–254
# =====================================================================
AX, AY, AZ = 8.8, 2.8, 6.0
core = sph((AX, AY, AZ), 0.42, CORE)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.95, location=(AX, AY, AZ)); shell = active(); finish(shell, SHELL)
md = shell.modifiers.new('wire', 'WIREFRAME'); md.thickness = 0.022; md.use_replace = False
rings = []
for k, (rx, ry) in enumerate([(70, 0), (70, 60), (70, -60)]):
    bpy.ops.mesh.primitive_torus_add(major_radius=1.25 + k * 0.18, minor_radius=0.018, location=(AX, AY, AZ), rotation=(math.radians(rx), math.radians(ry), 0))
    r = active(); finish(r, GOLD, smooth=True); rings.append(r)
    r.keyframe_insert('rotation_euler', frame=1)
    r.rotation_euler.z += math.radians(360 * (1 if k % 2 else -1) * 0.9)
    r.keyframe_insert('rotation_euler', frame=FRAMES)
shell.keyframe_insert('rotation_euler', frame=1)
shell.rotation_euler.z = math.radians(200); shell.keyframe_insert('rotation_euler', frame=FRAMES)
# orbiting data cubes
orb = bpy.data.objects.new('orbit', None); S.collection.objects.link(orb); orb.location = (AX, AY, AZ)
for k in range(14):
    a = k * 2 * math.pi / 14; rr = 1.9 + 0.25 * (k % 3); zz = 0.35 * math.sin(a * 3)
    cb = box((AX + math.cos(a) * rr, AY + math.sin(a) * rr, AZ + zz), (0.11, 0.11, 0.11), CUBE if k % 2 else GOLD, 0.012,
             rot=(random.random(), random.random(), random.random()))
    cb.parent = orb; cb.matrix_parent_inverse = orb.matrix_world.inverted()
orb.rotation_euler = (math.radians(12), 0, 0); orb.keyframe_insert('rotation_euler', frame=1)
orb.rotation_euler = (math.radians(12), 0, math.radians(-300)); orb.keyframe_insert('rotation_euler', frame=FRAMES)
# glowing ring on the floor below
bpy.ops.mesh.primitive_torus_add(major_radius=1.7, minor_radius=0.025, location=(AX, AY, -0.29)); fr = active(); finish(fr, FLOORRING, smooth=True)
bpy.ops.mesh.primitive_torus_add(major_radius=2.3, minor_radius=0.012, location=(AX, AY, -0.295)); fr2 = active(); finish(fr2, FLOORRING, smooth=True)
for o in (core, shell, *rings, orb, fr, fr2):
    s = (0.3, 0.3, 0.3) if o is not core else (0.5, 0.5, 0.5)
    o.scale = s; o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=214)
    o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=232)
bpy.ops.object.light_add(type='POINT', location=(AX, AY, AZ)); CL = active(); CL.data.shadow_soft_size = 0.5; CL.data.color = (1.0, 0.65, 0.3)
CL.data.energy = 0; CL.data.keyframe_insert('energy', frame=214); CL.data.energy = 900; CL.data.keyframe_insert('energy', frame=234)

# beams from the core to every table, the board and every company
targets = [Vector((tx, ty, 1.0)) for tx, ty in TABLES] + [Vector((0, 4.4, 3.5))] + [roofs[i] for i in (0, 4, 5, 6, 8, 11)]
for k, t in enumerate(targets):
    a = Vector((AX, AY, AZ)); mid = (a + t) / 2 + Vector((0, 0, 1.4 + (a - t).length * 0.12))
    f0 = 232 + int(k * 1.2)
    curve([tuple(a), tuple(mid), tuple(t)], BEAM, 0.013, f'beam{k}', f0, f0 + 14)

# =====================================================================
# GOLD DUST (finale)
# =====================================================================
bm = bmesh.new()
for k in range(520):
    p = Vector((random.uniform(-10, 26), random.uniform(-14, 16), random.uniform(0.3, 9.5)))
    r = random.uniform(0.012, 0.035)
    bmesh.ops.create_icosphere(bm, subdivisions=1, radius=r, matrix=Matrix.Translation(p))
me = bpy.data.meshes.new('dust'); bm.to_mesh(me); bm.free()
dust = bpy.data.objects.new('dust', me); S.collection.objects.link(dust); dust.data.materials.append(DUST)
dust.visible_shadow = False
dust.location = (0, 0, -0.6); dust.keyframe_insert('location', frame=1)
dust.location = (0, 0, 0.6); dust.keyframe_insert('location', frame=FRAMES)

# =====================================================================
# LIGHTS
# =====================================================================
def area(loc, energy, size, color, target):
    bpy.ops.object.light_add(type='AREA', location=loc); L = active()
    L.data.energy = energy; L.data.size = size; L.data.color = color; L.visible_camera = False; L.data.spread = math.radians(70)
    d = Vector(target) - Vector(loc); L.rotation_mode = 'QUATERNION'; L.rotation_quaternion = d.to_track_quat('-Z', 'Y')
    return L
area((-9, -11, 14), 4200, 10, (1.0, 0.97, 0.94), (2, 2, 0))
area((26, -4, 11), 3000, 9, (1.0, 0.95, 0.88), (15, 6, 1))
area((6, 18, 9), 3000, 12, (1.0, 0.74, 0.42), (6, 2, 1))
area((0, 0, 7.5), 520, 7, (1.0, 0.98, 0.95), (0, 0, 0))
area((0, -3, 4.5), 350, 4, (1.0, 0.96, 0.9), (0, 4.6, 2.0))          # board key

# =====================================================================
# CAMERA — slow glide with gentle holds on each act
# =====================================================================
tgt = bpy.data.objects.new('target', None); S.collection.objects.link(tgt)
camd = bpy.data.cameras.new('cam'); cam = bpy.data.objects.new('cam', camd); S.collection.objects.link(cam); S.camera = cam
camd.lens = 30; camd.sensor_width = 36
camd.shift_x = -0.08   # subject sits right of centre: the captions live on the left
camd.dof.use_dof = True; camd.dof.focus_object = tgt; camd.dof.aperture_fstop = 8.0
c = cam.constraints.new('TRACK_TO'); c.target = tgt; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
SHOTS = [
    # frame, camera, look-at
    (1,   (-13.5, -18.0, 13.0), (0.6, 0.0, 0.8)),     # establishing: the classroom from high
    (24,  (-10.5, -14.0, 9.6), (0.6, 0.2, 0.9)),
    (38,  (-5.6, -9.6, 4.6), (-0.2, 0.6, 1.0)),     # descend into the room
    (56,  (-0.2, -7.4, 2.5), (0.0, 1.0, 1.1)),      # glide down the aisle between the tables
    (74,  (0.4, -4.4, 2.3), (2.2, 3.2, 1.4)),       # toward the presenter
    (88,  (0.1, -4.4, 3.0), (1.0, 4.2, 1.8)),
    (100, (0.0, -4.5, 3.25), (0.0, 4.6, 1.85)),      # the board
    (124, (0.0, -4.15, 3.2), (0.0, 4.6, 1.85)),
    (144, (0.1, -3.85, 3.15), (0.05, 4.6, 1.85)),    # hold on the lit board
    (162, (8.0, -7.0, 7.6), (16.6, 7.0, 2.2)),      # turn to the companies
    (182, (9.0, -6.4, 8.6), (17.0, 7.8, 2.6)),      # towers rise
    (200, (9.8, -5.4, 9.6), (17.0, 8.0, 3.0)),
    (213, (9.6, -5.0, 10.0), (16.6, 8.0, 3.4)),     # roofs link up
    (226, (6.4, -5.8, 4.4), (AX, AY, AZ)),          # the AI core appears, against the dark
    (242, (11.0, -5.2, 4.9), (AX, AY, AZ - 0.3)),   # slow orbit as the beams reach out
    (258, (6.0, -10.5, 8.2), (7.6, 3.0, 2.8)),      # see the beams land
    (268, (-0.5, -10.0, 10.0), (7.6, 3.2, 2.4)),
    (300, (-7.0, -25.0, 18.0), (8.4, 3.4, 2.0)),    # pull back: everything connected
]
for f, loc, t in SHOTS:
    cam.location = loc; cam.keyframe_insert('location', frame=f)
    tgt.location = t; tgt.keyframe_insert('location', frame=f)
# focal length breathes a little: wider in the room, longer on the board
for f, lens in [(1, 32), (40, 32), (88, 30), (100, 27), (144, 27), (162, 30), (300, 30)]:
    camd.lens = lens; camd.keyframe_insert('lens', frame=f)

# =====================================================================
# RENDER SETTINGS
# =====================================================================
R = S.render
try: R.engine = 'CYCLES'
except TypeError as e: print(e)
prefs = bpy.context.preferences.addons['cycles'].preferences
for t in ('OPTIX', 'CUDA', 'HIP', 'METAL', 'ONEAPI'):
    try:
        prefs.compute_device_type = t; prefs.get_devices()
        gpus = [d for d in prefs.devices if d.type == t]
        if gpus:
            for d in prefs.devices: d.use = d.type == t
            break
    except TypeError: pass
S.cycles.device = 'GPU'
S.cycles.use_adaptive_sampling = True; S.cycles.adaptive_threshold = 0.008
S.cycles.use_denoising = True
try: S.cycles.denoiser = 'OPTIX'
except TypeError: pass
S.cycles.denoising_input_passes = 'RGB_ALBEDO_NORMAL'
try: S.cycles.denoising_prefilter = 'ACCURATE'
except TypeError: pass
try: S.cycles.denoising_quality = 'HIGH'
except (TypeError, AttributeError): pass
S.cycles.max_bounces = 8; S.cycles.transmission_bounces = 8; S.cycles.glossy_bounces = 4
S.cycles.caustics_reflective = False; S.cycles.caustics_refractive = False
S.cycles.sample_clamp_indirect = 6.0
S.cycles.filter_width = 1.1
R.use_persistent_data = True
R.resolution_x, R.resolution_y = 1920, 1080
R.resolution_percentage = 100
R.image_settings.file_format = 'PNG'; R.image_settings.color_depth = '16'
S.view_settings.view_transform = 'Khronos PBR Neutral'
S.view_settings.look = 'None'
S.view_settings.exposure = -0.5
R.film_transparent = False
os.makedirs(OUT, exist_ok=True)

for ob in bpy.data.objects:
    smooth_keys(ob)

if MODE == 'still':
    S.cycles.samples = int(args[2]) if len(args) > 2 else 64
    R.resolution_percentage = int(args[3]) if len(args) > 3 else 100
    for f in [int(x) for x in args[1].split(',')]:
        S.frame_set(f); R.filepath = f'{OUT}/still_{f:03d}.png'
        bpy.ops.render.render(write_still=True)
elif MODE == 'anim':
    S.cycles.samples = int(args[3]) if len(args) > 3 else 96
    a, b = int(args[1]), int(args[2])
    for f in range(a, b + 1):
        fp = f'{OUT}/f_{f:03d}.png'
        if os.path.exists(fp): continue
        S.frame_set(f); R.filepath = fp
        bpy.ops.render.render(write_still=True)
elif MODE == 'save':
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'ggg_scene.blend'))
print('scene ready:', len(bpy.data.objects), 'objects')
