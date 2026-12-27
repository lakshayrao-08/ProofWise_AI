import { Component, useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { VerificationArtwork } from './VerificationArtwork'

function hasWebGLSupport() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    )
  } catch {
    return false
  }
}

class SceneErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function createRoundedRectShape(width, height, radius) {
  const s = new THREE.Shape()
  const hw = width / 2
  const hh = height / 2
  s.moveTo(-hw + radius, -hh)
  s.lineTo(hw - radius, -hh)
  s.quadraticCurveTo(hw, -hh, hw, -hh + radius)
  s.lineTo(hw, hh - radius)
  s.quadraticCurveTo(hw, hh, hw - radius, hh)
  s.lineTo(-hw + radius, hh)
  s.quadraticCurveTo(-hw, hh, -hw, hh - radius)
  s.lineTo(-hw, -hh + radius)
  s.quadraticCurveTo(-hw, -hh, -hw + radius, -hh)
  return s
}

function createShieldShape() {
  const s = new THREE.Shape()
  s.moveTo(0, 0.72)
  s.lineTo(0.56, 0.46)
  s.bezierCurveTo(0.58, -0.05, 0.42, -0.45, 0, -0.74)
  s.bezierCurveTo(-0.42, -0.45, -0.58, -0.05, -0.56, 0.46)
  s.closePath()
  return s
}

function createCheckmarkShape() {
  const s = new THREE.Shape()
  // Crisp geometric checkmark path
  s.moveTo(-0.22, -0.01)
  s.lineTo(-0.15, -0.08)
  s.lineTo(-0.04, 0.04)
  s.lineTo(0.2, -0.21)
  s.lineTo(0.27, -0.14)
  s.lineTo(-0.04, 0.19)
  s.closePath()
  return s
}

// Deterministic pseudo-random generator (keeps render pure and SSR/lint safe)
function buildParticlePositions(count) {
  const arr = new Float32Array(count * 3)
  let seed = 4821
  const rand = () => {
    seed = (seed * 16807) % 2147483647
    return (seed - 1) / 2147483646
  }
  for (let i = 0; i < count; i++) {
    const angle = rand() * Math.PI * 2
    const radius = 2.0 + rand() * 2.2
    arr[i * 3] = Math.cos(angle) * radius
    arr[i * 3 + 1] = (rand() - 0.5) * 3.8
    arr[i * 3 + 2] = (rand() - 0.5) * 2.8 - 0.6
  }
  return arr
}

const PARTICLE_POSITIONS = buildParticlePositions(52)

function GlassDocument() {
  const geometry = useMemo(() => {
    const shape = createRoundedRectShape(1.9, 2.52, 0.18)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 4,
    })
    geo.center()
    return geo
  }, [])

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 26), [geometry])

  useEffect(() => {
    return () => {
      geometry.dispose()
      edges.dispose()
    }
  }, [geometry, edges])

  return (
    <group position={[-0.2, 0.04, 0]} rotation={[0.04, -0.18, 0.02]}>
      {/* Main translucent glass body */}
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#1d4a36"
          transparent
          opacity={0.44}
          roughness={0.14}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
          reflectivity={0.9}
        />
      </mesh>

      {/* Hairline glass edge highlight */}
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#d8eab0" transparent opacity={0.32} />
      </lineSegments>

      {/* Top header accent strip */}
      <mesh position={[-0.36, 0.86, 0.075]}>
        <boxGeometry args={[0.72, 0.085, 0.015]} />
        <meshStandardMaterial color="#c8e36a" emissive="#8aa938" emissiveIntensity={0.45} roughness={0.3} />
      </mesh>

      {/* Subtle evidence lines */}
      {[0.56, 0.34, 0.12, -0.18, -0.4, -0.62].map((y, idx) => (
        <mesh
          key={y}
          position={[idx === 5 ? -0.22 : -0.06, y, 0.075]}
        >
          <boxGeometry args={[idx === 5 ? 0.92 : idx % 2 === 0 ? 1.24 : 1.02, 0.055, 0.012]} />
          <meshStandardMaterial
            color={idx === 2 ? '#c8e36a' : '#e6ebe3'}
            transparent
            opacity={idx === 2 ? 0.72 : 0.34}
            roughness={0.45}
          />
        </mesh>
      ))}
    </group>
  )
}

