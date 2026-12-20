import AboutUs from "../components/home/AboutUs"
import Approach from "../components/home/Approach"
import CallToAction from "../components/home/CallToAction"
import GetInTouch from "../components/home/GetInTouch"
import Hero from "../components/home/Hero"
import HowItWorks from "../components/home/HowItWorks"
import InvestWithClarity from "../components/home/InvestWithClarity"

export default function Home() {
  return (
    <>
      <Hero />
      <AboutUs />
      <InvestWithClarity />
      <HowItWorks />
      <Approach />
      <CallToAction />
      <GetInTouch />
    </>
  )
}
