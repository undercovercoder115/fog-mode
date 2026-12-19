import Headline from '../components/Headline'
import Reveal from '../components/Reveal'
const S=[['Add your journey','Two train numbers and the station where you change.'],['We predict the delay','Past delays, weather and season go into one estimate.'],['You get the plan','A risk label, the reason, and other trains if you need them.']]
export default function Steps(){return(<section id="how" className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24">
 <Headline as="h2" className="headline max-w-2xl">Three steps, one answer.</Headline>
 <Reveal stagger className="mt-12">{S.map(([t,d],i)=><div key={t} className="rule py-6 grid grid-cols-[3.5rem_1fr] md:grid-cols-[6rem_1fr_1fr] gap-4">
  <span className="mono text-soft">0{i+1}</span><h3 className="font-serif text-2xl">{t}</h3><p className="text-soft col-start-2 md:col-start-3">{d}</p></div>)}</Reveal></section>)}
