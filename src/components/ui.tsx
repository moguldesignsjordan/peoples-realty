import type { ComponentProps, ReactNode } from "react"
import { useInView } from "../hooks/useInView"

type SiteLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string }

// Absolute URLs (the Blink apply link) open in a new tab
export function SiteLink({ href, ...props }: SiteLinkProps) {
  const external = href.startsWith("http")
  return <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...props} />
}

const ANIMATIONS = {
  "fade-in": "animate-fade-in",
  "fade-in-slow": "animate-fade-in-slow",
  "fade-in-left": "animate-fade-in-left",
  "fade-in-right": "animate-fade-in-right",
  "fade-in-up": "animate-fade-in-up",
}

export function Reveal({
  animation,
  className = "",
  children,
}: {
  animation: keyof typeof ANIMATIONS
  className?: string
  children: ReactNode
}) {
  const { ref, inView } = useInView<HTMLDivElement>()
  return (
    <div ref={ref} className={`${inView ? ANIMATIONS[animation] : "invisible"} ${className}`}>
      {children}
    </div>
  )
}

// White outline pill used by the header, the red sections and "Get Started"
export function OutlineButton({ className = "", ...props }: SiteLinkProps) {
  return (
    <SiteLink
      className={`inline-flex h-[47px] items-center justify-center rounded-full border border-white px-[35px] font-montserrat text-[16px] leading-none text-white transition-colors hover:bg-accent-sky ${className}`}
      {...props}
    />
  )
}

// Pill buttons on the photo call-to-action
export function CtaButton({ className = "", ...props }: SiteLinkProps) {
  return (
    <SiteLink
      className={`inline-block rounded-full border border-white px-8 py-4 font-dm-sans text-[16px] leading-none font-medium tracking-[-0.3px] text-white transition-colors duration-500 hover:bg-brand-red ${className}`}
      {...props}
    />
  )
}
