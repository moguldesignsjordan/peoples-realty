import { APPROACH } from "../../data/site"
import { OutlineButton } from "../ui"

export default function Approach() {
  return (
    <section className="bg-brand-red px-2.5 py-[50px] md:px-0 md:py-20 lg:p-[50px]">
      <div className="mx-auto flex min-h-[69vh] max-w-[1170px] flex-col-reverse justify-center md:flex-col lg:flex-row lg:items-center">
        <div className="flex w-full flex-col p-2.5 lg:w-1/2">
          <p className="mb-8 font-poppins text-[18px]/[30px] text-white">{APPROACH.body}</p>
          <div className="mt-5 pt-[25px]">
            <OutlineButton href="#cta-section">{APPROACH.cta}</OutlineButton>
          </div>
        </div>
        <div className="w-full p-2.5 lg:w-1/2">
          <img
            src={APPROACH.image}
            alt={APPROACH.imageAlt}
            className="mx-auto block w-[83%] rounded-[61px]"
          />
        </div>
      </div>
    </section>
  )
}
