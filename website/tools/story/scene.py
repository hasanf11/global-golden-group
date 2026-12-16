# Global Golden Group — scroll film. Run: python scene.py -- MODE [args]
#   MODE=still f1,f2,...  -> preview stills (lower samples)
#   MODE=anim start end   -> final frames
import bpy, math, sys, os
from mathutils import Vector

OUT = os.path.dirname(os.path.abspath(__file__)) + '/out'
args = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else ['still', '1']
MODE = args[0]
FRAMES = 200

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
S.frame_start, S.frame_end = 1, FRAMES

# ---------------- materials ----------------
def mat(name, color, rough=0.5, metal=0.0, emit=None, strength=0.0, coat=0.0, transmission=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*color, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if coat: b.inputs['Coat Weight'].default_value = coat
    if transmission: b.inputs['Transmission Weight'].default_value = transmission
    if emit:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = strength
    return m

def key_emission(m, pairs):
    b = m.node_tree.nodes['Principled BSDF']
    for f, v in pairs:
        b.inputs['Emission Strength'].default_value = v
        b.inputs['Emission Strength'].keyframe_insert('default_value', frame=f)

IVORY = mat('ivory', (0.86, 0.82, 0.75), 0.42)
IVORY2 = mat('ivory2', (0.72, 0.68, 0.61), 0.55)
WHITE = mat('white', (0.93, 0.92, 0.89), 0.5)
CHAR = mat('charcoal', (0.035, 0.032, 0.03), 0.45)
NAVY = mat('navy', (0.04, 0.06, 0.1), 0.5)
SKIN = mat('skin', (0.62, 0.45, 0.33), 0.5)
GOLD = mat('gold', (1.0, 0.72, 0.32), 0.22, 1.0)
GOLDE = mat('goldglow', (1.0, 0.75, 0.35), 0.3, 0.6, emit=(1.0, 0.72, 0.32), strength=3)
FLOOR = mat('floor', (0.006, 0.0055, 0.005), 0.9)
FLOOR.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0.15
GLASS = mat('boardglass', (0.006, 0.0055, 0.005), 0.5)
GLASS.node_tree.nodes['Principled BSDF'].inputs['Specular IOR Level'].default_value = 0.08
PAPER = mat('paper', (0.95, 0.94, 0.9), 0.7)
SCREEN = mat('screen', (0.1, 0.1, 0.1), 0.2, emit=(1.0, 0.86, 0.62), strength=0.6)
key_emission(SCREEN, [(1, 0.6), (40, 0.6), (70, 2.5), (200, 2.5)])
CORE = mat('core', (1, 0.7, 0.35), 0.2, emit=(1.0, 0.6, 0.22), strength=0)
key_emission(CORE, [(1, 0.5), (118, 1), (140, 6), (200, 5)])
SHELL = mat('shell', (0.95, 0.9, 0.8), 0.05, transmission=1.0)
BEAM = mat('beam', (1, 0.7, 0.3), 0.3, emit=(1.0, 0.55, 0.15), strength=2.6)

# building material: windows from world-space brick pattern, lit during the city act
def building_mat():
    """Ivory towers; a grid of warm windows (world-space, so floors appear as a tower rises)."""
    m = mat('building', (0.88, 0.83, 0.74), 0.4)
    nt = m.node_tree; n = nt.nodes; l = nt.links; b = n['Principled BSDF']
    geo = n.new('ShaderNodeNewGeometry'); sep = n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Position'], sep.inputs[0])
    def op(kind, a, bb=None, v=None):
        x = n.new('ShaderNodeMath'); x.operation = kind
        l.new(a, x.inputs[0])
        if bb is not None: l.new(bb, x.inputs[1])
        if v is not None: x.inputs[1].default_value = v
        return x.outputs[0]
    u = op('ADD', sep.outputs['X'], sep.outputs['Y'])
    col = op('LESS_THAN', op('FRACT', op('MULTIPLY', u, v=3.2)), v=0.5)
    row = op('LESS_THAN', op('FRACT', op('MULTIPLY', sep.outputs['Z'], v=3.0)), v=0.45)
    win = op('MULTIPLY', col, row)
    nz = n.new('ShaderNodeSeparateXYZ'); l.new(geo.outputs['Normal'], nz.inputs[0])
    side = op('LESS_THAN', op('ABSOLUTE', nz.outputs['Z']), v=0.5)
    win = op('MULTIPLY', win, side)
    strength = n.new('ShaderNodeMath'); strength.operation = 'MULTIPLY'; l.new(win, strength.inputs[0])
    for f, v in [(1, 0), (96, 0), (126, 2.5), (200, 2.5)]:
        strength.inputs[1].default_value = v; strength.inputs[1].keyframe_insert('default_value', frame=f)
    b.inputs['Emission Color'].default_value = (1.0, 0.5, 0.15, 1)
    l.new(strength.outputs[0], b.inputs['Emission Strength'])
    mix = n.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    l.new(win, mix.inputs['Factor'])
    mix.inputs['A'].default_value = (0.88, 0.83, 0.74, 1); mix.inputs['B'].default_value = (0.05, 0.045, 0.04, 1)
    l.new(mix.outputs['Result'], b.inputs['Base Color'])
    return m
BUILD = building_mat()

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

def cyl(loc, r, h, m, verts=48, rot=(0, 0, 0), bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc, rotation=rot)
    return finish(active(), m, bevel, smooth=True)

def sph(loc, r, m, scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=r, location=loc)
    o = active(); o.scale = scale
    return finish(o, m, smooth=True)

def capsule(a, b, r, m):
    a, b = Vector(a), Vector(b); d = b - a
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=d.length, location=(a + b) / 2)
    o = active(); o.rotation_mode = 'QUATERNION'; o.rotation_quaternion = d.to_track_quat('Z', 'Y')
    finish(o, m, smooth=True); sph(a, r, m); sph(b, r, m)
    return o

