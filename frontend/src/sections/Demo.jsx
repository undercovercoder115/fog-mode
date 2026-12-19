import Headline from '../components/Headline'
import { useState } from 'react'
import { journeys,assess,fmt,toMin } from '../data/journeys'; import RiskBadge from '../components/RiskBadge'
export default function Demo({onSave}){
 const [f,setF]=useState({train1:'',train2:'',station:''}),[access,setAccess]=useState(false),[j,setJ]=useState(null),[note,setNote]=useState('')
 const run=(p)=>{const m=journeys.find(x=>x.train1===f.train1.trim())||journeys[0];setNote(p||journeys.some(x=>x.train1===f.train1.trim())?'':'No match, so this shows an illustrative sample.');setJ(m)}
 const res=j&&assess(j,access); const why=j&&(res.level==='safe'?`Your first train is predicted ${j.delay} minutes late, but you still have ${res.slack} minutes in hand after your transfer.`:
  `Your first train is predicted to arrive ${j.delay} minutes late, leaving ${res.slack<0?'insufficient':'little'} time for your ${res.transfer}-minute platform transfer. ${j.reason}`)
 const inp="w-full min-h-[44px] bg-paper border border-ink px-3 mono"
 return(<section id="try" className="bg-fog py-24"><div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
  <div className="lg:col-span-5"><Headline as="h2" className="headline">Try it with a journey.</Headline><p className="mt-4 text-soft">All results are illustrative mock data.</p>
   <div className="mt-6 box bg-ink text-paper" role="group" aria-label="Example journeys">
    <div className="flex justify-between px-4 py-2 text-sm" style={{color:'var(--mist)'}}><span>Arrivals board</span><span className="mono">illustrative</span></div>
    {journeys.map(x=><button key={x.id} aria-pressed={j?.id===x.id} className="w-full text-left grid grid-cols-[auto_1fr_auto] gap-3 items-center px-4 py-3 min-h-[56px] border-t border-[#ffffff22] cursor-pointer" style={{background:j?.id===x.id?'#ffffff1f':'transparent'}}
     onClick={()=>{setF({train1:x.train1,train2:x.train2,station:x.station});setJ(x);setNote('')}}>
     <span className="whitespace-nowrap">{x.scheduledArr.split('').map((c,i)=><span key={i} className="flap mono" style={{background:'#2A3544'}}>{c}</span>)}</span>
     <span><span className="block">{x.label.split(' (')[0]}</span><span className="mono text-xs" style={{color:'var(--mist)'}}>{x.train1}, {x.station}</span></span>
     <span className="mono text-signal">+{x.delay}</span></button>)}</div>
   <form className="mt-8 grid gap-4" onSubmit={e=>{e.preventDefault();run()}}>
    {[['train1','First train number'],['train2','Second train number'],['station','Connecting station']].map(([k,l])=><label key={k} className="grid gap-1 text-sm">{l}<input required className={inp} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/></label>)}
    <label className="flex items-center gap-3 min-h-[44px]"><input type="checkbox" className="w-6 h-6 accent-[var(--ink)]" checked={access} onChange={e=>setAccess(e.target.checked)}/>Accessibility Mode (extra transfer time)</label>
    <button className="btn btn-signal">Check my journey</button></form></div>
  <div className="lg:col-span-7" aria-live="polite">{!j?<div className="box p-6 sm:p-8" style={{borderStyle:'dashed'}}><p className="font-serif text-2xl">Your result will appear here.</p><p className="text-soft mt-1">Pick a train on the board, or type your own.</p>
    <div aria-hidden="true" className="mt-6 opacity-60">{['Risk','Predicted delay','Platform transfer','Why this alert?'].map(l=><div key={l} className="rule py-3 flex justify-between items-center"><span>{l}</span><span className="h-3 w-24 bg-mist"/></div>)}</div></div>:
   <div key={j.id+access} className="box bg-paper p-6 sm:p-8 pop"><RiskBadge level={res.level} showNote/>{note&&<p className="text-sm mt-2">{note}</p>}
    <dl className="grid sm:grid-cols-3 gap-6 mt-6"><div><dt className="text-sm text-soft">Predicted delay</dt><dd className="mono text-3xl">{j.delay} min</dd></div>
     <div><dt className="text-sm text-soft">Platform transfer</dt><dd className="mono text-3xl">{res.transfer} min</dd></div>
     <div><dt className="text-sm text-soft">Slack left</dt><dd className="mono text-3xl">{res.slack} min</dd></div></dl>
    <div className="mt-6 rule pt-5"><h3 className="font-serif text-xl">Why this alert?</h3><p className="mt-2 max-w-xl">{why}</p></div>
    {res.level==='high'&&<div className="mt-6 rule pt-5"><h3 className="font-serif text-xl">Missed Connection Rescue</h3>
     {j.alts.length?<ul>{j.alts.map(a=><li key={a.no} className="rule mt-3 pt-3 grid sm:grid-cols-[6rem_1fr_auto] gap-2"><span className="mono">{a.no}</span><span>{a.name}<br/><span className="text-sm text-soft">{a.route}</span></span><span className="mono">{a.dep}<br/><span className="text-sm text-soft">wait {a.wait} min</span></span></li>)}</ul>:<p className="text-soft mt-2">No alternatives in the sample data.</p>}</div>}
    <button className="btn btn-ghost mt-6" onClick={()=>onSave({...j,access,level:res.level})}>Save for offline</button></div>}</div></div></section>)}
