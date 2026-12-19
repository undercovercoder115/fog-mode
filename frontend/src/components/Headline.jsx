import { useEffect, useRef } from 'react'
import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'; import { reduced } from '../hooks/useSmoothScroll'
gsap.registerPlugin(ScrollTrigger)
// Splits a plain-text heading into words; each word rises out of a mask. Runs once, transform only.
export default function Headline({as:T='h2',className='',children}){const r=useRef(),text=String(children)
 useEffect(()=>{if(reduced())return;const w=r.current.querySelectorAll('.w')
  const c=gsap.context(()=>gsap.from(w,{yPercent:115,rotate:3,duration:.9,ease:'power3.out',stagger:.07,scrollTrigger:{trigger:r.current,start:'top 90%',once:true}}),r);return()=>c.revert()},[])
 return <T ref={r} aria-label={text} className={className}>{text.split(' ').map((x,i)=><span key={i} aria-hidden="true" style={{display:'inline-block',overflow:'hidden',verticalAlign:'top',paddingBottom:'.04em'}}><span className="w" style={{display:'inline-block'}}>{x}</span>{'\u00A0'}</span>)}</T>}