def parent_all(objs, parent):
    for o in objs: o.parent = parent

# ---------------- world & floor ----------------
w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
wn = w.node_tree.nodes; wl = w.node_tree.links
bg = wn['Background']; bg.inputs['Color'].default_value = (0.010, 0.0085, 0.007, 1)
studio = wn.new('ShaderNodeBackground'); studio.inputs['Color'].default_value = (0.55, 0.48, 0.4, 1); studio.inputs['Strength'].default_value = 0.55
lp = wn.new('ShaderNodeLightPath'); mix = wn.new('ShaderNodeMixShader')
wl.new(lp.outputs['Is Glossy Ray'], mix.inputs['Fac'])
wl.new(bg.outputs['Background'], mix.inputs[1]); wl.new(studio.outputs['Background'], mix.inputs[2])
wl.new(mix.outputs['Shader'], wn['World Output'].inputs['Surface'])

bpy.ops.mesh.primitive_plane_add(size=3000, location=(0, 0, -0.32)); finish(active(), FLOOR)

# ---------------- classroom island ----------------
box((0, 0, -0.17), (11, 12, 0.3), IVORY2, 0.08)
box((0, 0, -0.33), (11.3, 12.3, 0.04), GOLD, 0.01)

# board
box((0, 4.6, 1.95), (6.2, 0.16, 3.0), GLASS, 0.06)
box((0, 4.56, 0.42), (6.4, 0.3, 0.06), GOLD, 0.02)
for x in (-3.0, 3.0): box((x, 4.68, 1.95), (0.08, 0.1, 3.1), GOLD, 0.02)

# board tiles: six course topics, light up one by one (frames 44→84)
TILE_C = [(-1.95, 2.55), (0, 2.55), (1.95, 2.55), (-1.95, 1.3), (0, 1.3), (1.95, 1.3)]
tile_mats = []
for i, (tx, tz) in enumerate(TILE_C):
    tm = mat(f'tile{i}', (0.55, 0.36, 0.12), 0.3, 0.9, emit=(1.0, 0.5, 0.12), strength=0.0)
    f0 = 44 + i * 7
    key_emission(tm, [(1, 0.0), (f0, 0.0), (f0 + 5, 4.0), (f0 + 14, 1.8), (200, 1.8)])
    tile_mats.append(tm)
    box((tx, 4.5, tz), (1.75, 0.02, 1.05), mat(f'tilebg{i}', (0.008, 0.007, 0.006), 0.6), 0.03)
    # frame
    for dz in (-0.52, 0.52): box((tx, 4.49, tz + dz), (1.75, 0.02, 0.025), tm, 0)
y = 4.47
# 1 strategy: rising bars + arrow
for k, hh in enumerate([0.25, 0.42, 0.6, 0.78]):
    box((-2.4 + k * 0.28, y, 2.18 + hh / 2), (0.16, 0.03, hh), tile_mats[0], 0.01)
