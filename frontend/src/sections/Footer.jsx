import Headline from '../components/Headline'
export default function Footer(){return(<><section className="mx-auto max-w-[1360px] px-5 sm:px-8 py-28"><Headline as="h2" className="h-display max-w-4xl">Know before the platform does.</Headline>
 <a href="#try" onClick={e=>{const l=window.__lenis;if(l){e.preventDefault();l.scrollTo('#try')}}} className="btn btn-signal mt-8">Check my journey</a></section>
 <footer className="rule"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 py-8 text-sm text-soft flex flex-wrap justify-between gap-3"><span className="font-serif text-ink text-lg">Fog Mode</span>
 <p className="max-w-xl">A frontend concept. All data is illustrative, with no real predictions and no affiliation with any railway.</p></div></footer></>)}
