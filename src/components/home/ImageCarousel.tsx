import { useEffect, useState } from "react"

type Slide = { src: string; alt: string }

const AUTOPLAY_MS = 2000
const MAX_SLIDES_VISIBLE = 4

export default function ImageCarousel({ slides }: { slides: Slide[] }) {
  const [index, setIndex] = useState(0)
  const [animate, setAnimate] = useState(true)
  // Cloned lead slides let the strip slide past the last photo, then snap back unseen
  const clones = slides.slice(0, MAX_SLIDES_VISIBLE)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setAnimate(true)
      setIndex((current) => current + 1)
    }, AUTOPLAY_MS)
    return () => window.clearInterval(timer)
  }, [])

  function handleTransitionEnd() {
    if (index < slides.length) return
    setAnimate(false)
    setIndex(index - slides.length)
  }

  return (
    <div className="-mx-2.5 overflow-hidden p-2.5 [--gap:20px] [--n:1] md:[--gap:35px] md:[--n:2] lg:[--gap:9px] lg:[--n:4]">
      <div
        onTransitionEnd={handleTransitionEnd}
        className={`flex ${animate ? "transition-[translate] duration-500" : ""}`}
        style={{ translate: `calc(${index} * -1 * (100% + var(--gap)) / var(--n))` }}
      >
        {[...slides, ...clones].map((slide, i) => (
          <div
            key={i}
            aria-hidden={i >= slides.length}
            className="mr-[var(--gap)] shrink-0 basis-[calc((100%-var(--gap)*(var(--n)-1))/var(--n))] overflow-hidden rounded-[15px]"
          >
            <img src={slide.src} alt={i >= slides.length ? "" : slide.alt} className="block w-full" />
          </div>
        ))}
      </div>
    </div>
  )
}