# 2 structure: org chart
for (dx, dz) in [(0, 0.3), (-0.45, -0.05), (0, -0.05), (0.45, -0.05), (-0.6, -0.35), (-0.3, -0.35), (0.3, -0.35), (0.6, -0.35)]:
    box((dx, y, 2.55 + dz), (0.16, 0.03, 0.12), tile_mats[1], 0.01)
box((0, y, 2.69), (0.03, 0.03, 0.25), tile_mats[1], 0); box((0, y, 2.6), (0.9, 0.03, 0.025), tile_mats[1], 0)
# 3 processes: gear
bpy.ops.mesh.primitive_torus_add(major_radius=0.26, minor_radius=0.06, location=(1.95, y, 2.55), rotation=(math.pi / 2, 0, 0)); finish(active(), tile_mats[2], smooth=True)
for k in range(8):
    a = k * math.pi / 4
    box((1.95 + math.cos(a) * 0.36, y, 2.55 + math.sin(a) * 0.36), (0.1, 0.03, 0.1), tile_mats[2], 0.01, rot=(0, -a, 0))
# 4 AI: chip with pins
box((-1.95, y, 1.3), (0.5, 0.03, 0.5), tile_mats[3], 0.03)
box((-1.95, y - 0.02, 1.3), (0.3, 0.03, 0.3), mat('chipcore', (0.05, 0.04, 0.03), 0.3), 0.02)
for k in range(4):
    for s in (-1, 1):
        box((-2.13 + k * 0.12, y, 1.3 + s * 0.33), (0.04, 0.03, 0.14), tile_mats[3], 0)
        box((-1.95 + s * 0.33, y, 1.12 + k * 0.12), (0.14, 0.03, 0.04), tile_mats[3], 0)
# 5 KPIs: target
for r in (0.38, 0.25, 0.12):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=0.025, location=(0, y, 1.3), rotation=(math.pi / 2, 0, 0)); finish(active(), tile_mats[4], smooth=True)
sph((0, y, 1.3), 0.05, tile_mats[4])
# 6 leadership: people
for dx, s in [(-0.28, 0.8), (0, 1.0), (0.28, 0.8)]:
    sph((1.95 + dx, y, 1.42 * 1 + 0.05 * s), 0.09 * s, tile_mats[5])
    box((1.95 + dx, y, 1.12 + 0.02 * s), (0.2 * s, 0.03, 0.26 * s), tile_mats[5], 0.05)

# flip chart easel
for dx in (-0.35, 0.35): capsule((-4.0 + dx, 3.3, 0), (-4.0 + dx * 0.6, 3.45, 2.0), 0.025, GOLD)
capsule((-4.0, 3.65, 0), (-4.0, 3.5, 1.9), 0.025, GOLD)
box((-4.0, 3.36, 1.5), (0.95, 0.03, 1.2), PAPER, 0.01, rot=(math.radians(-6), 0, 0))
for k, ww in enumerate([0.6, 0.45, 0.7, 0.35]):
    box((-4.15 + ww / 2 - 0.25, 3.33, 1.85 - k * 0.2), (ww, 0.01, 0.03), GOLD, 0, rot=(math.radians(-6), 0, 0))

# ---------------- people ----------------
def seated(x, yy, face, cloth, skin=SKIN, head=None):
    """A seated participant at (x,yy) facing angle `face` (radians, 0 = +Y)."""
    objs = []
    def P(dx, dy, z):
        c, s = math.cos(face), math.sin(face)
        return (x + dx * c - dy * s, yy + dx * s + dy * c, z)
    # chair
    objs.append(box(P(0, -0.05, 0.42), (0.5, 0.48, 0.06), IVORY2, 0.03, rot=(0, 0, face)))
    objs.append(box(P(0, -0.3, 0.72), (0.48, 0.06, 0.55), IVORY2, 0.03, rot=(0, 0, face)))
    objs.append(cyl(P(0, -0.05, 0.2), 0.03, 0.4, GOLD))
    # body
    objs.append(sph(P(0, -0.08, 0.83), 0.2, cloth, scale=(1.05, 0.75, 1.6)))
    objs.append(capsule(P(-0.1, -0.02, 0.5), P(-0.1, 0.32, 0.5), 0.085, cloth))
    objs.append(capsule(P(0.1, -0.02, 0.5), P(0.1, 0.32, 0.5), 0.085, cloth))
    objs.append(capsule(P(-0.1, 0.32, 0.5), P(-0.1, 0.36, 0.05), 0.07, cloth))
    objs.append(capsule(P(0.1, 0.32, 0.5), P(0.1, 0.36, 0.05), 0.07, cloth))
    objs.append(capsule(P(-0.2, -0.04, 1.05), P(-0.16, 0.3, 0.78), 0.06, cloth))
    objs.append(capsule(P(0.2, -0.04, 1.05), P(0.16, 0.3, 0.78), 0.06, cloth))
    objs.append(sph(P(0, -0.06, 1.32), 0.12, head or skin, scale=(1, 1, 1.12)))
    if head is None:
        objs.append(sph(P(0, -0.08, 1.37), 0.122, cloth if cloth in (CHAR, NAVY) else WHITE, scale=(1, 1, 0.85)))

