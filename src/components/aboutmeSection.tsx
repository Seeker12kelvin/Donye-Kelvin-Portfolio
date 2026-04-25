import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { useContext, useRef } from 'react'
import UserContext from './userContext'

const AboutmeSection = () => {

  const links = [{name: 'work', link: 'work'}, {name: 'about', link:'about'}, {name: 'contact', link: 'contact'}]
  const textd = ['Hi, Kelvin Donye here...', 'I think it is time you met me.']
  const sectionRef = useRef<HTMLElement | null>(null)

  const context = useContext(UserContext)
  if(!context) return
  const {linkRef} = context

  useGSAP(() => {

    const tl = gsap.timeline()

    tl
    .fromTo('.clock', 
      {opacity: 0, yPercent: -window.innerHeight,}, 
      {opacity: 1, yPercent: window.innerHeight, duration: 0.1, stagger: 0.20, ease: 'bounce.in'}
    )
  }, {scope: sectionRef})

  const onEnter = (index: number): void => {
    gsap.to(`.link-${index}`, {
      xPercent: -100,
      stagger: 0.05,
      duration: 0.4,
      ease: 'power3.out'
    })
  }

  const onLeave = (index: number): void => {
    gsap.to(`.link-${index}`, {
      xPercent: 0,
      stagger: 0.05,
      duration: 0.4,
      ease: 'power3.out'
    })
  }

  return (
    <section ref={sectionRef} className='w-full h-screen'>
      {/* <div className='flex flex-col gap-5'>

        <h3 className='text-2xl font-semibold'>Kelvin Tamaramiepayefa Donye</h3>

        <p className=''>Product Designer / Webflow Developer / <br /> Framer Developer and Partner.</p>

        <p className=''>Experienced in creating user-centered <br /> Designs and developing responsive websites.</p>

        <p className=''>Currently working full-time as a Senior <br /> Product Designer at <a className="special">Detail Technologies</a></p>

      </div> */}

      <div ref={linkRef} className='text-white h-full w-full uppercase text-8xl font-semibold flex justify-around items-center'>
        {links.map((data, index) => (
          <h2
            key={index}
            onMouseEnter={(): void => onEnter(index)}
            onMouseLeave={(): void => onLeave(index)}
            className="cursor-pointer man">
            {data.name.split('').map((char, i) => (
              <span
                key={i}
                className={`link-${index} clock inline-block`}>
                {char}
              </span>
            ))}
          </h2>
        ))}
      </div>
    </section>
  )
}

export default AboutmeSection