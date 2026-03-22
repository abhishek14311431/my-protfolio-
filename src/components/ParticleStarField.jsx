import { useEffect, useRef } from 'react'

const PARTICLE_COUNT = 180
const MIN_RADIUS = 0.5
const MAX_RADIUS = 2
const MIN_OPACITY = 0.3
const MAX_OPACITY = 0.9
const MIN_SPEED = 0.1
const MAX_SPEED = 0.3
const LINK_DISTANCE = 120
const BACKGROUND_COLOR = '#080A0D'
const HERO_COLOR = '#B8FF3C'

const randomBetween = (min, max) => Math.random() * (max - min) + min

const createParticle = (width, height) => {
  const angle = randomBetween(0, Math.PI * 2)
  const speed = randomBetween(MIN_SPEED, MAX_SPEED)
  const radius = randomBetween(MIN_RADIUS, MAX_RADIUS)

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius,
    opacity: randomBetween(MIN_OPACITY, MAX_OPACITY),
    grayTone: Math.floor(randomBetween(220, 255)),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    isHero: false,
    pulsePhase: randomBetween(0, Math.PI * 2),
    pulseSpeed: randomBetween(0.012, 0.02),
    pulseStrength: randomBetween(0.2, 0.38),
  }
}

export default function ParticleStarField() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined

    const ctx = canvas.getContext('2d')
    if (!ctx) return undefined

    let rafId = 0
    let width = 0
    let height = 0
    let particles = []

    const assignHeroStars = () => {
      const heroCount = Math.random() < 0.5 ? 2 : 3
      const available = [...Array(particles.length).keys()]

      for (let i = 0; i < heroCount; i += 1) {
        const pickIndex = Math.floor(Math.random() * available.length)
        const particleIndex = available.splice(pickIndex, 1)[0]
        particles[particleIndex].isHero = true
      }
    }

    const resizeCanvas = () => {
      width = window.innerWidth
      height = window.innerHeight

      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      if (particles.length === 0) {
        particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle(width, height))
        assignHeroStars()
        return
      }

      particles.forEach((particle) => {
        if (particle.x < 0 || particle.x > width) {
          particle.x = Math.random() * width
        }
        if (particle.y < 0 || particle.y > height) {
          particle.y = Math.random() * height
        }
      })
    }

    const drawParticle = (particle) => {
      const pulse = particle.isHero
        ? 1 + Math.sin(particle.pulsePhase) * particle.pulseStrength
        : 1

      const radius = particle.radius * pulse
      ctx.beginPath()
      ctx.arc(particle.x, particle.y, radius, 0, Math.PI * 2)

      if (particle.isHero) {
        ctx.fillStyle = HERO_COLOR
      } else {
        ctx.fillStyle = `rgba(${particle.grayTone}, ${particle.grayTone}, ${particle.grayTone}, ${particle.opacity})`
      }

      ctx.fill()
    }

    const drawLinks = () => {
      ctx.strokeStyle = 'rgba(184, 255, 60, 0.08)'
      ctx.lineWidth = 0.4

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distance = Math.hypot(dx, dy)

          if (distance > LINK_DISTANCE) continue

          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()
        }
      }
    }

    const updateParticles = () => {
      particles.forEach((particle) => {
        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0) particle.x = width
        if (particle.x > width) particle.x = 0
        if (particle.y < 0) particle.y = height
        if (particle.y > height) particle.y = 0

        if (particle.isHero) {
          particle.pulsePhase += particle.pulseSpeed
        }
      })
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height)
      ctx.fillStyle = BACKGROUND_COLOR
      ctx.fillRect(0, 0, width, height)

      drawLinks()
      particles.forEach(drawParticle)
      updateParticles()

      rafId = window.requestAnimationFrame(render)
    }

    resizeCanvas()
    render()

    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        zIndex: -1,
        pointerEvents: 'none',
      }}
    />
  )
}