def table(x, yy, people):
    cyl((x, yy, 0.36), 0.06, 0.72, GOLD)
    cyl((x, yy, 0.02), 0.32, 0.04, GOLD)
    cyl((x, yy, 0.74), 0.82, 0.05, IVORY, bevel=0.015)
    cyl((x, yy, 0.715), 0.83, 0.02, GOLD)
    for k, (cloth, head) in enumerate(people):
        a = k * (2 * math.pi / len(people)) + math.pi / 4
        px, py = x + math.cos(a) * 1.25, yy + math.sin(a) * 1.25
        face = math.atan2(yy - py, x - px) - math.pi / 2
        seated(px, py, face, cloth, head=head)
        # laptop
        lx, ly = x + math.cos(a) * 0.5, yy + math.sin(a) * 0.5
        box((lx, ly, 0.775), (0.34, 0.24, 0.014), GOLD, 0.005, rot=(0, 0, face))
        c, s = math.cos(face), math.sin(face)
        sx, sy = lx - (-s) * 0.0 + s * 0.12, ly - c * 0.12
        box((sx, sy, 0.9), (0.34, 0.012, 0.23), SCREEN, 0.005, rot=(math.radians(-15), 0, face))

W_, A_, B_ = (WHITE, None), (CHAR, None), (NAVY, None)
table(-2.1, 0.4, [W_, A_, W_, B_])
table(2.1, 0.4, [A_, W_, W_, A_])
table(-2.1, -3.2, [W_, W_, A_, B_])
table(2.1, -3.2, [B_, A_, W_, W_])

# presenter (Dr. Joumana, stylised — no face): white abaya-like silhouette, gold accent
PX, PY = 3.65, 3.35
bpy.ops.mesh.primitive_cone_add(vertices=48, radius1=0.42, radius2=0.2, depth=1.1, location=(PX, PY, 0.55)); finish(active(), WHITE, smooth=True)
sph((PX, PY, 1.32), 0.24, WHITE, scale=(1.0, 0.78, 1.25))
cyl((PX, PY, 1.06), 0.215, 0.05, GOLD)
sph((PX, PY, 1.78), 0.13, SKIN, scale=(1, 1, 1.12))
sph((PX, PY - 0.015, 1.8), 0.15, WHITE, scale=(1.05, 1.05, 1.1))  # hijab
bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=0.25, radius2=0.12, depth=0.28, location=(PX, PY, 1.6)); finish(active(), WHITE, smooth=True)
capsule((PX + 0.2, PY, 1.5), (PX + 0.22, PY - 0.05, 1.05), 0.065, WHITE)
capsule((PX - 0.2, PY + 0.02, 1.5), (PX - 0.62, PY + 0.4, 1.78), 0.065, WHITE)  # pointing at the board
sph((PX - 0.66, PY + 0.44, 1.8), 0.05, SKIN)

