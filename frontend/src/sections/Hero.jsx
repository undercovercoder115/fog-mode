import Headline from '../components/Headline'
import FogScene from '../components/FogScene'; import JourneyCard from '../components/JourneyCard'; import { journeys,assess } from '../data/journeys'
const go=(e,h)=>{const l=window.__lenis;if(l){e.preventDefault();l.scrollTo(h)}}
export default function Hero(){const j=journeys[0]
 return(<section id="top" className="relative pt-16 min-h-[92svh] flex items-end overflow-hidden"><FogScene/>
  <div className="relative mx-auto max-w-[1360px] w-full px-5 sm:px-8 pb-12 pt-20 grid lg:grid-cols-12 gap-10 items-end">
   <div className="lg:col-span-7"><Headline as="h1" className="h-display">The fog is thick. Your connection is twenty minutes away.</Headline>
    <p className="mt-6 max-w-md text-lg text-soft pop" style={{animationDelay:'.7s',animationFillMode:'backwards'}}>Fog Mode estimates how late your first train will be and tells you, before you board, whether you will make the next one.</p>
    <div className="mt-8 flex flex-wrap gap-3 pop" style={{animationDelay:'.9s',animationFillMode:'backwards'}}><a className="btn btn-signal" href="#try" onClick={e=>go(e,'#try')}>Check my journey</a><a className="btn btn-ghost" href="#how" onClick={e=>go(e,'#how')}>See how it works</a></div></div>
   <div className="lg:col-span-5"><JourneyCard j={j} res={assess(j,false)} access={false}/><p className="text-xs text-soft mt-2">Illustrative example.</p></div></div></section>)}
