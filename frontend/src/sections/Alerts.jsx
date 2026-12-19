import Headline from '../components/Headline'
import { useEffect, useState } from 'react'
import { reduced } from '../hooks/useSmoothScroll'
const S=[['Moderate risk','Train 1 is 14 min late. You have 6 min of slack at Pune Junction.','var(--warn)'],['High risk','Train 1 is now 26 min late. Your connection will likely leave first. See other trains.','var(--danger)']]
export default function Alerts(){const [i,setI]=useState(0)
 useEffect(()=>{if(reduced()){setI(1);return};const t=setInterval(()=>setI(x=>1-x),3500);return()=>clearInterval(t)},[])
 return(<section className="bg-fog py-24"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid md:grid-cols-12 gap-10 items-center">
  <div className="md:col-span-6"><Headline as="h2" className="headline">We tell you when things change, not after.</Headline><p className="mt-4 text-soft max-w-md">If a prediction moves from moderate to high, you get a second alert with the reason.</p></div>
  <div className="md:col-span-5 md:col-start-8"><div className="box bg-paper p-5 max-w-sm" aria-live="polite"><div className="flex justify-between text-sm text-soft"><span>Fog Mode</span><span className="mono">now</span></div>
   <div key={i} className="pop mt-3"><p className="font-semibold" style={{color:S[i][2]}}>{S[i][0]}</p><p className="mt-1">{S[i][1]}</p></div></div></div></div></section>)}