# ---------------- city island: companies growing ----------------
CX, CY = 17.0, 8.0
box((CX, CY, -0.17), (11, 11, 0.3), IVORY2, 0.08)
box((CX, CY, -0.33), (11.3, 11.3, 0.04), GOLD, 0.01)
HEIGHTS = [2.4, 3.6, 2.8, 4.4, 6.6, 3.9, 3.0, 5.2, 3.4]
roofs = []
for i, hgt in enumerate(HEIGHTS):
    gx, gy = CX - 3 + (i % 3) * 3, CY - 3 + (i // 3) * 3
    wdt = 1.5 if i != 4 else 1.9
    bpy.ops.mesh.primitive_cube_add(size=1, location=(gx, gy, 0))
    o = active(); o.scale = (wdt, wdt, hgt)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    # origin at the base so it grows upward
    for v in o.data.vertices: v.co.z += hgt / 2
    finish(o, BUILD, 0.04)
    cap = box((0, 0, 0), (wdt + 0.06, wdt + 0.06, 0.08), GOLD, 0.02)
    cap.parent = o; cap.location = (0, 0, hgt + 0.04)
    f0 = 92 + [4, 0, 8, 2, 6, 10, 12, 3, 9][i] * 2
    o.scale = (1, 1, 0.04); o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=f0)
    o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=f0 + 16)
    roofs.append((gx, gy, hgt + 0.1))
# glowing streets
for k in (-1.5, 1.5):
    box((CX + k, CY, 0.005), (0.06, 9.2, 0.01), GOLDE, 0)
    box((CX, CY + k, 0.005), (9.2, 0.06, 0.01), GOLDE, 0)
key_emission(GOLDE, [(1, 0.0), (90, 0.0), (110, 4.0), (200, 4.0)])

# growth ribbon over the city
def curve(points, m, depth, name, f_from, f_to, handle='AUTO'):
    cu = bpy.data.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = depth; cu.bevel_resolution = 4
    sp = cu.splines.new('BEZIER'); sp.bezier_points.add(len(points) - 1)
    for p, co in zip(sp.bezier_points, points):
        p.co = co; p.handle_left_type = p.handle_right_type = handle
    o = bpy.data.objects.new(name, cu); S.collection.objects.link(o); o.data.materials.append(m)
    cu.bevel_factor_end = 0.0; cu.keyframe_insert('bevel_factor_end', frame=1); cu.keyframe_insert('bevel_factor_end', frame=f_from)
    cu.bevel_factor_end = 1.0; cu.keyframe_insert('bevel_factor_end', frame=f_to)
    return o
curve([(CX - 5.5, CY - 5.5, 1.5), (CX - 2.5, CY - 2.5, 4.2), (CX + 0.5, CY + 0.5, 7.9), (CX + 4.5, CY + 4.5, 10.0)], BEAM, 0.05, 'growth', 104, 128)
bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.25, depth=0.55, location=(CX + 4.6, CY + 4.6, 10.2), rotation=(math.radians(-35), math.radians(35), 0))
arrow = active(); finish(arrow, BEAM, smooth=True)
arrow.scale = (0, 0, 0); arrow.keyframe_insert('scale', frame=1); arrow.keyframe_insert('scale', frame=125)
arrow.scale = (1, 1, 1); arrow.keyframe_insert('scale', frame=131)

# ---------------- AI core ----------------
AX, AY, AZ = 8.5, 2.5, 4.6
core = sph((AX, AY, AZ), 0.42, CORE)
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=0.95, location=(AX, AY, AZ)); shell = active(); finish(shell, SHELL)
md = shell.modifiers.new('wire', 'WIREFRAME'); md.thickness = 0.025; md.use_replace = False
rings = []
for k, (rx, ry) in enumerate([(70, 0), (70, 60), (70, -60)]):
    bpy.ops.mesh.primitive_torus_add(major_radius=1.25 + k * 0.18, minor_radius=0.018, location=(AX, AY, AZ), rotation=(math.radians(rx), math.radians(ry), 0))
    r = active(); finish(r, GOLD, smooth=True); rings.append(r)
    r.rotation_mode = 'XYZ'
    r.keyframe_insert('rotation_euler', frame=1)
    r.rotation_euler.z += math.radians(360 * (1 if k % 2 else -1) * 0.8)
    r.keyframe_insert('rotation_euler', frame=FRAMES)
shell.rotation_mode = 'XYZ'; shell.keyframe_insert('rotation_euler', frame=1)
shell.rotation_euler.z = math.radians(160); shell.keyframe_insert('rotation_euler', frame=FRAMES)
for o in (core, shell, *rings):
    o.scale = (0.2, 0.2, 0.2) if o is not core else (0.5, 0.5, 0.5)
    o.keyframe_insert('scale', frame=1); o.keyframe_insert('scale', frame=116)
    o.scale = (1, 1, 1); o.keyframe_insert('scale', frame=136)

