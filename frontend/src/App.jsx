import { useState } from 'react'
import useSmoothScroll from './hooks/useSmoothScroll'; import useOnline from './hooks/useOnline'
import Header from './sections/Header'; import Hero from './sections/Hero'; import Problem from './sections/Problem'; import Steps from './sections/Steps'; import Demo from './sections/Demo'; import Live from './sections/Live'
import Ripple from './sections/Ripple'; import Weather from './sections/Weather'; import Features from './sections/Features'; import Alerts from './sections/Alerts'
import Offline from './sections/Offline'; import Access from './sections/Access'; import Footer from './sections/Footer'
const KEY='fogmode:journey'
const load=()=>{try{return JSON.parse(localStorage.getItem(KEY))}catch{return null}}
export default function App(){useSmoothScroll();const online=useOnline();const [saved,setSaved]=useState(load)
 const save=j=>{const s={...j,at:new Date().toTimeString().slice(0,5)};try{localStorage.setItem(KEY,JSON.stringify(s))}catch{};setSaved(s)}
 const clear=()=>{try{localStorage.removeItem(KEY)}catch{};setSaved(null)}
 return(<><a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[70] focus:bg-signal focus:p-3">Skip to content</a><Header/>
  <main id="main"><Hero/><Problem/><Steps/><Demo onSave={save}/><Live/><Ripple/><Weather/><Features/><Alerts/><Offline saved={saved} online={online} onClear={clear}/><Access/><Footer/></main></>)}
