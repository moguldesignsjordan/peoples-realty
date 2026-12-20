import { GET_IN_TOUCH, SOCIALS } from "../../data/site"
import ContactForm from "../ContactForm"

const SOCIAL_ICONS = {
  Facebook: {
    viewBox: "0 0 512 512",
    path: "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z",
  },
  Twitter: {
    viewBox: "0 0 512 512",
    path: "M459.37 151.716c.325 4.548.325 9.097.325 13.645 0 138.72-105.583 298.558-298.558 298.558-59.452 0-114.68-17.219-161.137-47.106 8.447.974 16.568 1.299 25.34 1.299 49.055 0 94.213-16.568 130.274-44.832-46.132-.975-84.792-31.188-98.112-72.772 6.498.974 12.995 1.624 19.818 1.624 9.421 0 18.843-1.3 27.614-3.573-48.081-9.747-84.143-51.98-84.143-102.985v-1.299c13.969 7.797 30.214 12.67 47.431 13.319-28.264-18.843-46.781-51.005-46.781-87.391 0-19.492 5.197-37.36 14.294-52.954 51.655 63.675 129.3 105.258 216.365 109.807-1.624-7.797-2.599-15.918-2.599-24.04 0-57.828 46.782-104.934 104.934-104.934 30.213 0 57.502 12.67 76.67 33.137 23.715-4.548 46.456-13.32 66.599-25.34-7.798 24.366-24.366 44.833-46.132 57.827 21.117-2.273 41.584-8.122 60.426-16.243-14.292 20.791-32.161 39.308-52.628 54.253z",
  },
  Youtube: {
    viewBox: "0 0 576 512",
    path: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z",
  },
}

const CONTACT_LINE = "my-[5px] text-center font-dm-sans text-[1rem] leading-[1.2] text-heading md:text-left"

export default function GetInTouch() {
  return (
    <section id="contact-us" className="py-[50px] md:py-[100px]">
      <div className="mx-auto flex max-w-[1170px] flex-col md:flex-row">
        <div className="w-full p-2.5 md:w-1/2">
          <h2 className="mb-5 text-center font-dm-sans text-[2rem] leading-[1.2] text-heading md:text-left">
            <span className="my-[5px] inline-block">{GET_IN_TOUCH.title}</span>
          </h2>
          <div className="w-[99.823%] pt-10">
            <ContactForm />
          </div>
        </div>
        <div className="mt-[50px] flex w-full flex-col justify-center gap-2.5 px-[15px] md:mt-0 md:w-1/2 md:pr-0 md:pl-[50px]">
          <h2 className={`${CONTACT_LINE} font-semibold`}>{GET_IN_TOUCH.contactHeading}</h2>
          <p className={CONTACT_LINE}>{GET_IN_TOUCH.phone}</p>
          <p className={CONTACT_LINE}>
            <a href={`mailto:${GET_IN_TOUCH.email}`}>{GET_IN_TOUCH.email}</a>
          </p>
          <ul className="flex gap-[5px]">
            {SOCIALS.map((social) => {
              const icon = SOCIAL_ICONS[social.name as keyof typeof SOCIAL_ICONS]
              return (
                <li key={social.name}>
                  <a
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-[50px] place-items-center rounded-[10%] bg-white"
                  >
                    <svg viewBox={icon.viewBox} className="size-[25px] fill-brand-red" aria-hidden="true">
                      <path d={icon.path} />
                    </svg>
                  </a>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
