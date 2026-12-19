import Headline from '../components/Headline'
import Reveal from '../components/Reveal'; import { weather,months } from '../data/journeys'
export default function Weather(){return(<section className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24"><Headline as="h2" className="headline max-w-2xl">When the weather works against the timetable.</Headline>
 <Reveal stagger className="mt-10">{weather.map(w=><div key={w.route} className="rule py-5 grid md:grid-cols-[1fr_1fr_2fr] gap-4 items-center"><h3 className="font-serif text-xl">{w.route}</h3>
  <p>{w.cond}<br/><span className="text-sm text-soft">{w.note}</span></p>
  <div role="img" aria-label={`Likely delay months: ${w.peak.map(i=>months[i]).join(', ')}`} className="grid grid-cols-12 gap-1">{months.map((m,i)=><div key={i} className="text-center text-xs mono py-2" style={w.peak.includes(i)?{background:'var(--signal)',color:'var(--ink)',fontWeight:600}:{background:'var(--fog)',color:'var(--soft)'}}>{m}</div>)}</div></div>)}</Reveal>
 <p className="text-xs text-soft mt-4">Illustrative seasonal patterns, not forecasts.</p></section>)}
