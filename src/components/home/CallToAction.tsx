import { APPLY_URL, CTA } from "../../data/site"
import { CtaButton } from "../ui"

export default function CallToAction() {
  return (
    <section
      id="cta-section"
      className="relative flex min-h-screen items-center bg-black bg-cover bg-left-top px-2.5 py-12 md:py-24 lg:px-0 lg:py-[148px]"
      style={{ backgroundImage: `url(${CTA.image})` }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#2a2929_55%,#042726_100%)] opacity-50" />
      <div className="relative mx-auto flex w-full max-w-[1140px] flex-wrap items-center self-stretch">
        <div className="w-full p-2.5 lg:w-1/2">
          <h2 className="w-fit text-center font-dm-sans text-[35px] leading-[1.3] font-medium tracking-[-2.2px] text-white md:text-left md:text-[40px] lg:text-[48px]">
            {CTA.title[0]}
            <br />
            {CTA.title[1]}
          </h2>
        </div>
        <div className="flex w-full flex-col gap-5 p-2.5 lg:w-1/2">
          <p className="text-center font-dm-sans text-white md:text-left">{CTA.body}</p>
          <div className="flex flex-wrap lg:p-2.5">
            <div className="flex w-full items-center justify-center lg:w-[38.794%] lg:justify-end">
              <CtaButton href={APPLY_URL} className="capitalize lg:text-[14px]">
                {CTA.preApprove}
              </CtaButton>
            </div>
            <div className="flex w-full items-center justify-center px-[5px] pt-5 lg:flex-1 lg:justify-end lg:p-2.5">
              <CtaButton href={CTA.call.href} className="lg:text-[18px]">
                {CTA.call.label}
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
