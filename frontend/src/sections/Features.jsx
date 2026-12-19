import Headline from '../components/Headline'
import Reveal from '../components/Reveal'; import { features,featureText } from '../data/journeys'
export default function Features(){return(<section id="features" className="mx-auto max-w-[1360px] px-5 sm:px-8 py-24"><Headline as="h2" className="headline">Feature index</Headline>
 <Reveal as="ol" stagger className="mt-10">{features.map((f,i)=><li key={f} className="rule py-4 grid grid-cols-[3rem_1fr] md:grid-cols-[5rem_1fr_1fr] gap-x-4"><span className="mono text-soft">{String(i+1).padStart(2,'0')}</span><span className="font-serif text-xl">{f}</span><span className="text-soft col-start-2 md:col-start-3">{featureText[i]}</span></li>)}</Reveal></section>)}
