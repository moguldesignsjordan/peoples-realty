import { ABOUT, GALLERY } from "../../data/site"
import { Reveal } from "../ui"
import ImageCarousel from "./ImageCarousel"
import Stats from "./Stats"

export default function AboutUs() {
  return (
    <section id="about-us" className="flex flex-col gap-5 bg-white px-2.5 py-12 md:py-24 lg:px-0 lg:pt-[100px] lg:pb-[148px]">
      <div className="mx-auto flex w-full max-w-[1140px] flex-wrap items-center justify-center gap-5 pb-[50px]">
        <Reveal
          animation="fade-in-left"
          className="flex w-full flex-col items-start gap-5 p-2.5 md:w-[70%] lg:w-[38.94%] lg:shrink-0"
        >
          <div className="rounded-[15px] border border-body px-2.5 py-[3px]">
            <h2 className="font-dm-sans text-[16px] leading-[1.3] text-brand-red uppercase">{ABOUT.eyebrow}</h2>
          </div>
          <h2 className="font-dm-sans text-[35px] leading-[1.3] font-semibold tracking-[-2.2px] text-brand-red md:text-[40px] lg:text-[48px]">
            {ABOUT.title}
          </h2>
        </Reveal>
        <Reveal animation="fade-in-right" className="w-full p-2.5 lg:flex-1">
          <p className="font-dm-sans text-black">{ABOUT.body}</p>
        </Reveal>
      </div>

      <div className="w-full md:w-[89%] md:self-end">
        <ImageCarousel slides={GALLERY} />
      </div>

      <Stats />
    </section>
  )
}