function SecurityShield() {
  const { shieldGeo, checkGeo, shieldEdges } = useMemo(() => {
    const sg = new THREE.ExtrudeGeometry(createShieldShape(), {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.03,
      bevelSegments: 4,
    })
    sg.center()

    const cg = new THREE.ExtrudeGeometry(createCheckmarkShape(), {
      depth: 0.05,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.01,
      bevelSegments: 2,
    })
    cg.center()

    return {
      shieldGeo: sg,
      checkGeo: cg,
      shieldEdges: new THREE.EdgesGeometry(sg, 28),
    }
  }, [])

  useEffect(() => {
    return () => {
      shieldGeo.dispose()
      checkGeo.dispose()
      shieldEdges.dispose()
    }
  }, [shieldGeo, checkGeo, shieldEdges])

  return (
    <group position={[0.88, -0.5, 0.62]} rotation={[-0.04, -0.28, 0.04]} scale={0.96}>
      <mesh geometry={shieldGeo}>
        <meshPhysicalMaterial
          color="#133325"
          roughness={0.22}
          metalness={0.58}
          clearcoat={0.9}
          clearcoatRoughness={0.14}
        />
      </mesh>
      <lineSegments geometry={shieldEdges}>
        <lineBasicMaterial color="#c8e36a" transparent opacity={0.58} />
      </lineSegments>
      {/* Dimensional checkmark */}
      <mesh geometry={checkGeo} position={[0, 0.03, 0.11]} rotation={[Math.PI, 0, 0]}>
        <meshStandardMaterial
          color="#c8e36a"
          emissive="#c8e36a"
          emissiveIntensity={0.62}
          roughness={0.25}
          metalness={0.25}
        />
      </mesh>
    </group>
  )
}

function FloatingCard({ position, rotation, width = 0.88, height = 0.54, accent = '#c8e36a' }) {
  const geometry = useMemo(() => {
    const shape = createRoundedRectShape(width, height, 0.08)
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.04,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 2,
    })
    geo.center()
    return geo
  }, [width, height])

  const edges = useMemo(() => new THREE.EdgesGeometry(geometry, 26), [geometry])

  useEffect(() => {
    return () => {
      geometry.dispose()
      edges.dispose()
    }
  }, [geometry, edges])

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial
          color="#1b3e2e"
          transparent
          opacity={0.56}
          roughness={0.18}
          metalness={0.2}
          clearcoat={0.85}
        />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial color="#dce8d8" transparent opacity={0.26} />
      </lineSegments>
      <mesh position={[-width * 0.22, height * 0.18, 0.036]}>
        <boxGeometry args={[width * 0.32, 0.055, 0.01]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[-width * 0.08, -height * 0.12, 0.036]}>
        <boxGeometry args={[width * 0.58, 0.04, 0.01]} />
        <meshStandardMaterial color="#e8ece6" transparent opacity={0.42} />
      </mesh>
    </group>
  )
}

