import Headline from '../components/Headline'
import Reveal from '../components/Reveal'
const W=40 // minutes shown
export default function Problem(){const seg=(a,b)=>({left:`${a/W*100}%`,width:`${(b-a)/W*100}%`})
 return(<section className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24 grid lg:grid-cols-12 gap-10">
  <Reveal className="lg:col-span-5"><Headline as="h2" className="headline">A 25-minute delay does not wait for your 20-minute transfer.</Headline>
   <p className="mt-5 text-soft max-w-md">Timetables assume trains run on time. In winter fog and monsoon rain, they often do not, and the connection is where it hurts.</p></Reveal>
  <Reveal className="lg:col-span-7 self-end"><div role="img" aria-label="Timeline: transfer window of 20 minutes, first train 25 minutes late, connection already left 5 minutes before arrival" className="relative h-24 bg-fog">
   <div className="absolute top-0 h-1/2 bg-ink" style={seg(0,20)}/><div className="absolute top-1/2 h-1/2 bg-danger" style={seg(0,25)}/>
   <div className="absolute inset-y-0 w-[2px] bg-signal" style={{left:`${20/W*100}%`}}/></div>
   <div className="mono text-sm flex justify-between mt-2 text-soft"><span>Arrive 05:40</span><span>Connection leaves 06:00</span><span>Arrive 06:05</span></div></Reveal></section>)}
