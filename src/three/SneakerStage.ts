import * as THREE from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { createSneaker, disposeSneaker } from './createSneaker'
import type { ThemeId } from '../data/worlds'

export type SneakerView = 'overview' | 'side' | 'front' | 'heel' | 'top' | 'sole'
export interface SneakerStage {
  setTheme: (theme: ThemeId) => void
  setView: (view: SneakerView) => void
  zoom: (factor: number) => void
  orbit: (azimuth: number, polar: number) => void
  dispose: () => void
}

const directions: Record<SneakerView, [number, number, number]> = {
  overview: [-.32, .28, 1], side: [0, .08, 1], front: [-1, .22, .03], heel: [1, .2, .03], top: [0, 1, .045], sole: [0, -1, .045],
}

export function createSneakerStage(host: HTMLDivElement, initialTheme: ThemeId, onView: (view: SneakerView | 'custom') => void): SneakerStage {
  const canvas = document.createElement('canvas')
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true, preserveDrawingBuffer: true })
  if (!context) throw new Error('WebGL2 is unavailable')
  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true, powerPreference: 'low-power', preserveDrawingBuffer: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = .9
  renderer.setClearColor(0x000000, 0)
  canvas.setAttribute('aria-hidden', 'true')
  host.appendChild(canvas)
  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(34, 1, .1, 60)
  const controls = new OrbitControls(camera, canvas)
  controls.enablePan = false
  controls.enableDamping = false
  controls.autoRotate = false
  controls.minDistance = 3.3
  controls.maxDistance = 15
  controls.minPolarAngle = .035
  controls.maxPolarAngle = Math.PI - .035
  controls.rotateSpeed = .75
  controls.zoomSpeed = .8
  scene.add(new THREE.HemisphereLight('#ffffff', '#53616d', 1.5))
  const key = new THREE.DirectionalLight('#fff5e8', 2.5); key.position.set(-3, 6, 5); scene.add(key)
  const fill = new THREE.DirectionalLight('#dceaff', 1.25); fill.position.set(3, 3, -4); scene.add(fill)
  const rim = new THREE.DirectionalLight('#ffffff', 1.7); rim.position.set(-4, 1, -3); scene.add(rim)
  let model = createSneaker(initialTheme)
  scene.add(model)
  let disposed = false
  let view: SneakerView | 'custom' = 'overview'
  let changingView = false
  let frames = 0

  function render() {
    if (disposed) return
    renderer.render(scene, camera)
    host.dataset.azimuth = controls.getAzimuthalAngle().toFixed(4)
    host.dataset.polar = controls.getPolarAngle().toFixed(4)
    host.dataset.distance = controls.getDistance().toFixed(4)
    host.dataset.frames = String(++frames)
  }
  function fit(direction: THREE.Vector3) {
    direction.normalize()
    const box = new THREE.Box3().setFromObject(model)
    const centre = box.getCenter(new THREE.Vector3())
    const right = new THREE.Vector3().crossVectors(camera.up, direction).normalize()
    const up = new THREE.Vector3().crossVectors(direction, right).normalize()
    const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))
    let distance = 0
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      const corner = new THREE.Vector3(x, y, z).sub(centre)
      distance = Math.max(distance, Math.abs(corner.dot(right)) / (tangent * camera.aspect) + corner.dot(direction), Math.abs(corner.dot(up)) / tangent + corner.dot(direction))
    }
    controls.target.copy(centre)
    camera.position.copy(centre).addScaledVector(direction, distance * 1.04)
    controls.update()
    render()
  }
  function setView(next: SneakerView) {
    view = next
    changingView = true
    fit(new THREE.Vector3(...directions[next]))
    changingView = false
    host.dataset.view = next
    onView(next)
  }
  function resize() {
    if (disposed) return
    const width = Math.max(1, host.clientWidth), height = Math.max(1, host.clientHeight)
    renderer.setSize(width, height, false)
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    changingView = true
    fit(camera.position.distanceTo(controls.target) > 0 ? camera.position.clone().sub(controls.target) : new THREE.Vector3(...directions.overview))
    changingView = false
  }
  function change() {
    if (!changingView) { view = 'custom'; host.dataset.view = 'custom'; onView('custom') }
    render()
  }
  controls.addEventListener('change', change)
  host.dataset.theme = initialTheme
  host.dataset.brandLocations = 'outer-side inner-side tongue heel'
  host.dataset.meshCount = String(model.children.length)
  camera.position.set(...directions.overview)
  resize()
  setView('overview')
  const observer = new ResizeObserver(resize)
  observer.observe(host)

  return {
    setTheme(theme) {
      if (disposed || theme === host.dataset.theme) return
      scene.remove(model); disposeSneaker(model); model = createSneaker(theme); scene.add(model)
      host.dataset.theme = theme; host.dataset.meshCount = String(model.children.length)
      if (view !== 'custom') setView(view); else { changingView = true; fit(camera.position.clone().sub(controls.target)); changingView = false }
      render()
    },
    setView,
    zoom(factor) {
      const offset = camera.position.clone().sub(controls.target)
      offset.setLength(THREE.MathUtils.clamp(offset.length() * factor, controls.minDistance, controls.maxDistance))
      camera.position.copy(controls.target).add(offset); controls.update(); render()
    },
    orbit(azimuth, polar) {
      const sphere = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target))
      sphere.theta += azimuth; sphere.phi = THREE.MathUtils.clamp(sphere.phi + polar, controls.minPolarAngle, controls.maxPolarAngle)
      camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(sphere)); controls.update(); render()
    },
    dispose() {
      disposed = true; observer.disconnect(); controls.removeEventListener('change', change); controls.dispose(); disposeSneaker(model); renderer.dispose(); renderer.forceContextLoss(); canvas.remove()
    },
  }
}
