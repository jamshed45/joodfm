import HeroSlider from "../sections/HeroSlider"
import AboutSection from "../sections/AboutSection"
import PhilosophySection from "../sections/PhilosophySection"
import TechnicalService from "../sections/TechnicalService"
import TrustedManagement from "../sections/TrustedManagement"
import SoftServices from "../sections/SoftServices"
import ClientLogo from "../sections/ClientLogo"
import WhoWeAre from "../sections/WhoWeAre"
import WhatWeOffer from "../sections/WhatWeOffer"
import HowWeSucceed from "../sections/HowWeSucceed"
import WhYWeDoIt from "../sections/WhyWeDoIt"
import ServiceCommitment from "../sections/ServiceCommitment"


function Home() {
  return (
    <>
      <HeroSlider />
      <WhoWeAre />
      <WhatWeOffer />
      <TechnicalService />
      <TrustedManagement />
      <HowWeSucceed />
      <WhYWeDoIt />
      {/* <ServiceCommitment /> */}
      {/* <AboutSection />
      <PhilosophySection />
      
      <SolutionsUnit />
      <SoftServices />*/}
       <ClientLogo />  
    </>
  )
}

export default Home