function VerificationComposition({ reducedMotion }) {
  const rootRef = useRef(null)
  const orbitOneRef = useRef(null)
  const orbitTwoRef = useRef(null)
  const cardOneRef = useRef(null)
  const cardTwoRef = useRef(null)
  const cardThreeRef = useRef(null)
  const shieldRef = useRef(null)
  const particlesRef = useRef(null)

  const particleGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(PARTICLE_POSITIONS, 3))
    return geo
  }, [])

  useEffect(() => {
    return () => particleGeo.dispose()
  }, [particleGeo])

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05)
    const t = state.clock.elapsedTime

    // Subtle pointer parallax
    if (rootRef.current) {
      const targetY = state.pointer.x * 0.22
      const targetX = -state.pointer.y * 0.14
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetY,
        dt * 3.2
      )
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetX,
        dt * 3.2
      )
    }

    if (reducedMotion) return

    if (orbitOneRef.current) orbitOneRef.current.rotation.z += dt * 0.14
    if (orbitTwoRef.current) orbitTwoRef.current.rotation.z -= dt * 0.09
    if (particlesRef.current) particlesRef.current.rotation.y += dt * 0.025

    if (cardOneRef.current) cardOneRef.current.position.y = 1.08 + Math.sin(t * 1.1) * 0.08
    if (cardTwoRef.current) cardTwoRef.current.position.y = 0.72 + Math.sin(t * 0.9 + 1.8) * 0.09
    if (cardThreeRef.current) cardThreeRef.current.position.y = -1.16 + Math.sin(t * 1.2 + 3.4) * 0.07
    if (shieldRef.current) shieldRef.current.position.y = Math.sin(t * 1.05 + 0.7) * 0.06
  })

  return (
    <group ref={rootRef} scale={0.96}>
      {/* Main glass verification document */}
      <GlassDocument />

      {/* Dimensional shield floating forward */}
      <group ref={shieldRef}>
        <SecurityShield />
      </group>

      {/* Small floating evidence cards */}
      <group ref={cardOneRef} position={[-1.48, 1.08, 0.34]}>
        <FloatingCard position={[0, 0, 0]} rotation={[0.08, 0.34, -0.06]} width={0.86} height={0.5} />
      </group>
      <group ref={cardTwoRef} position={[1.45, 0.72, -0.25]}>
        <FloatingCard
          position={[0, 0, 0]}
          rotation={[-0.08, -0.36, 0.05]}
          width={0.78}
          height={0.48}
          accent="#e6efe4"
        />
      </group>
      <group ref={cardThreeRef} position={[-1.22, -1.16, 0.42]}>
        <FloatingCard position={[0, 0, 0]} rotation={[-0.06, 0.25, 0.04]} width={0.8} height={0.46} />
      </group>

      {/* Slowly rotating orbital rings */}
      <group ref={orbitOneRef} rotation={[1.18, 0.26, 0]}>
        <mesh>
          <torusGeometry args={[2.08, 0.012, 16, 128]} />
          <meshStandardMaterial
            color="#c8e36a"
            emissive="#c8e36a"
            emissiveIntensity={0.45}
            transparent
            opacity={0.62}
            roughness={0.3}
          />
        </mesh>
        <mesh position={[2.08, 0, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial color="#c8e36a" emissive="#c8e36a" emissiveIntensity={0.85} />
        </mesh>
      </group>

      <group ref={orbitTwoRef} rotation={[1.42, -0.58, 0.4]}>
        <mesh>
          <torusGeometry args={[2.46, 0.008, 16, 128]} />
          <meshStandardMaterial color="#f7f7f2" transparent opacity={0.22} roughness={0.4} />
        </mesh>
        <mesh position={[-2.46, 0, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial color="#f7f7f2" emissive="#dce8d8" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Subtle ambient dust particles */}
      <points ref={particlesRef} geometry={particleGeo}>
        <pointsMaterial
          color="#c8e36a"
          size={0.032}
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  )
}

export function VerificationScene3D() {
  const [webglReady, setWebglReady] = useState(hasWebGLSupport)
  const [reducedMotion, setReducedMotion] = useState(() => {
    try {
      return Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
    } catch {
      return false
    }
  })

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return undefined
    const handleChange = (event) => setReducedMotion(event.matches)
    mq.addEventListener?.('change', handleChange)
    return () => mq.removeEventListener?.('change', handleChange)
  }, [])

  if (!webglReady) {
    return <VerificationArtwork />
  }

  return (
    <SceneErrorBoundary fallback={<VerificationArtwork />}>
      <div className="relative h-[300px] w-full sm:h-[360px] lg:h-[420px]">
        <Canvas
          dpr={[1, 2]}
          camera={{ position: [0, 0.12, 5.7], fov: 38 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault()
              setWebglReady(false)
            })
          }}
        >
          {/* Ambient, key, rim, and lime accent lighting */}
          <ambientLight intensity={0.75} color="#dcebe2" />
          <directionalLight position={[4, 5, 6]} intensity={2.2} color="#f7f7f2" />
          <directionalLight position={[-5, 2, -3]} intensity={1.1} color="#9bc7ae" />
          <pointLight position={[2.2, -1.2, 2.5]} intensity={2.4} distance={8} color="#c8e36a" />
          <pointLight position={[-2.4, 2.0, 1.8]} intensity={1.0} distance={7} color="#ffffff" />

          <VerificationComposition reducedMotion={reducedMotion} />
        </Canvas>
      </div>
    </SceneErrorBoundary>
  )
}
