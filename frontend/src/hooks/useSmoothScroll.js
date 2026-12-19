import { useEffect } from 'react'
import Lenis from 'lenis'; import gsap from 'gsap'; import { ScrollTrigger } from 'gsap/ScrollTrigger'
gsap.registerPlugin(ScrollTrigger)
export const reduced=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches
// Lenis drives scroll; GSAP ticker feeds it. Disabled entirely for reduced motion.
export default function useSmoothScroll(){useEffect(()=>{
 if(reduced())return
 const l=new Lenis({duration:1.1}); l.on('scroll',ScrollTrigger.update)
 const tick=t=>l.raf(t*1000); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0)
 window.__lenis=l
 return()=>{gsap.ticker.remove(tick);l.destroy();window.__lenis=null}},[])}
