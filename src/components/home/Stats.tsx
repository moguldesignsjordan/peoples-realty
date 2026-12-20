import { useEffect, useState } from "react"
import { STATS } from "../../data/site"
import { useInView } from "../../hooks/useInView"

const COUNT_UP_MS = 2000

const ICONS = {
  "thumbs-up": {
    viewBox: "0 0 512 512",
    path: "M466.27 286.69C475.04 271.84 480 256 480 236.85c0-44.015-37.218-85.58-85.82-85.58H357.7c4.92-12.81 8.85-28.13 8.85-46.54C366.55 31.936 328.86 0 271.28 0c-61.607 0-58.093 94.933-71.76 108.6-22.747 22.747-49.615 66.447-68.76 83.4H32c-17.673 0-32 14.327-32 32v240c0 17.673 14.327 32 32 32h64c14.893 0 27.408-10.174 30.978-23.95 44.509 1.001 75.06 39.94 177.802 39.94 7.22 0 15.22.01 22.22.01 77.117 0 111.986-39.423 112.94-95.33 13.319-18.425 20.299-43.122 17.34-66.99 9.854-18.452 13.664-40.343 8.99-62.99zm-61.75 53.83c12.56 21.13 1.26 49.41-13.94 57.57 7.7 48.78-17.608 65.9-53.12 65.9h-37.82c-71.639 0-118.029-37.82-171.64-37.82V240h10.92c28.36 0 67.98-70.89 94.54-97.46 28.36-28.36 18.91-75.63 37.82-94.54 47.27 0 47.27 32.98 47.27 56.73 0 39.17-28.36 56.72-28.36 94.54h103.99c21.11 0 37.73 18.91 37.82 37.82.09 18.9-12.82 37.81-22.27 37.81 13.489 14.555 16.371 45.236-5.21 65.62zM88 432c0 13.255-10.745 24-24 24s-24-10.745-24-24 10.745-24 24-24 24 10.745 24 24z",
  },
  "check-circle": {
    viewBox: "0 0 512 512",
    path: "M256 8C119.033 8 8 119.033 8 256s111.033 248 248 248 248-111.033 248-248S392.967 8 256 8zm0 48c110.532 0 200 89.451 200 200 0 110.532-89.451 200-200 200-110.532 0-200-89.451-200-200 0-110.532 89.451-200 200-200m140.204 130.267l-22.536-22.718c-4.667-4.705-12.265-4.736-16.97-.068L215.346 303.697l-59.792-60.277c-4.667-4.705-12.265-4.736-16.97-.069l-22.719 22.536c-4.705 4.667-4.736 12.265-.068 16.971l90.781 91.516c4.667 4.705 12.265 4.736 16.97.068l172.589-171.204c4.704-4.668 4.734-12.266.067-16.971z",
  },
  coffee: {
    viewBox: "0 0 640 512",
    path: "M192 384h192c53 0 96-43 96-96h32c70.6 0 128-57.4 128-128S582.6 32 512 32H120c-13.3 0-24 10.7-24 24v232c0 53 43 96 96 96zM512 96c35.3 0 64 28.7 64 64s-28.7 64-64 64h-32V96h32zm47.7 384H48.3c-47.6 0-61-64-36-64h583.3c25 0 11.8 64-35.9 64z",
  },
}

function CountUp({ target, active }: { target: number; active: boolean }) {
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    const start = performance.now()
    let frame = 0
    const tick = (now: number) => {
      const progress = Math.min((now - start) / COUNT_UP_MS, 1)
      setValue(Math.round(target * progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target])

  return <>{value}</>
}

export default function Stats() {
  const { ref, inView } = useInView<HTMLDivElement>()

  return (
    <div className="mx-auto w-full max-w-[1140px] pt-[50px]">
      <div ref={ref} className="-mx-[15px] flex flex-wrap">
        {STATS.map((stat) => {
          const icon = ICONS[stat.icon]
          return (
            <div key={stat.label} className="mb-[30px] flex w-full items-center px-5 py-[30px] md:w-1/2 lg:w-1/3">
              <span className="mr-[30px] grid size-[68px] shrink-0 place-items-center rounded-full bg-brand-red">
                <svg viewBox={icon.viewBox} className="size-[30px] fill-white" aria-hidden="true">
                  <path d={icon.path} />
                </svg>
              </span>
              <div className="flex flex-col items-center gap-[5px]">
                <p className="mb-2 h-6 font-dm-sans leading-6 lg:h-[31px] lg:leading-[31.2px] font-semibold whitespace-nowrap">
                  <span className="text-[38px] text-brand-red">
                    <CountUp target={stat.value} active={inView} />
                  </span>
                  <span className="text-[3rem] text-counter-plus">+</span>
                </p>
                <span className="font-helvetica text-[20px] font-semibold tracking-[-0.3px] text-brand-red">
                  {stat.label}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
