const M={safe:['Safe','var(--safe)','You should make it.'],moderate:['Moderate risk','var(--warn)','Tight. Move fast.'],high:['High risk','var(--danger)','You will likely miss it.']}
// Colour is never the only signal: label text plus a 3-step meter.
export default function RiskBadge({level,showNote=false}){const [t,c,n]=M[level];const i=['safe','moderate','high'].indexOf(level)+1
 return <div role="status" className="inline-flex items-center gap-3"><span className="flex gap-1" aria-hidden="true">
 {[1,2,3].map(k=><span key={k} style={{width:22,height:10,background:k<=i?c:'var(--mist)'}}/>)}</span>
 <span className="font-semibold" style={{color:c}}>{t}</span>{showNote&&<span className="text-soft text-sm">{n}</span>}</div>}
