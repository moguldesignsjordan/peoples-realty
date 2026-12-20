import { APPLY_URL, INVEST } from "../../data/site"
import { OutlineButton, Reveal } from "../ui"

export default function InvestWithClarity() {
  return (
    <section className="bg-brand-red px-2.5 py-[50px] md:px-0 md:py-20 lg:px-[15px] lg:py-[50px]">
      <div className="mx-auto flex min-h-[62vh] max-w-[1170px] items-center justify-center">
        <div className="w-full p-2.5 text-center">
          <Reveal animation="fade-in-up" className="mb-5 flow-root">
            <h2 className="my-[5px] font-dm-sans text-[3rem] leading-[1.2] font-semibold text-white capitalize">
              {INVEST.title}
            </h2>
          </Reveal>
          <Reveal animation="fade-in-up" className="flow-root">
            <p className="mb-8 font-poppins text-[18px]/[30px] text-white">{INVEST.body}</p>
          </Reveal>
          <Reveal animation="fade-in" className="mt-5 pt-[25px]">
            <OutlineButton href={APPLY_URL}>{INVEST.cta}</OutlineButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
