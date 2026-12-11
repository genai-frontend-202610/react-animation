import React, { useRef } from 'react'
import './GsapBox.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

const GsapBox = () => {
    const listRef = useRef(null)

    useGSAP(()=>{
        gsap.from('li',{
            scale:0.1,
            opacity:0,
            duration:1,
            stagger:0.2,
            rotate:180
        })

    },{scope:listRef})

  return (
    <section className='gsap-boxes'>
        <ul ref={listRef}>
            {[1,2,3,4,5,6].map((n)=>(

            <li key={n}>{n}</li>
            ))}
        </ul>
    </section>
  )
}

export default GsapBox