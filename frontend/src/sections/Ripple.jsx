import Headline from '../components/Headline'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'; import TimelineLeg from '../components/TimelineLeg'; import { fmt } from '../data/journeys'
const legs=[['Train 1','21:30','05:40'],['Wait / change','05:40','06:00'],['Train 2','06:00','11:15'],['Cab to hotel','11:25','11:55']]
export default function Ripple(){const root=useRef(),bars=useRef([]),[d,setD]=useState(0),fin=useRef()
 useEffect(()=>{const mm=gsap.matchMedia();
  mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)',()=>{const o={p:0}
   gsap.to(o,{p:1,ease:'none',onUpdate:()=>setD(Math.round(o.p*25)),scrollTrigger:{trigger:root.current,start:'top 64px',end:'+=900',pin:true,scrub:true}})})
  mm.add('(max-width: 767px), (prefers-reduced-motion: reduce)',()=>setD(25));return()=>mm.revert()},[])
 const mins=s=>{const[h,m]=s.split(':').map(Number);return h*60+m}
 return(<section ref={root} className="bg-ink text-paper min-h-[100svh] py-20"><div className="mx-auto max-w-[1360px] px-5 sm:px-8">
  <Headline as="h2" className="headline max-w-3xl">One late train moves everything after it.</Headline>
  <p className="mt-3" style={{color:'var(--mist)'}}>Delay on train 1: <span className="mono text-signal text-xl">{d} min</span></p>
  <div className="mt-8 text-paper [&_.rule]:border-[#ffffff33] [&_.text-soft]:text-[var(--mist)] [&_.bg-fog]:bg-[#ffffff22] [&_.bg-ink]:bg-paper">
   {legs.map(([n,a,b],i)=>{const shift=i===1?0:d;const absorbed=i===1?Math.min(d,20):0
    return <TimelineLeg key={n} label={n} delayed={d>0&&i!==1} shift={shift} time={`${fmt(mins(a)+shift)} to ${fmt(mins(b)+shift)}`} sub={i===1?(d>20?'connection missed':`absorbs ${absorbed} min`):''}/>})}</div>
  <p className="mt-8 font-serif text-3xl">Final arrival <span className="mono text-signal">{fmt(mins('11:55')+d+(d>20?150:0))}</span></p>
  <p className="text-sm mt-2" style={{color:'var(--mist)'}}>{d>20?'The 06:00 connection is gone, so the next train adds 150 minutes (illustrative).':'Scroll to delay train 1.'}</p></div></section>)}