# beams from the AI core to every table and every company
targets = [(-2.1, 0.4, 1.0), (2.1, 0.4, 1.0), (-2.1, -3.2, 1.0), (2.1, -3.2, 1.0), (0, 4.5, 3.4)] + roofs
for k, t in enumerate(targets):
    a = Vector((AX, AY, AZ)); b = Vector(t); mid = (a + b) / 2 + Vector((0, 0, 1.6 + (a - b).length * 0.12))
    curve([tuple(a), tuple(mid), tuple(b)], BEAM, 0.014, f'beam{k}', 136 + k, 152 + k)

# ---------------- lights ----------------
def area(loc, energy, size, color, target):
    bpy.ops.object.light_add(type='AREA', location=loc); L = active()
    L.data.energy = energy; L.data.size = size; L.data.color = color; L.visible_camera = False; L.data.spread = math.radians(70)
    d = Vector(target) - Vector(loc); L.rotation_mode = 'QUATERNION'; L.rotation_quaternion = d.to_track_quat('-Z', 'Y')
    return L
area((-9, -11, 14), 4200, 10, (1.0, 0.97, 0.94), (2, 2, 0))
area((24, -4, 10), 2600, 9, (1.0, 0.95, 0.88), (14, 6, 1))
area((6, 18, 9), 3200, 12, (1.0, 0.74, 0.42), (6, 2, 1))
area((0, 1, 7), 700, 6, (1.0, 1.0, 1.0), (0, 1, 0))

# ---------------- camera ----------------
bpy.ops.object.empty_add(location=(0, 0, 0.8)); tgt = active(); tgt.name = 'target'
bpy.ops.object.camera_add(location=(0, -10, 6)); cam = active(); S.camera = cam
cam.data.lens = 32; cam.data.dof.use_dof = True; cam.data.dof.focus_object = tgt; cam.data.dof.aperture_fstop = 3.2
c = cam.constraints.new('TRACK_TO'); c.target = tgt; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
SHOTS = [
    (1,   (-12, -16, 12.5), (0.5, 0.2, 0.6)),     # establishing: the classroom
    (28,  (-7.5, -10.5, 6.2), (0.5, 0.8, 1.0)),   # descend into the room
    (52,  (-0.6, -4.2, 3.6), (0, 4.5, 1.9)),     # facing the board
    (78,  (0.9, -0.9, 2.9), (0.2, 4.5, 1.9)),    # board close: the curriculum
    (100, (7.5, -7.5, 6.5), (15.5, 7.5, 2.0)),    # turn to the companies
    (124, (9.0, -4.0, 7.0), (17, 8, 3.4)),       # the city grows
    (146, (4.2, -2.8, 5.2), (8.5, 2.5, 4.5)),     # the AI core
    (168, (5.0, 8.4, 6.2), (8.5, 2.5, 4.2)),      # orbit the core
    (200, (-4.0, -21, 15.5), (8.5, 3.5, 2.0)),    # pull back: everything connected
]
for f, loc, t in SHOTS:
    cam.location = loc; cam.keyframe_insert('location', frame=f)
    tgt.location = t; tgt.keyframe_insert('location', frame=f)

# ---------------- render ----------------
R = S.render
R.engine = 'CYCLES'; S.cycles.device = 'CPU'
S.cycles.use_denoising = True; S.cycles.max_bounces = 6; S.cycles.transmission_bounces = 6
R.resolution_x, R.resolution_y = 1600, 900
R.resolution_percentage = 100
R.image_settings.file_format = 'PNG'
S.view_settings.view_transform = 'Khronos PBR Neutral'
S.view_settings.exposure = -0.35
R.film_transparent = False
os.makedirs(OUT, exist_ok=True)

if MODE == 'still':
    S.cycles.samples = 24
    R.resolution_percentage = 50
    for f in [int(x) for x in args[1].split(',')]:
        S.frame_set(f); R.filepath = f'{OUT}/still_{f:03d}.png'
        bpy.ops.render.render(write_still=True)
elif MODE == 'anim':
    R.resolution_percentage = 80
    S.cycles.samples = int(args[3]) if len(args) > 3 else 40
    a, b = int(args[1]), int(args[2])
    for f in range(a, b + 1):
        fp = f'{OUT}/f_{f:03d}.png'
        if os.path.exists(fp): continue
        S.frame_set(f); R.filepath = fp
        bpy.ops.render.render(write_still=True)
elif MODE == 'save':
    bpy.ops.wm.save_as_mainfile(filepath=OUT + '/ggg_scene.blend')
