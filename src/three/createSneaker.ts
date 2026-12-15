import * as THREE from 'three'
import type { ThemeId } from '../data/worlds'

const palettes = {
  university: { base: '#f1f0e9', panel: '#77acd0', lining: '#477894', sole: '#e9e9df', tread: '#5a8fae', lace: '#faf8ef', logo: '#326a91' },
  chicago: { base: '#eee4d2', panel: '#b62429', lining: '#171a1c', sole: '#e6dac2', tread: '#a92127', lace: '#17191b', logo: '#181b1d' },
  purple: { base: '#eee2ca', panel: '#75518f', lining: '#53396e', sole: '#eadfc6', tread: '#6c4e85', lace: '#795a94', logo: '#694281' },
  volt: { base: '#1b2520', panel: '#b3e63d', lining: '#101a15', sole: '#1d2720', tread: '#a5d72d', lace: '#121c16', logo: '#beed4b' },
  panda: { base: '#f0eee6', panel: '#23282a', lining: '#171d1f', sole: '#edeee6', tread: '#282e30', lace: '#faf8ef', logo: '#1d2325' },
} as const

// Original geometry, in metres relative to a 4.2-unit shoe. No image planes form the shoe.
export function createSneaker(theme: ThemeId) {
  const palette = palettes[theme]
  const high = theme === 'university' || theme === 'chicago'
  const runner = theme === 'volt'
  const root = new THREE.Group()
  root.name = `KK-${theme}-complete-sneaker`
  const grainCanvas = document.createElement('canvas')
  grainCanvas.width = grainCanvas.height = 128
  const grainContext = grainCanvas.getContext('2d')!
  const pixels = grainContext.createImageData(128, 128)
  let seed = 31
  for (let i = 0; i < pixels.data.length; i += 4) {
    seed = (seed * 16807) % 2147483647
    const value = 115 + seed % 55
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value
    pixels.data[i + 3] = 255
  }
  grainContext.putImageData(pixels, 0, 0)
  const grain = new THREE.CanvasTexture(grainCanvas)
  grain.wrapS = grain.wrapT = THREE.RepeatWrapping
  grain.repeat.set(12, 6)
  function material(colour: string, textured = true) { return new THREE.MeshStandardMaterial({ color: colour, roughness: .79, metalness: 0, bumpMap: textured ? grain : null, bumpScale: .008 }) }
  const base = material(palette.base)
  const panel = material(palette.panel)
  const sole = material(palette.sole)
  const rubber = material(palette.tread)
  const lining = material(palette.lining)
  const thread = material(palette.sole, false)
  const laces = material(palette.lace)
  const logo = material(palette.logo, false)
  const metal = new THREE.MeshStandardMaterial({ color: palette.panel, roughness: .45, metalness: .2 })
  function add(geometry: THREE.BufferGeometry, mat: THREE.Material, name: string) {
    const mesh = new THREE.Mesh(geometry, mat)
    mesh.name = name
    root.add(mesh)
    return mesh
  }
  function tube(points: THREE.Vector3[], radius: number, mat: THREE.Material, name: string, closed = false) {
    return add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points, closed, 'centripetal'), Math.max(18, points.length * 5), radius, 6, closed), mat, name)
  }

  const heights = high ? [0.68, .85, 1.03, 1.28, 1.67, 2.12, 2.2, 2.02] : [.65, .8, .94, 1.12, 1.37, 1.46, 1.5, 1.36]
  const xs = [-2.15, -1.95, -1.35, -.65, .1, .65, 1.2, 1.72]
  const widths = [.18, .58, .81, .74, .64, .66, .61, .19]
  const profile = new THREE.CatmullRomCurve3(xs.map((x, i) => new THREE.Vector3(x, heights[i], widths[i])), false, 'centripetal').getPoints(100)
  function section(x: number) {
    for (let i = 1; i < profile.length; i++) if (profile[i].x >= x) {
      const t = THREE.MathUtils.clamp((x - profile[i - 1].x) / (profile[i].x - profile[i - 1].x), 0, 1)
      return { height: THREE.MathUtils.lerp(profile[i - 1].y, profile[i].y, t), width: THREE.MathUtils.lerp(profile[i - 1].z, profile[i].z, t) }
    }
    return { height: heights.at(-1)!, width: widths.at(-1)! }
  }
  function surface(x: number, angle: number, inset = 0) {
    const p = section(x)
    return new THREE.Vector3(x, .29 + (p.height - .29 - inset) * Math.pow(Math.max(0, Math.sin(angle)), .68), (p.width - inset) * Math.cos(angle))
  }
  function opening(x: number, angle: number) { return x > .2 && x < 1.58 && angle > .77 && angle < Math.PI - .77 }
  function shell(mat: THREE.Material, name: string, inset = 0, region: (x: number, angle: number) => boolean = () => true) {
    const positions: number[] = [], uvs: number[] = [], indices: number[] = []
    const rows = 100, columns = 44
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= columns; j++) {
      const x = THREE.MathUtils.lerp(xs[0], xs.at(-1)!, i / rows)
      const point = surface(x, j / columns * Math.PI, inset)
      positions.push(point.x, point.y, point.z)
      uvs.push(i / rows, j / columns)
    }
    for (let i = 0; i < rows; i++) for (let j = 0; j < columns; j++) {
      const x = THREE.MathUtils.lerp(xs[0], xs.at(-1)!, (i + .5) / rows)
      const angle = (j + .5) / columns * Math.PI
      if (opening(x, angle) || !region(x, angle)) continue
      const a = i * (columns + 1) + j, b = a + columns + 1
      indices.push(a, b, a + 1, b, b + 1, a + 1)
    }
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    return add(geometry, mat, name)
  }
  shell(base, 'leather-upper')
  const inner = lining.clone()
  inner.side = THREE.BackSide
  shell(inner, 'hollow-interior-lining', .055)
  shell(panel, 'toe-mudguard', -.012, (x, angle) => x < -.95 && (x < -1.96 || angle < .53 || angle > Math.PI - .53))
  shell(panel, 'heel-and-ankle-panels', -.016, x => x > .83)
  // Close both ends of the loft; every viewing angle has a solid exterior.
  for (const x of [xs[0], xs.at(-1)!]) {
    const positions: number[] = [], indices: number[] = []
    const p = section(x)
    positions.push(x, (.29 + p.height) / 2, 0)
    for (let j = 0; j <= 44; j++) { const v = surface(x, j / 44 * Math.PI); positions.push(v.x, v.y, v.z) }
    for (let j = 1; j <= 44; j++) indices.push(0, x < 0 ? j + 1 : j, x < 0 ? j : j + 1)
    indices.push(0, x < 0 ? 1 : 45, x < 0 ? 45 : 1)
    const geometry = new THREE.BufferGeometry(); geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setIndex(indices); geometry.computeVertexNormals()
    const capMaterial = panel.clone(); capMaterial.side = THREE.DoubleSide
    add(geometry, capMaterial, x < 0 ? 'closed-toe-cap' : 'closed-heel-cap')
  }

  const footprint = new THREE.Shape()
  footprint.moveTo(-2.15, 0)
  footprint.bezierCurveTo(-2.3, .57, -1.55, .92, -.95, .82)
  footprint.bezierCurveTo(-.2, .67, .2, .61, .8, .66)
  footprint.bezierCurveTo(1.55, .73, 1.91, .45, 1.84, 0)
  footprint.bezierCurveTo(1.91, -.45, 1.55, -.73, .8, -.66)
  footprint.bezierCurveTo(.2, -.61, -.2, -.67, -.95, -.82)
  footprint.bezierCurveTo(-1.55, -.92, -2.3, -.57, -2.15, 0)
  function soleLayer(depth: number, y: number, mat: THREE.Material, name: string) {
    const geometry = new THREE.ExtrudeGeometry(footprint, { depth, bevelEnabled: true, bevelSize: .045, bevelThickness: .035, bevelSegments: 3, curveSegments: 28, steps: 1 })
    geometry.rotateX(-Math.PI / 2)
    const mesh = add(geometry, mat, name)
    mesh.position.y = y
  }
  soleLayer(.14, -.09, rubber, 'solid-rubber-outsole')
  soleLayer(.23, .065, sole, 'sculpted-cupsole')
  const soleSeam = footprint.getPoints(120).map(p => new THREE.Vector3(p.x, .205, -p.y))
  tube(soleSeam, .006, thread, 'cupsole-stitching', true)
  for (let x = -1.98; x < 1.7; x += .16) {
    const w = Math.max(.15, section(Math.min(x, 1.68)).width * .84)
    const tread = add(new THREE.BoxGeometry(.073, .038, w * 2), rubber, 'underside-tread-bar')
    tread.position.set(x, -.143, 0)
  }
  const pivot = add(new THREE.TorusGeometry(.42, .024, 6, 50), sole, 'forefoot-pivot-tread')
  pivot.rotation.x = Math.PI / 2
  pivot.position.set(-1.32, -.165, 0)

  const insole = add(new THREE.SphereGeometry(1, 24, 12), lining, 'visible-insole')
  insole.scale.set(.72, .035, .47)
  insole.position.set(.87, .5, 0)
  const collarPoints = [
    [.22, .77], [.55, .77], [1.1, .77], [1.5, .77], [1.63, 1.1], [1.68, Math.PI / 2],
    [1.63, Math.PI - 1.1], [1.5, Math.PI - .77], [1.1, Math.PI - .77], [.55, Math.PI - .77], [.22, Math.PI - .77],
  ].map(([x, angle]) => surface(x, angle).add(new THREE.Vector3(0, .01, 0)))
  tube(collarPoints, high ? .085 : .072, lining, 'padded-open-ankle-collar', true)
  for (const angle of [.55, Math.PI - .55]) {
    tube(Array.from({ length: 24 }, (_, i) => surface(THREE.MathUtils.lerp(-2.04, -.95, i / 23), angle, -.023)), .005, thread, 'toe-panel-stitching')
    tube(Array.from({ length: 24 }, (_, i) => surface(.83, THREE.MathUtils.lerp(angle < 1 ? .02 : Math.PI - .77, angle < 1 ? .77 : Math.PI - .02, i / 23), -.027)), .005, thread, 'heel-panel-stitching')
  }

  const tonguePeak = high ? 2.26 : 1.62
  const tongue = new THREE.CatmullRomCurve3([new THREE.Vector3(-1.05, 1.01, 0), new THREE.Vector3(-.6, 1.24, 0), new THREE.Vector3(-.15, high ? 1.64 : 1.43, 0), new THREE.Vector3(.38, tonguePeak, 0)])
  const tonguePoints = tongue.getPoints(30)
  function strip(centres: THREE.Vector3[], halfWidth: number, mat: THREE.Material, name: string) {
    const positions: number[] = [], indices: number[] = [], uvs: number[] = []
    centres.forEach((p, i) => { positions.push(p.x, p.y, p.z - halfWidth, p.x, p.y, p.z + halfWidth); uvs.push(0, i / (centres.length - 1), 1, i / (centres.length - 1)); if (i < centres.length - 1) { const a = i * 2; indices.push(a, a + 1, a + 2, a + 1, a + 3, a + 2) } })
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3)); geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2)); geometry.setIndex(indices); geometry.computeVertexNormals()
    const doubleMat = mat.clone(); doubleMat.side = THREE.DoubleSide
    return add(geometry, doubleMat, name)
  }
  strip(tonguePoints, .34, base, 'padded-tongue')
  for (const side of [-1, 1]) {
    const stay = tonguePoints.slice(0, 27).map(p => new THREE.Vector3(p.x, p.y - .015, side * .39))
    strip(stay, .075, panel, 'eyestay-leather-panel')
    tube(tonguePoints.map(p => new THREE.Vector3(p.x, p.y + .006, side * .325)), .006, thread, 'tongue-edge-stitching')
  }
  for (let i = 0; i < 7; i++) {
    const t = .09 + i * .105
    const a = tongue.getPoint(t), b = tongue.getPoint(t + .075)
    tube([new THREE.Vector3(a.x, a.y + .045, -.4), new THREE.Vector3((a.x + b.x) / 2, (a.y + b.y) / 2 + .12, 0), new THREE.Vector3(b.x, b.y + .045, .4)], .023, laces, 'crossed-cotton-lace')
    for (const side of [-1, 1]) {
      const ring = add(new THREE.TorusGeometry(.039, .009, 6, 12), metal, 'lace-eyelet')
      ring.position.set(a.x, a.y + .023, side * .4)
      ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), new THREE.Vector3(-.7, .7, 0).normalize())
    }
  }
  const knot = tongue.getPoint(.76)
  for (const side of [-1, 1]) tube([new THREE.Vector3(knot.x, knot.y + .12, 0), new THREE.Vector3(knot.x + .12, knot.y + .19, side * .25), new THREE.Vector3(knot.x - .06, knot.y + .12, side * .21), new THREE.Vector3(knot.x, knot.y + .12, 0)], .021, laces, 'lace-bow-loop')

  // Raised letter meshes: the side, tongue and heel markings have actual depth.
  const letter = new THREE.Shape()
  letter.moveTo(0, 0); letter.lineTo(.2, 0); letter.lineTo(.2, .4); letter.lineTo(.55, 0); letter.lineTo(.82, 0); letter.lineTo(.4, .5); letter.lineTo(.8, 1); letter.lineTo(.55, 1); letter.lineTo(.2, .59); letter.lineTo(.2, 1); letter.lineTo(0, 1); letter.closePath()
  const letterGeometry = new THREE.ExtrudeGeometry(letter, { depth: .055, bevelEnabled: true, bevelThickness: .007, bevelSize: .007, bevelSegments: 1, steps: 1 })
  function badge(name: string, position: THREE.Vector3, normal: THREE.Vector3, scale: number, patchMaterial: THREE.Material) {
    const group = new THREE.Group(); group.name = name
    const patch = new THREE.Mesh(new THREE.BoxGeometry(.68, .43, .035), patchMaterial)
    group.add(patch)
    for (let i = 0; i < 2; i++) { const mesh = new THREE.Mesh(letterGeometry.clone(), logo); mesh.scale.set(.25, .29, .25); mesh.position.set(-.25 + i * .28, -.145, .022); group.add(mesh) }
    group.position.copy(position); group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal.normalize()); group.scale.setScalar(scale); root.add(group)
  }
  for (const side of [-1, 1]) badge(`KK-${side > 0 ? 'outer' : 'inner'}-side-brand`, new THREE.Vector3(.12, high ? 1.05 : .89, side * .636), new THREE.Vector3(0, .22, side), .95, base)
  const tongueLogo = tongue.getPoint(.93)
  badge('KK-tongue-brand', tongueLogo.add(new THREE.Vector3(-.045, .045, 0)), new THREE.Vector3(-.85, .53, 0), .78, base)
  badge('KK-heel-brand', new THREE.Vector3(1.76, high ? 1.36 : 1.04, 0), new THREE.Vector3(1, .1, 0), .68, panel)
  letterGeometry.dispose()

  for (let x = -1.85; x < -1.12; x += .16) for (let z = -.36; z <= .36; z += .18) {
    const p = section(x), angle = Math.acos(z / p.width)
    const point = surface(x, angle).add(new THREE.Vector3(0, .008, 0))
    const hole = add(new THREE.CircleGeometry(.014, 8), lining, 'toe-box-perforation')
    hole.position.copy(point); hole.rotation.x = -Math.PI / 2
  }
  if (runner) for (const side of [-1, 1]) {
    for (const x of [-.8, -.25, .4]) tube([new THREE.Vector3(x - .22, .43, side * .65), new THREE.Vector3(x, 1.09, side * .6), new THREE.Vector3(x + .36, .55, side * .64)], .045, panel, 'runner-support-cage')
    for (const x of [-1.45, -.55, .35, 1.13]) {
      const pod = add(new THREE.SphereGeometry(1, 18, 10), new THREE.MeshPhysicalMaterial({ color: palette.panel, roughness: .2, metalness: .08, transmission: .28, thickness: .16, transparent: true, opacity: .9 }), 'runner-air-cushion')
      pod.scale.set(.32, .105, .13); pod.position.set(x, .12, side * .61)
    }
  }
  root.scale.y = .82
  return root
}

export function disposeSneaker(object: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>(), materials = new Set<THREE.Material>(), textures = new Set<THREE.Texture>()
  object.traverse(item => { if (item instanceof THREE.Mesh) { geometries.add(item.geometry); for (const mat of Array.isArray(item.material) ? item.material : [item.material]) { materials.add(mat); for (const value of Object.values(mat)) if (value instanceof THREE.Texture) textures.add(value) } } })
  geometries.forEach(item => item.dispose()); materials.forEach(item => item.dispose()); textures.forEach(item => item.dispose())
}
