import RiskBadge from './RiskBadge'
const Flap=({t})=>t.split('').map((c,i)=><span key={i} className="flap mono">{c}</span>)
export default function JourneyCard({j,res,access}){return(
 <article className="box bg-paper p-5 sm:p-6" aria-label="Connection summary">
  <div className="flex justify-between gap-3 flex-wrap"><span className="mono text-sm text-soft">{j.train1} to {j.train2}</span><RiskBadge level={res.level}/></div>
  <p className="headline mt-4" style={{fontSize:'clamp(1.5rem,3.5vw,2.25rem)'}}>{j.station}</p>
  <dl className="grid grid-cols-3 gap-4 mt-6 text-sm">
   <div><dt className="text-soft">Arrives</dt><dd className="mt-1 text-lg"><Flap t={j.scheduledArr}/></dd></div>
   <div><dt className="text-soft">Predicted delay</dt><dd className="mono text-lg mt-1">{j.delay} min</dd></div>
   <div><dt className="text-soft">Transfer</dt><dd className="mono text-lg mt-1">{res.transfer} min{access?' (+ access)':''}</dd></div></dl></article>)}
