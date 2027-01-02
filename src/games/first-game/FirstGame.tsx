import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Bull } from './Bull'
import styles from './FirstGame.module.css'
import { createMoo } from './moo'
import grassImage from './grass.svg'
import field from './field.svg'
import { eat, initialGrass, sites, type Point } from './meadow'

function position({ x, y }: Point) {
  return { left: x / 10 + '%', top: y / 5 + '%' }
}

export default function FirstGame() {
  const { t } = useTranslation()
  const [grass, setGrass] = useState(initialGrass)
  const [bullPosition, setBullPosition] = useState(sites[6])
  const [sad, setSad] = useState(false)
  const [left, setLeft] = useState(false)
  const frame = useRef(0)
  const [walking, setWalking] = useState(false)
  const audio = useRef<ReturnType<typeof createMoo> | null>(null)
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current)
      audio.current?.close()
    },
    [],
  )

  function walk(target: Point) {
    cancelAnimationFrame(frame.current)
    if (window.AudioContext) {
      try {
        audio.current ??= createMoo()
        audio.current.resume()
      } catch {
        /* Sound is optional on restricted devices. */
      }
    }
    setWalking(true)
    const start = performance.now()
    const dx = target.x - bullPosition.x,
      dy = target.y - bullPosition.y
    if (dx) setLeft(dx < 0)
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0
      : Math.hypot(dx, dy) * 1.6
    function step(now: number) {
      const progress = duration
        ? Math.min(1, Math.max(0, (now - start) / duration))
        : 1
      setBullPosition({
        x: bullPosition.x + dx * progress,
        y: bullPosition.y + dy * progress,
      })
      if (progress < 1) frame.current = requestAnimationFrame(step)
      else {
        setWalking(false)
        const foundGrass = grass.some(({ site }) => site === target)
        setSad(!foundGrass)
        if (foundGrass) {
          setGrass(eat(grass, target))
        }
        void audio.current?.play(foundGrass ? 'happy' : 'sad')
      }
    }
    frame.current = requestAnimationFrame(step)
  }

  return (
    <section className="rounded-panel overflow-hidden bg-linear-to-b from-[#bee87a] to-[#86d769] select-none">
      <div className="flex flex-wrap items-center justify-center gap-3 px-4 pt-4 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-6 sm:pt-6">
        <Link
          className="bg-paper justify-self-start rounded-full px-4 py-3 font-bold hover:underline"
          to="/games"
        >
          <span aria-hidden="true">← </span>
          {t('back')}
        </Link>
        <p className="text-center text-xl font-black sm:text-2xl lg:text-3xl">
          {t('firstGame.message')}
        </p>
      </div>
      <div
        className="relative aspect-2/1 cursor-pointer bg-cover"
        style={{ backgroundImage: `url("${field}")` }}
        onClick={(event) => {
          const box = event.currentTarget.getBoundingClientRect()
          walk({
            x: Math.max(
              100,
              Math.min(900, (1000 * (event.clientX - box.left)) / box.width),
            ),
            y: Math.max(
              90,
              Math.min(410, (500 * (event.clientY - box.top)) / box.height),
            ),
          })
        }}
      >
        {grass.map(({ site, scale }, index) => (
          <button
            key={index}
            aria-label={t('firstGame.grass', { number: index + 1 })}
            style={{ ...position(site), width: `${15 * scale}%` }}
            className="absolute grid -translate-1/2 cursor-pointer place-items-center rounded-full hover:brightness-110"
            onClick={(event) => {
              event.stopPropagation()
              walk(site)
            }}
          >
            <Grass />
          </button>
        ))}
        <Bull
          sad={sad}
          aria-busy={walking}
          role="img"
          aria-label={t(sad ? 'firstGame.sad' : 'firstGame.happy')}
          data-testid="bull"
          className={`pointer-events-none absolute w-[20%] -translate-1/2 ${walking ? styles.walking : ''}`}
          style={{
            ...position(bullPosition),
            transform: left ? 'scaleX(-1)' : undefined,
          }}
        />
      </div>
    </section>
  )
}

function Grass() {
  const image = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const blade = image.current
    if (!blade || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let timer: number
    function schedule() {
      timer = window.setTimeout(
        () => {
          blade?.animate(
            [
              { rotate: '0deg' },
              { rotate: '10deg' },
              { rotate: '-7deg' },
              { rotate: '0deg' },
            ],
            { duration: 1200, easing: 'ease-in-out' },
          )
          schedule()
        },
        2000 + Math.random() * 6000,
      )
    }
    schedule()
    return () => clearTimeout(timer)
  }, [])
  return (
    <img
      ref={image}
      className="pointer-events-none w-full origin-bottom"
      src={grassImage}
      alt=""
    />
  )
}
