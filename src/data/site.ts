import logo from "../assets/logos/tpr-logo.png"
import agentClientSelfie from "../assets/photos/agent-client-selfie.png"
import ctaAerialHomes from "../assets/photos/cta-aerial-homes.jpg"
import gallery1 from "../assets/photos/gallery-1.png"
import gallery2 from "../assets/photos/gallery-2.png"
import gallery3 from "../assets/photos/gallery-3.png"
import gallery4 from "../assets/photos/gallery-4.png"
import gallery5 from "../assets/photos/gallery-5.png"
import gallery6 from "../assets/photos/gallery-6.png"
import heroNeighborhood from "../assets/photos/hero-neighborhood.png"

export const APPLY_URL = "https://www.blink.mortgage/app/signup/partner/H8VBJS6X/L2WGKZBB"

export const BRAND = { name: "The Peoples Realty", logo }

export const NAV = [
  { label: "Home", href: "/" },
  { label: "Apply Now", href: APPLY_URL },
  { label: "About Us", href: "#about-us" },
  { label: "Contact Us", href: "#contact-us" },
]

export const HERO = {
  image: heroNeighborhood,
  lines: ["Real Estate For Real People", "In Southeast Michigan"],
  subtitle:
    "Personal, transparent guidance for buying, selling, and investing across Michigan, smart financing options, including zero-down paths when you qualify.",
}

export const ABOUT = {
  eyebrow: "About Us",
  title: "The Peoples Realty",
  body: "My personal mission to bring a caring human experience to buying and selling homes. This works hand in hand with development, because when communities grow more businesses and structures are needed. Our goal is continuous development of communities that make homeownership possible for all income ranges by building homes that have quality craftsmanship, that are energy efficient, stylish & affordable as well as communities that have high end luxury and technology.",
}

export const GALLERY = [
  { src: gallery1, alt: "Two women standing together in an office" },
  { src: gallery2, alt: "Agent in a red blazer at a Zero Down Mortgage Assistance table" },
  { src: gallery3, alt: "Two women holding a We Got The Keys sign" },
  { src: gallery4, alt: "Two women with a Welcome Home balloon" },
  { src: gallery5, alt: "Three people smiling in front of a green wall" },
  { src: gallery6, alt: "Child in sunglasses making a peace sign at a mortgage assistance table" },
]

export const STATS = [
  { value: 300, label: "Homes Sold", icon: "thumbs-up" },
  { value: 400, label: "Satisfied Clients", icon: "check-circle" },
  { value: 10, label: "Years Of Experience", icon: "coffee" },
] as const

export const INVEST = {
  title: "Invest with Clarity",
  body: "Whether it is your first purchase, your forever home or investment I am here to support you in making the best possible decision. When it’s time to sell your home, the right realtor is imperative for getting the best price value for your home and understanding how and who to market your home to whether it be a buyer or sellers’ market. I am always available for you, and my clients will tell you I answer, and I show up!",
  cta: "Get Started",
}

export const HOW_IT_WORKS = {
  title: "How It Works",
  steps: [
    {
      number: "01",
      title: "Submit Application",
      text: "Qualified buyers can secure an FHA loan with as little as $0 down by leveraging the available down payment assistance and up to 6% seller paid closing cost.",
    },
    {
      number: "02",
      title: "Easy Approval",
      text: "FHA loans are ideal for first-time homebuyers or those with less-than-perfect credit.",
    },
    {
      number: "03",
      title: "Closing",
      text: "Getting the keys to your dream home.",
    },
  ],
}

export const APPROACH = {
  image: agentClientSelfie,
  imageAlt: "Agent and a client taking a selfie",
  body: "My approach is accommodating and communicative to get things done in real time! My clients become like family to me, and I am here to help your success in all your real estate endeavors.",
  cta: "Get Started",
}

export const CTA = {
  image: ctaAerialHomes,
  title: ["Unlock Your", "Dream Home Today!"],
  body: "We encourage clients to actively participate in discussions, share their ideas, preferences, and feedback.",
  preApprove: "Get pre-approved",
  call: { label: "Call Us: +1 313-269-3253", href: "tel:3132693253" },
}

export const GET_IN_TOUCH = {
  title: "Let's Get In Touch",
  contactHeading: "Contact Us",
  phone: "+1 (404) 732-3994",
  email: "info@thepeoplesrealty.net",
}

// The old site left these three links empty, so there is no href yet
export const SOCIALS = [{ name: "Facebook" }, { name: "Twitter" }, { name: "Youtube" }]

export const COPYRIGHT = "Copyright © 2025 The Peoples Realty LLC All Rights Reserved."
