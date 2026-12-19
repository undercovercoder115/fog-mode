import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
const links=[['How it works','#how'],['Features','#features'],['Try it','#try']]
const go=(e,h)=>{const l=window.__lenis;if(l){e.preventDefault();l.scrollTo(h)}}
export default function Header(){const [hide,setHide]=useState(false),[open,setOpen]=useState(false),bar=useRef()
 useEffect(()=>{let y=0;const f=()=>{const n=window.scrollY;setHide(n>y&&n>120);y=n};window.addEventListener('scroll',f,{passive:true})
  const g=gsap.to(bar.current,{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:true}});return()=>{window.removeEventListener('scroll',f);g.scrollTrigger.kill()}},[])
 return(<header className="fixed top-0 inset-x-0 z-50 bg-paper border-b border-[var(--rule)] transition-transform duration-300" style={{transform:hide&&!open?'translateY(-100%)':'none'}}>
  <div className="mx-auto max-w-[1360px] px-5 sm:px-8 h-16 flex items-center justify-between">
   <a href="#top" className="font-serif text-2xl min-h-[44px] flex items-center">Fog Mode</a>
   <nav aria-label="Main" className="hidden md:flex gap-8">{links.map(([t,h])=><a key={h} href={h} onClick={e=>go(e,h)} className="navlink min-h-[44px] flex items-center">{t}</a>)}</nav>
   <a href="#try" onClick={e=>go(e,'#try')} className="btn btn-signal hidden md:inline-flex">Check my journey</a>
   <button className="md:hidden btn btn-ghost" aria-expanded={open} aria-controls="mm" onClick={()=>setOpen(!open)}>{open?'Close':'Menu'}</button></div>
  {open&&<nav id="mm" aria-label="Mobile" className="md:hidden bg-paper border-t border-[var(--rule)] px-5 pb-5 flex flex-col">
   {links.map(([t,h])=><a key={h} href={h} onClick={e=>{setOpen(false);go(e,h)}} className="py-4 rule text-xl font-serif min-h-[44px]">{t}</a>)}
   <a href="#try" onClick={e=>{setOpen(false);go(e,'#try')}} className="btn btn-signal mt-4">Check my journey</a></nav>}
  <div ref={bar} aria-hidden="true" className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-signal" style={{transform:'scaleX(0)'}}/></header>)}
