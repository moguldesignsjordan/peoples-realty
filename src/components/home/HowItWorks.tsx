import { HOW_IT_WORKS } from "../../data/site"

export default function HowItWorks() {
  const lastIndex = HOW_IT_WORKS.steps.length - 1

  return (
    <section>
      <div className="pt-20 md:px-[15px] md:pt-[100px]">
        <div className="mx-auto max-w-[1280px] p-2.5">
          <h2 className="my-[5px] text-center font-montserrat text-[30px] leading-[1.2] font-semibold text-brand-red md:text-left md:text-[35px] lg:text-[45px]">
            {HOW_IT_WORKS.title}
          </h2>
        </div>
      </div>

      <div className="mt-2.5 pb-20 md:mt-0 md:px-[15px] md:pb-0">
        <div className="mx-auto max-w-[1280px] px-2.5 md:py-2.5">
          {HOW_IT_WORKS.steps.map((step, i) => (
            <div
              key={step.number}
              className={`flex flex-col border-b border-rule pb-5 md:flex-row ${i === lastIndex ? "pb-[100px]" : ""}`}
            >
              <div className="p-2.5 md:w-[13%]">
                <div
                  className={`text-center md:mt-5 md:inline-block md:border-r-2 md:border-divider md:pl-[5px] md:text-left ${i === 0 ? "md:pr-[42px]" : "md:pr-[35px]"}`}
                >
                  <h3 className="my-[5px] font-montserrat text-[50px] leading-[1.2] font-medium text-brand-red lg:text-[90px]">
                    {step.number}
                  </h3>
                </div>
              </div>
              <div className="p-2.5 pt-[33px] text-center md:w-[61%] md:pt-2.5 md:text-left lg:w-[53.332%]">
                <div className="lg:mt-[15px]">
                  <h4 className="mt-2.5 font-montserrat text-[20px] leading-[1.3] font-semibold text-heading lg:text-[25px]">
                    {step.title}
                  </h4>
                  <p className="mt-2.5 font-dm-sans text-muted">{step.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
