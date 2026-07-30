import { useEffect, useMemo, useState } from "react"
import { initParticlesEngine, Particles } from "@tsparticles/react"
import { loadSlim } from "@tsparticles/slim"
import type { ISourceOptions } from "@tsparticles/engine"

import type { OccasionSlug } from "@/data/occasions"

// Small inline petal shape so particles read as flower petals, not plain circles.
const PETAL_SVG =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'><path d='M16 2C22 8 24 16 16 30C8 16 10 8 16 2Z' fill='%23D46A8C'/></svg>`,
  )

function useReducedMotionOrSmallScreen() {
  const [disabled, setDisabled] = useState(true)

  useEffect(() => {
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sizeQuery = window.matchMedia("(min-width: 768px)")

    function update() {
      setDisabled(reduceQuery.matches || !sizeQuery.matches)
    }
    update()

    reduceQuery.addEventListener("change", update)
    sizeQuery.addEventListener("change", update)
    return () => {
      reduceQuery.removeEventListener("change", update)
      sizeQuery.removeEventListener("change", update)
    }
  }, [])

  return disabled
}

let enginePromise: Promise<void> | null = null
function useParticlesEngine() {
  const [ready, setReady] = useState(false)
  useEffect(() => {
    if (!enginePromise) {
      enginePromise = initParticlesEngine(async (engine) => {
        await loadSlim(engine)
      })
    }
    enginePromise.then(() => setReady(true))
  }, [])
  return ready
}

const baseOptions: ISourceOptions = {
  fullScreen: { enable: false },
  fpsLimit: 60,
  detectRetina: true,
  particles: {
    number: { value: 0 },
    opacity: { value: 1 },
  },
}

function optionsFor(occasion: OccasionSlug): ISourceOptions {
  if (occasion === "weddings") {
    return {
      ...baseOptions,
      particles: {
        number: { value: 26, density: { enable: true, width: 1600, height: 1200 } },
        shape: { type: "image", options: { image: { src: PETAL_SVG, width: 32, height: 32 } } },
        size: { value: { min: 8, max: 16 } },
        opacity: { value: { min: 0.5, max: 0.9 } },
        rotate: { value: { min: 0, max: 360 }, animation: { enable: true, speed: 6 } },
        move: {
          enable: true,
          direction: "bottom",
          speed: { min: 0.6, max: 1.6 },
          straight: false,
          random: true,
          outModes: { default: "out" },
        },
      },
    }
  }

  if (occasion === "birthdays") {
    return {
      ...baseOptions,
      particles: {
        number: { value: 34, density: { enable: true, width: 1600, height: 1200 } },
        shape: { type: ["square", "circle"] },
        color: { value: ["#D46A8C", "#C9A15A", "#3F6B4F", "#FBF7F2", "#E0C48A"] },
        size: { value: { min: 4, max: 9 } },
        opacity: { value: { min: 0.7, max: 1 } },
        rotate: { value: { min: 0, max: 360 }, animation: { enable: true, speed: 12 } },
        move: {
          enable: true,
          direction: "bottom",
          gravity: { enable: true, acceleration: 4 },
          speed: { min: 2, max: 5 },
          straight: false,
          random: true,
          outModes: { default: "out" },
        },
      },
    }
  }

  return {
    ...baseOptions,
    particles: {
      number: { value: 30, density: { enable: true, width: 1600, height: 1200 } },
      shape: { type: "star", options: { star: { sides: 4 } } },
      color: { value: ["#C9A15A", "#FBF7F2"] },
      size: { value: { min: 2, max: 5 } },
      opacity: {
        value: { min: 0.15, max: 0.9 },
        animation: { enable: true, speed: 1.4, sync: false, startValue: "random" },
      },
      move: {
        enable: true,
        direction: "top",
        speed: { min: 0.2, max: 0.6 },
        random: true,
        outModes: { default: "out" },
      },
    },
  }
}

export function HeroParticles({ occasion }: { occasion: OccasionSlug }) {
  const disabled = useReducedMotionOrSmallScreen()
  const engineReady = useParticlesEngine()
  const options = useMemo(() => optionsFor(occasion), [occasion])

  if (disabled || !engineReady) return null

  return (
    <Particles
      id={`hero-particles-${occasion}`}
      className="pointer-events-none absolute inset-0"
      options={options}
    />
  )
}
