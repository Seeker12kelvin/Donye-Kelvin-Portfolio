import './landingpage.module.css'
import HeroSection from '../../components/heroSection'
import AboutmeSection from '../../components/aboutmeSection'

const Landingpage = () => {

  return (
    <main className='w-full h-full flex flex-col overflow-hidden'>

      <HeroSection />

      <AboutmeSection />

    </main>
  )
}

export default Landingpage