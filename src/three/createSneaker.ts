import * as THREE from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js'
import type { ThemeId } from '../data/worlds'

const palettes: Record<ThemeId, [string, string, string]> = {
  university: ['#83b8dc', '#376b9a', '#163c63'],
  chicago: ['#b7252a', '#191b1e', '#f9ebd6'],
  purple: ['#ddd0e1', '#78508e', '#4e2867'],
  volt: ['#27342a', '#b8f34b', '#ddff89'],
  panda: ['#e8e7e0', '#202629', '#121719'],
}

export interface SneakerModel { object: THREE.Group; setTheme: (theme: ThemeId) => void }

// Shopify's detailed knit sneaker, CC BY 4.0. See public/licenses/sneaker-model.txt.
export async function createSneaker(theme: ThemeId): Promise<SneakerModel> {
  const gltf = await new GLTFLoader().loadAsync(`${import.meta.env.BASE_URL}models/kk-sneaker.glb`)
  const object = new THREE.Group()
  const shoe = gltf.scene
  shoe.rotation.y = Math.PI
  shoe.updateMatrixWorld(true)
  const bounds = new THREE.Box3().setFromObject(shoe)
  const scale = 4.2 / bounds.getSize(new THREE.Vector3()).x
  shoe.scale.multiplyScalar(scale)
  shoe.updateMatrixWorld(true)
  shoe.position.sub(new THREE.Box3().setFromObject(shoe).getCenter(new THREE.Vector3()))
  object.add(shoe)
  object.updateMatrixWorld(true)

  const bodyColour = { value: new THREE.Color() }, panelColour = { value: new THREE.Color() }
  let surface: THREE.Mesh | undefined
  shoe.traverse(item => {
    if (!(item instanceof THREE.Mesh)) return
    surface = item
    const material = item.material as THREE.MeshStandardMaterial
    material.onBeforeCompile = shader => {
      shader.uniforms.kkBody = bodyColour; shader.uniforms.kkPanel = panelColour
      shader.fragmentShader = 'uniform vec3 kkBody; uniform vec3 kkPanel;\n' + shader.fragmentShader
      shader.fragmentShader = shader.fragmentShader.replace('#include <map_fragment>', `
        #include <map_fragment>
        vec3 original = diffuseColor.rgb;
        float blue = smoothstep(0.012, 0.045, original.b - original.r);
        float lightness = dot(original, vec3(0.2126, 0.7152, 0.0722));
        float panel = 1.0 - smoothstep(0.025, 0.09, lightness);
        vec3 dyed = mix(kkBody, kkPanel, panel) * clamp(0.6 + lightness * 2.0, 0.55, 1.2);
        diffuseColor.rgb = mix(original, dyed, blue);
      `)
    }
    material.customProgramCacheKey = () => 'kk-knit-colourways-v1'
  })

  const canvas = document.createElement('canvas'); canvas.width = 512; canvas.height = 256
  const context = canvas.getContext('2d')!
  context.textAlign = 'center'; context.textBaseline = 'middle'
  context.font = '900 190px "Barlow Condensed", sans-serif'
  const texture = new THREE.CanvasTexture(canvas); texture.colorSpace = THREE.SRGBColorSpace
  const brand = new THREE.MeshStandardMaterial({ map: texture, transparent: true, roughness: .85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4 })
  const ray = new THREE.Raycaster()
  function mark(name: string, centre: THREE.Vector3, outward: THREE.Vector3, width: number) {
    if (!surface) return
    outward.normalize()
    ray.set(centre.clone().addScaledVector(outward, 8), outward.clone().negate())
    const hit = ray.intersectObject(surface, false)[0]
    if (!hit) return
    const orientation = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().lookAt(outward, new THREE.Vector3(), new THREE.Vector3(0, 1, 0)))
    const geometry = new DecalGeometry(surface, hit.point, orientation, new THREE.Vector3(width, width / 2, .3))
    const decal = new THREE.Mesh(geometry, brand); decal.name = name; object.add(decal)
  }
  mark('KK-outer-side-brand', new THREE.Vector3(.1, -.24, 0), new THREE.Vector3(0, .1, 1), .72)
  mark('KK-inner-side-brand', new THREE.Vector3(.1, -.24, 0), new THREE.Vector3(0, .1, -1), .72)
  mark('KK-tongue-brand', new THREE.Vector3(0, .8, 0), new THREE.Vector3(-1, 0, 0), .45)
  mark('KK-heel-brand', new THREE.Vector3(1.7, .36, 0), new THREE.Vector3(1, .2, 0), .65)

  function setTheme(next: ThemeId) {
    bodyColour.value.set(palettes[next][0]); panelColour.value.set(palettes[next][1])
    context.clearRect(0, 0, 512, 256)
    context.fillStyle = next === 'volt' || next === 'chicago' ? '#242b28' : '#f3eee4'
    context.beginPath(); context.roundRect(8, 8, 496, 240, 22); context.fill()
    context.fillStyle = palettes[next][2]; context.fillText('KK', 256, 130)
    context.strokeStyle = palettes[next][2]; context.lineWidth = 3; context.setLineDash([9, 8]); context.strokeRect(20, 20, 472, 216)
    texture.needsUpdate = true
  }
  setTheme(theme)
  return { object, setTheme }
}

export function disposeSneaker(object: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>(), materials = new Set<THREE.Material>(), textures = new Set<THREE.Texture>()
  object.traverse(item => { if (item instanceof THREE.Mesh) { geometries.add(item.geometry); for (const mat of Array.isArray(item.material) ? item.material : [item.material]) { materials.add(mat); for (const value of Object.values(mat)) if (value instanceof THREE.Texture) textures.add(value) } } })
  geometries.forEach(item => item.dispose()); materials.forEach(item => item.dispose()); textures.forEach(item => item.dispose())
}
