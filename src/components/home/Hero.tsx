import { HERO } from "../../data/site"
import { Reveal } from "../ui"

export default function Hero() {
  return (
    <section
      className="relative bg-cover bg-center p-[33px] md:p-0"
      style={{ backgroundImage: `url(${HERO.image})` }}
    >
      <div className="absolute inset-0 bg-black/36" />
      <div className="relative mx-auto flex min-h-[90vh] max-w-[823px] items-center md:min-h-screen">
        <Reveal animation="fade-in-slow" className="w-full text-center text-white md:mx-[10%] lg:mx-0">
          <h1 className="text-[clamp(2.8rem,4vw,4.5rem)] leading-[1.05] font-bold">
            {HERO.lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
          <p className="mx-auto mt-[1.5rem] mb-[2.5rem] max-w-[800px] text-[1.1rem]">{HERO.subtitle}</p>
        </Reveal>
      </div>
    </section>
  )
}
