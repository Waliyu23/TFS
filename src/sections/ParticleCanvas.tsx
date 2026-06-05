import { useEffect, useRef } from 'react'
import * as THREE from 'three'

const PARTICLE_COUNT = 12000
const CONNECTION_THRESHOLD = 12.5
const MOUSE_RADIUS = 10
const MOUSE_FORCE = 0.08
const ROTATION_SPEED = 0.0004
const CUBE_SIZE = 60

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x0A1628)
    scene.fog = new THREE.Fog(0x0A1628, 40, 110)

    const width = container.clientWidth
    const height = container.clientHeight
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 150)
    camera.position.z = 30

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
    renderer.setSize(width, height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

    const mousePosition = { x: 0, y: 0 }
    const raycaster = new THREE.Raycaster()
    const mouse2D = new THREE.Vector2()

    // Invisible hit plane for raycasting
    const hitPlaneGeom = new THREE.PlaneGeometry(200, 200)
    const hitPlaneMat = new THREE.MeshBasicMaterial({ visible: false })
    const hitPlane = new THREE.Mesh(hitPlaneGeom, hitPlaneMat)
    hitPlane.name = 'hitPlane'
    scene.add(hitPlane)

    // Create particles
    const positions = new Float32Array(PARTICLE_COUNT * 3)
    const colors: number[] = []
    const randomness: number[] = []

    const d = Math.cbrt(PARTICLE_COUNT)
    const step = CUBE_SIZE / d

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const xi = i % d
      const yi = ((i / d) | 0) % d
      const zi = (i / (d * d)) | 0

      let x = -CUBE_SIZE / 2 + xi * step + (Math.random() - 0.5) * step * 0.6
      let y = -CUBE_SIZE / 2 + yi * step + (Math.random() - 0.5) * step * 0.6
      let z = -CUBE_SIZE / 2 + zi * step + (Math.random() - 0.5) * step * 0.6

      positions[i * 3] = x
      positions[i * 3 + 1] = y
      positions[i * 3 + 2] = z

      randomness[i] = Math.random()

      colors.push(0.55, 0.11, 0.17)
    }

    // Particle geometry and shader material
    const particlesGeom = new THREE.BufferGeometry()
    particlesGeom.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    particlesGeom.setAttribute('color', new THREE.BufferAttribute(new Float32Array(colors), 3))
    particlesGeom.setAttribute(
      'randomness',
      new THREE.BufferAttribute(new Float32Array(randomness), 1)
    )

    const particleVertexShader = `
      attribute float randomness;
      attribute float size;
      varying vec3 vColor;
      varying float vRandomness;
      uniform float uTime;
      void main() {
        vColor = color;
        vRandomness = randomness;
        vec3 p = position;
        vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = 2.0 * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `

    const particleFragmentShader = `
      uniform float uTime;
      varying vec3 vColor;
      varying float vRandomness;
      void main() {
        vec2 uv = gl_PointCoord.xy - 0.5;
        float dist = length(uv);
        float alpha = 1.0 - smoothstep(0.4, 0.5, dist);
        gl_FragColor = vec4(vColor + vRandomness * 0.1, alpha * 0.8);
      }
    `

    const particlesMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: particleVertexShader,
      fragmentShader: particleFragmentShader,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
    })

    const particles = new THREE.Points(particlesGeom, particlesMat)
    scene.add(particles)

    // Line geometry and material
    const lineGeom = new THREE.BufferGeometry()

    const lineVertexShader = `
      attribute vec3 color;
      varying vec3 vColor;
      void main() {
        vColor = color;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `

    const lineFragmentShader = `
      uniform float uTime;
      varying vec3 vColor;
      void main() {
        gl_FragColor = vec4(vColor, 0.5);
      }
    `

    const lineMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: lineVertexShader,
      fragmentShader: lineFragmentShader,
      transparent: true,
      depthWrite: false,
      vertexColors: true,
    })

    const lines = new THREE.LineSegments(lineGeom, lineMat)
    scene.add(lines)

    const clock = new THREE.Clock()
    let animationFrameId: number
    let isVisible = true

    function updateEdges() {
      const posArray = particlesGeom.attributes.position.array as Float32Array
      const pCount = particlesGeom.attributes.position.count
      const mousePos = particles.userData.mousePos3D || new THREE.Vector3(9999, 9999, 9999)

      const newPositions: number[] = []
      const newColors: number[] = []
      const connectionColor = [0.55, 0.11, 0.17]
      const highlightColor = [0.65, 0.14, 0.20]

      for (let i = 0; i < pCount; i++) {
        const ix = i * 3
        const iy = i * 3 + 1
        const iz = i * 3 + 2

        const px = posArray[ix]
        const py = posArray[iy]
        const pz = posArray[iz]

        const dx = px - mousePos.x
        const dy = py - mousePos.y
        const dz = pz - mousePos.z
        const distMouse = Math.sqrt(dx * dx + dy * dy + dz * dz)

        const mouseInteractionRadius = MOUSE_RADIUS
        const mouseForce = Math.exp(-Math.pow(distMouse / mouseInteractionRadius, 2) * 0.5)

        if (distMouse < mouseInteractionRadius && distMouse > 0.1) {
          posArray[ix] += (dx / distMouse) * mouseForce * MOUSE_FORCE
          posArray[iy] += (dy / distMouse) * mouseForce * MOUSE_FORCE
          posArray[iz] += (dz / distMouse) * mouseForce * MOUSE_FORCE
        }

        const isHighlighted = distMouse < mouseInteractionRadius * 2.0 ? 1 : 0

        for (let j = i + 1; j < Math.min(pCount, i + 20); j++) {
          const jx = j * 3
          const jy = j * 3 + 1
          const jz = j * 3 + 2

          const px2 = posArray[jx]
          const py2 = posArray[jy]
          const pz2 = posArray[jz]

          const dx2 = px - px2
          const dy2 = py - py2
          const dz2 = pz - pz2
          const dist = Math.sqrt(dx2 * dx2 + dy2 * dy2 + dz2 * dz2)

          if (dist < CONNECTION_THRESHOLD) {
            const alpha = 1 - dist / CONNECTION_THRESHOLD
            if (isHighlighted) {
              newPositions.push(px, py, pz, px2, py2, pz2)
              newColors.push(
                highlightColor[0], highlightColor[1], highlightColor[2],
                highlightColor[0], highlightColor[1], highlightColor[2]
              )
            } else if (alpha > 0.05) {
              newPositions.push(px, py, pz, px2, py2, pz2)
              newColors.push(
                connectionColor[0], connectionColor[1], connectionColor[2],
                connectionColor[0], connectionColor[1], connectionColor[2]
              )
            }
          }
        }
      }

      lineGeom.setAttribute(
        'position',
        new THREE.BufferAttribute(new Float32Array(newPositions), 3)
      )
      lineGeom.setAttribute(
        'color',
        new THREE.BufferAttribute(new Float32Array(newColors), 3)
      )
      lineGeom.attributes.position.needsUpdate = true
      lineGeom.attributes.color.needsUpdate = true

      particlesGeom.attributes.position.needsUpdate = true
    }

    function animate() {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(animate)
        return
      }

      animationFrameId = requestAnimationFrame(animate)
      const time = clock.getElapsedTime()

      particlesMat.uniforms.uTime.value = time
      lineMat.uniforms.uTime.value = time

      particles.rotation.y = time * ROTATION_SPEED
      lines.rotation.y = time * ROTATION_SPEED

      raycaster.setFromCamera(mouse2D, camera)
      const intersects = raycaster.intersectObject(hitPlane)

      if (intersects.length > 0) {
        const point = intersects[0].point
        mousePosition.x = point.x
        mousePosition.y = point.y
        mousePosition.x = point.z
        particles.userData.mousePos3D = point.clone()
        lines.userData.mousePos3D = point.clone()
      }

      updateEdges()
      renderer.render(scene, camera)
    }

    animate()

    function handleResize() {
      if (!container) return
      const w = container.clientWidth
      const h = container.clientHeight
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      renderer.setSize(w, h)
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    }

    window.addEventListener('resize', handleResize)

    function handleMouseMove(e: MouseEvent) {
      mouse2D.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse2D.y = -(e.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)

    // IntersectionObserver to pause when not visible
    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0].isIntersecting
      },
      { rootMargin: '200px' }
    )
    observer.observe(container)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      observer.disconnect()
      renderer.dispose()
      particlesGeom.dispose()
      lineGeom.dispose()
      particlesMat.dispose()
      lineMat.dispose()
    }
  }, [])

  return (
    <div ref={containerRef} className="absolute inset-0" style={{ zIndex: 0 }}>
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
        }}
      />
    </div>
  )
}
