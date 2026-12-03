import { useEffect, useRef } from 'react'
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Clock,
  DoubleSide,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
} from 'three'
import mitochondriaImg from '../assets/mitochondria.png'
import './GalaxyBackground.css'

function rng(s) {
  let a = s >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const STAR_VERTEX_SHADER = `
  attribute float aSize;
  attribute float aAlpha;
  attribute float aPhase;
  attribute vec3 aColor;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    vColor = aColor;
    float twinkle = 0.78 + 0.22 * sin(uTime * 1.4 + aPhase);
    vAlpha = aAlpha * twinkle;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`

const STAR_FRAGMENT_SHADER = `
  varying float vAlpha;
  varying vec3 vColor;

  void main() {
    float d = length(gl_PointCoord - vec2(0.5));
    if (d > 0.5) discard;
    float soft = smoothstep(0.5, 0.08, d);
    gl_FragColor = vec4(vColor, vAlpha * soft);
  }
`

export default function GalaxyBackground({ showMitochondria = true }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const scene = new Scene()
    const camera = new PerspectiveCamera(
      55,
      window.innerWidth / window.innerHeight,
      0.1,
      120,
    )
    camera.position.z = 18

    const renderer = new WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    })
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    renderer.setPixelRatio(dpr)
    renderer.setSize(window.innerWidth, window.innerHeight, false)

    // 1. 3D Cosmic Starfield
    const r = rng(420719)
    const starCount = 1350
    const positions = new Float32Array(starCount * 3)
    const sizes = new Float32Array(starCount)
    const alphas = new Float32Array(starCount)
    const phases = new Float32Array(starCount)
    const colors = new Float32Array(starCount * 3)

    for (let i = 0; i < starCount; i++) {
      const i3 = i * 3
      const z = -2 - r() * 44
      const spreadX = 36 * (1 + Math.abs(z) / 22)
      const spreadY = 24 * (1 + Math.abs(z) / 22)

      positions[i3] = (r() - 0.5) * spreadX
      positions[i3 + 1] = (r() - 0.5) * spreadY
      positions[i3 + 2] = z

      const t = r()
      sizes[i] =
        t < 0.38
          ? 2.2 + r() * 1.4
          : t < 0.76
            ? 3.4 + r() * 2.2
            : t < 0.93
              ? 5.5 + r() * 2.8
              : 7.5 + r() * 3.8
      alphas[i] =
        t < 0.38
          ? 0.14 + r() * 0.16
          : t < 0.76
            ? 0.25 + r() * 0.25
            : t < 0.93
              ? 0.38 + r() * 0.22
              : 0.55 + r() * 0.25
      phases[i] = r() * Math.PI * 2

      const tr = r()
      if (tr < 0.68) {
        colors[i3] = 220 / 255
        colors[i3 + 1] = 224 / 255
        colors[i3 + 2] = 242 / 255
      } else if (tr < 0.9) {
        colors[i3] = 198 / 255
        colors[i3 + 1] = 208 / 255
        colors[i3 + 2] = 244 / 255
      } else {
        colors[i3] = 235 / 255
        colors[i3 + 1] = 212 / 255
        colors[i3 + 2] = 198 / 255
      }
    }

    const starGeo = new BufferGeometry()
    starGeo.setAttribute('position', new BufferAttribute(positions, 3))
    starGeo.setAttribute('aSize', new BufferAttribute(sizes, 1))
    starGeo.setAttribute('aAlpha', new BufferAttribute(alphas, 1))
    starGeo.setAttribute('aPhase', new BufferAttribute(phases, 1))
    starGeo.setAttribute('aColor', new BufferAttribute(colors, 3))

    const starMat = new ShaderMaterial({
      vertexShader: STAR_VERTEX_SHADER,
      fragmentShader: STAR_FRAGMENT_SHADER,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: dpr },
      },
      transparent: true,
      depthWrite: false,
      blending: AdditiveBlending,
    })

    const starPoints = new Points(starGeo, starMat)
    scene.add(starPoints)

    // 2. 3D Floating Mitochondria
    const textureLoader = new TextureLoader()
    const mitoTexture = showMitochondria ? textureLoader.load(mitochondriaImg) : null
    if (mitoTexture) mitoTexture.colorSpace = SRGBColorSpace

    const mitoGeo = showMitochondria ? new PlaneGeometry(1, 434 / 986) : null
    const mitoSpecs = showMitochondria ? [
      { x: -8.1, y: 4.2, z: 3.2, scale: 2.7, opacity: 0.76, speed: 0.45, phase: 0.2 },
      { x: 8.2, y: 3.1, z: 3.0, scale: 2.8, opacity: 0.73, speed: 0.38, phase: 1.4 },
      { x: -8.4, y: -0.6, z: 3.8, scale: 2.5, opacity: 0.72, speed: 0.52, phase: 2.3 },
      { x: 8.3, y: -2.2, z: 3.2, scale: 2.7, opacity: 0.75, speed: 0.42, phase: 3.1 },
      { x: -8.2, y: -4.4, z: 2.8, scale: 2.8, opacity: 0.72, speed: 0.35, phase: 4.0 },
      { x: 8.0, y: -4.8, z: 3.2, scale: 2.5, opacity: 0.74, speed: 0.48, phase: 5.1 },
      { x: -8.7, y: 5.1, z: 1.0, scale: 2.3, opacity: 0.68, speed: 0.4, phase: 1.9 },
      { x: 8.6, y: 4.8, z: 1.4, scale: 2.4, opacity: 0.7, speed: 0.44, phase: 3.8 },
    ] : []

    const mitoMeshes = mitoSpecs.map((spec) => {
      const mat = new MeshBasicMaterial({
        map: mitoTexture,
        transparent: true,
        opacity: spec.opacity,
        depthWrite: false,
        side: DoubleSide,
      })
      const mesh = new Mesh(mitoGeo, mat)
      mesh.position.set(spec.x, spec.y, spec.z)
      mesh.scale.setScalar(spec.scale)
      mesh.userData = { ...spec }
      scene.add(mesh)
      return mesh
    })

    // Subtle pointer parallax
    const pointer = { targetX: 0, targetY: 0 }
    const handlePointerMove = (e) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 1.4
      pointer.targetY = -(e.clientY / window.innerHeight - 0.5) * 1.0
    }

    const handleResize = () => {
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2)
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setPixelRatio(nextDpr)
      renderer.setSize(window.innerWidth, window.innerHeight, false)
      starMat.uniforms.uPixelRatio.value = nextDpr
    }

    window.addEventListener('resize', handleResize)
    if (!reducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
    }

    const clock = new Clock()
    let rafId = 0

    const animate = () => {
      const elapsed = clock.getElapsedTime()

      if (!reducedMotion) {
        starMat.uniforms.uTime.value = elapsed
        starPoints.rotation.y = elapsed * 0.008
        starPoints.rotation.x = Math.sin(elapsed * 0.05) * 0.02

        camera.position.x += (pointer.targetX - camera.position.x) * 0.035
        camera.position.y += (pointer.targetY - camera.position.y) * 0.035
        camera.lookAt(0, 0, 0)

        for (let i = 0; i < mitoMeshes.length; i++) {
          const m = mitoMeshes[i]
          const { x, y, speed, phase } = m.userData
          m.position.x = x + Math.sin(elapsed * speed + phase) * 0.55
          m.position.y = y + Math.cos(elapsed * speed * 0.85 + phase) * 0.45
          m.rotation.x = Math.sin(elapsed * speed * 0.7 + phase) * 0.32
          m.rotation.y = Math.cos(elapsed * speed * 0.6 + phase) * 0.42
          m.rotation.z = Math.sin(elapsed * speed * 0.5 + phase) * 0.25
        }
      }

      renderer.render(scene, camera)
      if (!reducedMotion) {
        rafId = requestAnimationFrame(animate)
      }
    }

    animate()

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('pointermove', handlePointerMove)
      starGeo.dispose()
      starMat.dispose()
      mitoGeo?.dispose()
      mitoTexture?.dispose()
      mitoMeshes.forEach((m) => m.material.dispose())
      renderer.dispose()
    }
  }, [showMitochondria])

  return (
    <>
      <div className="cosmic-bg" aria-hidden="true" />
      <canvas ref={canvasRef} id="starfield" aria-hidden="true" />
    </>
  )
}
