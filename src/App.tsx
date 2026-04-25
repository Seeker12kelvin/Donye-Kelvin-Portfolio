import { JSX, useRef } from 'react'
import './App.css'
import Landingpage from './pages/Landing Page/landingpage'
import { ScrollTrigger } from 'gsap/all'
import gsap from 'gsap'
import UserContext from './components/userContext'

gsap.registerPlugin(ScrollTrigger)

function App(): JSX.Element | null {

  const mainRef = useRef<HTMLElement>(null)
  const audioRef = useRef<HTMLAudioElement>(null);
  const linkRef = useRef<HTMLDivElement | null>(null)

  const handleMoving = (): void => {
    gsap.to(mainRef.current, {yPercent: -100, duration: 0.5})
    audioRef.current?.play()
    const tl = gsap.timeline()
    tl
    .fromTo('.clock',
      {opacity: 0, yPercent: window.innerHeight}, 
      {opacity: 1, yPercent: 0, duration: 0.35, stagger: 0.15, ease: 'bounce.in'}
    )
    .fromTo(linkRef.current, {display: 'flex', alignItems: 'center', justifyContent: 'around'}, {display: 'flex', flexDirection: 'column', alignItems: 'start', justifyContent: 'between', duration: 1, stagger: 0.5})
  }

  return (
    <UserContext.Provider value={{mainRef, audioRef, handleMoving, linkRef}}>
      <Landingpage />
    </UserContext.Provider>
  )
}

export default App
