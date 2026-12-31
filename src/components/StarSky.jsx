import { useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import './StarSky.css'



const COUNT = 12000 // 은하를 이루는 별 개수
const ARMS = 3 // 은하 팔 개수
const RADIUS = 5 // 은하 크기
const NEAR = 3.5 // 가장 가까운 카메라 거리
const FAR = 12.5 // 가장 먼 카메라 거리

function createGalaxy(){
  const positions = new Float32Array(COUNT * 3)
  const colors = new Float32Array(COUNT * 3)
  const inside = new THREE.Color('#ff8a3d') // 가운데 색
  const outside = new THREE.Color('#3d5afe') // 바깥 색


  const scatter = (r) => (Math.random() - 0.5) * Math.random() * (r * 0.5 + 0.4)
  for (let i = 0; i < COUNT; i++) {
    const r = Math.random() ** 1.5 * RADIUS // 가운데에서 떨어진 거리
    const arm = ((i % ARMS) / ARMS) * Math.PI * 2 // 몇 번째 팔인지
    const angle = arm + r * 0.9 // 멀수록 더 돌리기 → 소용돌이 모양

    positions[i * 3] = Math.cos(angle) * r + scatter(r)
    positions[i * 3 + 1] = scatter(r) * 0.6
    positions[i * 3 + 2] = Math.sin(angle) * r + scatter(r)

    // 가운데 색에서 바깥 색으로 섞기
    const color = inside.clone().lerp(outside, r / RADIUS)
    color.toArray(colors, i * 3)
  }
  return { positions, colors }
}
const galaxy = createGalaxy() // 한 번만 만들기
function Galaxy({ distance }) {
  const tiltRef = useRef(null) // 마우스를 따라 기울기
  const spinRef = useRef(null) // 계속 돌기
  useFrame((state, delta) => {
    spinRef.current.rotation.y += delta * 0.08

    // 남은 거리의 4%씩 다가가기 → 부드럽게 따라옴
    const tilt = tiltRef.current.rotation
    tilt.x += (-state.pointer.y * 0.35 - tilt.x) * 0.04
    tilt.z += (-state.pointer.x * 0.35 - tilt.z) * 0.04

    // 카메라도 목표 거리까지 부드럽게 다가가기
    const now = state.camera.position.length() // 지금 은하까지의 거리
    state.camera.position.setLength(now + (distance - now) * 0.06)
  })
  return (
    <group ref={tiltRef}>
      <points ref={spinRef}>
          <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[galaxy.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[galaxy.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          vertexColors
          size={0.035}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
const StarSky = () => {
  const [distance, setDistance] = useState(7.5) // 카메라와 은하의 거리

  return (
    <section className="sky">
      <Canvas camera={{ position: [0, 3.6, 6.6], fov: 50 }}>
        <Stars radius={60} depth={40} count={2500} factor={4} fade speed={1} />
        <Galaxy distance={distance} />
      </Canvas>
      <h2>마우스를 움직여 보세요</h2>
      <div className="zoom">
        <button
          type="button"
          aria-label="확대"
          disabled={distance <= NEAR}
          onClick={() => setDistance(distance - 1)}
        >
          +
        </button>
        <button
          type="button"
          aria-label="축소"
          disabled={distance >= FAR}
          onClick={() => setDistance(distance + 1)}
        >
          −
        </button>
      </div>
    </section>
  )
}

export default StarSky