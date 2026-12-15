import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'
import { createSneaker, disposeSneaker } from './createSneaker'
import type { ThemeId } from '../data/worlds'

export interface SneakerStage {
  setTheme: (theme: ThemeId) => void
  point: (horizontal: number, vertical: number) => void
  orbit: (yaw: number, pitch: number) => void
  reset: () => void
  dispose: () => void
}

export async function createSneakerStage(host: HTMLDivElement, theme: ThemeId): Promise<SneakerStage> {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })
  if (!context) throw new Error('WebGL2 unavailable')
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.15
  renderer.setClearColor(0, 0)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 50)
  const environment = new RoomEnvironment()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const lighting = pmrem.fromScene(environment)
  environment.dispose(); pmrem.dispose()
  scene.environment = lighting.texture
  scene.add(new THREE.HemisphereLight('#ffffff', '#7e8d9e', 1.4))
  const key = new THREE.DirectionalLight('#fff6eb', 2.5); key.position.set(-3, 6, 4); scene.add(key)
  const fill = new THREE.DirectionalLight('#bcd9ff', 1); fill.position.set(3, 2, -3); scene.add(fill)
  let model: Awaited<ReturnType<typeof createSneaker>>
  try { model = await createSneaker(theme) }
  catch (error) { lighting.dispose(); renderer.dispose(); renderer.forceContextLoss(); throw error }
  scene.add(model.object)
  const size = new THREE.Box3().setFromObject(model.object).getSize(new THREE.Vector3())
  canvas.setAttribute('aria-hidden', 'true')
  host.appendChild(canvas)
  host.dataset.theme = theme
  host.dataset.brandLocations = model.object.children.filter(item => item.name.startsWith('KK-')).map(item => item.name.replace('KK-', '').replace('-brand', '')).join(' ')
  let vertices = 0
  model.object.traverse(item => { if (item instanceof THREE.Mesh && !item.name.startsWith('KK-')) vertices += item.geometry.attributes.position.count })
  host.dataset.vertices = String(vertices)
  let disposed = false, frame = 0, frames = 0, previousTime = 0
  let yaw = 0, pitch = 0, targetYaw = 0, targetPitch = 0
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  function render() {
    if (disposed) return
    model.object.rotation.set(pitch, yaw, -.07)
    renderer.render(scene, camera)
    host.dataset.yaw = yaw.toFixed(4); host.dataset.pitch = pitch.toFixed(4); host.dataset.targetYaw = targetYaw.toFixed(4); host.dataset.frames = String(++frames)
  }
  function tick(time: number) {
    frame = 0
    if (disposed) return
    const dt = previousTime ? Math.min(.06, (time - previousTime) / 1000) : 1 / 60
    previousTime = time
    const blend = reduced.matches ? 1 : 1 - Math.exp(-12 * dt)
    yaw += (targetYaw - yaw) * blend; pitch += (targetPitch - pitch) * blend
    if (Math.abs(targetYaw - yaw) < .001 && Math.abs(targetPitch - pitch) < .001) { yaw = targetYaw; pitch = targetPitch; previousTime = 0 }
    else frame = requestAnimationFrame(tick)
    render()
  }
  function animate() { if (!frame && !disposed) frame = requestAnimationFrame(tick) }
  function resize() {
    if (disposed) return
    const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight)
    renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix()
    const halfWidth = Math.hypot(size.x, size.z) / 2
    const halfHeight = size.y / 2 + .45
    const distance = Math.max(halfWidth / (Math.tan(THREE.MathUtils.degToRad(17)) * camera.aspect), halfHeight / Math.tan(THREE.MathUtils.degToRad(17))) + size.z * .4
    camera.position.copy(new THREE.Vector3(-.28, .3, 1).normalize().multiplyScalar(distance * 1.12)); camera.lookAt(0, 0, 0)
    render()
  }
  const observer = new ResizeObserver(resize); observer.observe(host); resize()
  return {
    setTheme(next) { if (!disposed) { model.setTheme(next); host.dataset.theme = next; render() } },
    point(x, y) { targetYaw = (THREE.MathUtils.clamp(x, 0, 1) - .5) * Math.PI * 2; targetPitch = (.5 - THREE.MathUtils.clamp(y, 0, 1)) * 1.2; animate() },
    orbit(y, p) { targetYaw += y; targetPitch = THREE.MathUtils.clamp(targetPitch + p, -.7, .7); animate() },
    reset() { targetYaw = targetPitch = 0; animate() },
    dispose() { disposed = true; cancelAnimationFrame(frame); observer.disconnect(); disposeSneaker(model.object); lighting.dispose(); renderer.dispose(); renderer.forceContextLoss(); canvas.remove() },
  }
}
