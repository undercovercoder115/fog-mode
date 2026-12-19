import Headline from '../components/Headline'
import Reveal from '../components/Reveal'
const R=[['Standard','12 min'],['Accessibility Mode','22 min']]
export default function Access(){return(<section className="bg-fog py-24"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid md:grid-cols-12 gap-10">
 <Reveal className="md:col-span-6"><Headline as="h2" className="headline">Some transfers need more than a timetable gives.</Headline><p className="mt-4 text-soft max-w-lg">Senior citizens and passengers with mobility needs often take longer on stairs, bridges and long platforms. Accessibility Mode adds time to the transfer before judging your risk. The allowances here are illustrative.</p></Reveal>
 <div className="md:col-span-5 md:col-start-8"><p className="text-sm text-soft">Same transfer, before and after</p>{R.map(([a,b],i)=><div key={a} className="rule py-4 flex justify-between items-baseline"><span>{a}</span><span className={'mono text-3xl '+(i?'':'text-soft')}>{b}</span></div>)}</div></div></section>)}
