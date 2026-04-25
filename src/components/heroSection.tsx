import gsap from 'gsap'
import { useContext, useEffect, useRef } from 'react'
import { useGSAP } from '@gsap/react'
import type { JSX } from 'react'
import { Link } from 'react-router-dom';
import useMousePosition from '../hooks/trackmouse'
import soundTrack from '../images/Oluyole.m4a'
import { IoIosArrowRoundDown } from "react-icons/io";
import { randomItem } from '../hooks/randomColor';
import UserContext from './userContext';

type landingPageLink = {name: string, link: string}

const HeroSection = (): JSX.Element | null | undefined => {

  const comeRef = useRef<HTMLElement>(null)
  const text = ['Frontend Engineer', 'Building smooth digital experiences']
  const textRef = useRef<HTMLHeadingElement>(null)
  const splitFText = text[0].split('')
  const splitSText = text[1].split('')

  const context = useContext(UserContext)
  if(!context) return
  const {audioRef, mainRef, handleMoving} = context

  useGSAP(() => {
    const tl = gsap.timeline({
      // scrollTrigger: {
      //   trigger: mainRef.current,
      //   start: 'top top',
      //   end: `+=${window.innerHeight * 8}`,
      //   scrub: true,
      //   pin: true
      // }
    })

    tl
    .fromTo('.char',
      {opacity: 0, xPercent: -200}, 
      {opacity: 1, xPercent: 0, duration: 0.1, stagger: 0.05, ease:'bounce.in'}
    )

  }, {scope: mainRef})

  const onEnter = (i: number): void => {
    gsap.to(`.Enter${i}`, {yPercent: randomItem, duration: 0.5})
  }

  const onLeave = (i: number): void => {
    gsap.to(`.Enter${i}`, {yPercent: 0, duration: 0.5})
  }
  

  // return (
  //    <section ref={mainRef} className='w-full h-screen flex flex-col items-center justify-start'>
        
  //     <h1 className='text-6xl w-fit tracking-wide leading-20'>
  //       {splitFText.map((char: string, index: number) => (
  //         <span key={index} className='char w-fit inline-block'>{char === ' ' ? '\u00A0': char}</span>
  //       ))}
  //     </h1>

  //     <h1 className='text-6xl w-fit tracking-wide'>
  //       {splitSText.map((char: string, index: number) => (
  //         <span key={index} className='char w-fit inline-block'>{char === ' ' ? '\u00A0': char}</span>
  //       ))}
  //     </h1>
      
  //     <div>
  //       <p>Scroll Down</p>
  //     </div>

  //   </section>
  // )

  return (
    <section style={{
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      backdropFilter: 'blur(10px)',
    }} ref={mainRef} className='h-screen w-screen p-5 z-5 flex flex-col items-center fixed'>
{/* 
      <div className='flex flex-col items-center gap-4'>
        <h1 className='text-5xl w-fit tracking-wide'>Scroll</h1>
        <div className='animate-bounce duration-75 transition-shadow'>
          <IoIosArrowRoundDown size={100}/>
        </div>
      </div> */}

      <div ref={textRef} className='h-full w-full flex flex-col items-center justify-center gap-10'>

        <h2 className='text-5xl w-fit tracking-wide'>
          {splitFText.map((char: string, index: number) => (
            <span onMouseEnter={(): void => onEnter(index)} onMouseLeave={(): void => onLeave(index)} key={index} className={`Enter${index} char w-fit inline-block`}>{char === ' ' ? '\u00A0': char}</span>
          ))}
        </h2>

        <h2 className='text-5xl w-fit tracking-wide'>
          {splitSText.map((char: string, index: number) => (
            <span onMouseEnter={(): void => onEnter(index)} onMouseLeave={(): void => onLeave(index)} key={index} className={`Enter${index} char w-fit inline-block`}>{char === ' ' ? '\u00A0': char}</span>
          ))}
        </h2>

        <button
          onClick={handleMoving}
          style={{background: 'rgba(255, 255, 255, 0.2)'}}
          className='rounded-full p-2 backdrop-blur-[10px] cursor-pointer'>
            Get To Know Me
        </button>

        <audio ref={audioRef} className='opacity-0' src={soundTrack}>

        </audio>

      </div>


    </section>
  )
}
export default HeroSection