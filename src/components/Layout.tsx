import { useEffect, useState, type ReactNode } from "react"
import { BRAND, COPYRIGHT, NAV } from "../data/site"
import { OutlineButton, SiteLink } from "./ui"

const SHOW_SCROLL_TOP_AFTER = 300

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="bg-brand-red py-5">
      <div className="mx-auto flex max-w-[1280px] items-center">
        <div className="w-1/2 p-2.5 lg:w-[15%]">
          <div className="w-[84.091%] text-center">
            <img
              src={BRAND.logo}
              alt="The People's Realty and Development logo"
              className="inline-block w-[84%] md:w-[68%]"
            />
          </div>
        </div>

        <div className="w-1/2 px-[15px] text-center lg:w-[61.641%] lg:px-0">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex justify-center">
              {NAV.map((item) => (
                <li key={item.label}>
                  <SiteLink
                    href={item.href}
                    className="block p-5 font-poppins text-[16px] leading-none text-white transition-colors hover:text-accent-sky"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            className="inline-grid size-10 place-items-center text-black lg:hidden"
          >
            <svg viewBox="0 0 448 512" className="w-[25px] fill-current" aria-hidden="true">
              <path d="M16 132h416c8.837 0 16-7.163 16-16V76c0-8.837-7.163-16-16-16H16C7.163 60 0 67.163 0 76v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16zm0 160h416c8.837 0 16-7.163 16-16v-40c0-8.837-7.163-16-16-16H16c-8.837 0-16 7.163-16 16v40c0 8.837 7.163 16 16 16z" />
            </svg>
          </button>
        </div>

        <div className="hidden w-[18.379%] p-2.5 lg:ml-[2.707%] lg:flex lg:justify-center">
          <OutlineButton href={NAV[1].href} className="mt-[17px]">
            Apply Now
          </OutlineButton>
        </div>
      </div>

      <div
        className={`fixed inset-0 z-[9999] transition-[visibility] duration-300 lg:hidden ${menuOpen ? "visible" : "invisible"}`}
      >
        <div
          onClick={closeMenu}
          className={`absolute inset-0 bg-black/41 transition-opacity duration-300 ${menuOpen ? "opacity-100" : "opacity-0"}`}
        />
        <nav
          aria-label="Mobile"
          className={`absolute inset-y-0 left-0 w-full max-w-[400px] bg-brand-red transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <button
            type="button"
            onClick={closeMenu}
            aria-label="Close menu"
            className="absolute top-[29px] right-[30px] grid size-10 place-items-center rounded-full text-menu-icon"
          >
            <svg viewBox="0 0 352 512" className="w-[14px] fill-current" aria-hidden="true">
              <path d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z" />
            </svg>
          </button>
          <ul className="px-2.5 pt-[89px]">
            {NAV.map((item) => (
              <li key={item.label}>
                <SiteLink
                  href={item.href}
                  onClick={closeMenu}
                  className="block border-b border-transparent p-5 font-poppins text-[16px] leading-none text-white hover:text-black"
                >
                  {item.label}
                </SiteLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-brand-red px-2.5">
      <div className="mx-auto max-w-[1250px] py-2.5">
        <div className="flex flex-wrap gap-5 p-2.5 md:flex-nowrap md:gap-5">
          <div className="flex w-full items-center p-2.5 md:w-[47.546%] md:shrink-0">
            <p className="w-full text-center font-urbanist text-[18px] text-white capitalize md:text-left">
              {COPYRIGHT}
            </p>
          </div>
          <nav aria-label="Footer" className="hidden p-2.5 md:block md:flex-1">
            <ul className="flex">
              {NAV.map((item) => (
                <li key={item.label}>
                  <SiteLink
                    href={item.href}
                    className="block px-5 py-2 font-urbanist text-[17px] text-white"
                  >
                    {item.label}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}

function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_SCROLL_TOP_AFTER)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed right-[30px] bottom-[30px] z-[99] grid size-[31.5px] place-items-center rounded-[2px] bg-scroll-blue"
    >
      <svg viewBox="57 35.171 26 16.043" className="w-[15px] -translate-y-[20%] rotate-180 fill-white" aria-hidden="true">
        <path d="M57.5,38.193l12.5,12.5l12.5-12.5l-2.5-2.5l-10,10l-10-10L57.5,38.193z" />
      </svg>
    </button>
  )
}

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-white font-sans text-body antialiased">
      <Header />
      <main>{children}</main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
