import { useEffect, useRef } from 'react'
import gsap from 'gsap'; import { reduced } from '../hooks/useSmoothScroll'
// Custom inline SVG: tracks receding into three fog layers. Layers parallax on scroll and drift slowly.
export default function FogScene(){const r=useRef()
 useEffect(()=>{if(reduced())return;const c=gsap.context(()=>{
  gsap.utils.toArray('[data-speed]').forEach(el=>gsap.to(el,{y:()=>-parseFloat(el.dataset.speed)*160,ease:'none',
   scrollTrigger:{trigger:r.current,start:'top top',end:'bottom top',scrub:true}}))},r);return()=>c.revert()},[])
 const band=(y,o,h)=><path d={`M0 ${y} Q 200 ${y-h} 400 ${y} T 800 ${y} T 1200 ${y} T 1600 ${y} V 400 H0Z`} fill="#F2F1EC" opacity={o}/>
 return(<div ref={r} aria-hidden="true" className="absolute inset-0 overflow-hidden"><svg viewBox="0 0 1600 400" preserveAspectRatio="xMidYMax slice" className="w-full h-full">
  <rect width="1600" height="400" fill="#E2E1DA"/>
  <g data-speed="0.1"><path d="M760 140 L840 140 L1200 400 L400 400Z" fill="#B4B9BE"/><path d="M790 140 L805 400 M820 140 L1000 400" stroke="#4A5561" strokeWidth="2" opacity=".5"/>
   {[...Array(9)].map((_,i)=><line key={i} x1={700-i*60} x2={900+i*60} y1={160+i*28} y2={160+i*28} stroke="#4A5561" strokeWidth="3" opacity=".35"/>)}
   <rect x="1180" y="100" width="6" height="140" fill="#151D27"/><circle cx="1183" cy="108" r="9" fill="#D99A45"/></g>
  <g data-speed="0.25" className="drift" style={{width:'200%'}}>{band(230,.55,40)}</g>
  <g data-speed="0.5">{band(290,.7,50)}</g><g data-speed="0.8">{band(350,.9,30)}</g></svg></div>)}
