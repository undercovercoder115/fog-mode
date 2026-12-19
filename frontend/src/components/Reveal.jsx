import { useEffect, useRef } from 'react'
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { reduced } from '../hooks/useSmoothScroll'
gsap.registerPlugin(ScrollTrigger)
// Fades and lifts children once. Use stagger to animate direct children one by one.
export default function Reveal({as:T='div',stagger=false,className='',children}){const r=useRef()
 useEffect(()=>{if(reduced())return;const el=r.current;const t=stagger?el.children:el
 const c=gsap.context(()=>gsap.from(t,{opacity:0,y:24,duration:.8,ease:'power2.out',stagger:stagger?.1:0,
  scrollTrigger:{trigger:el,start:'top 85%',once:true}}),r);return()=>c.revert()},[stagger])
 return <T ref={r} className={className}>{children}</T>}
