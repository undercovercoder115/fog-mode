export default function TimelineLeg({label,time,sub,shift=0,delayed}){return(
 <div className="rule py-4 grid grid-cols-[5.5rem_1fr] sm:grid-cols-[8rem_1fr_auto] gap-x-4 items-center">
  <span className="mono text-sm text-soft">{label}</span>
  <div className="relative h-3 bg-fog overflow-hidden"><div className="absolute inset-y-0 left-0 w-1/2" style={{background:delayed?'var(--danger)':'var(--ink)',transform:`translateX(${shift*8}%)`}}/></div>
  <span className="mono col-span-2 sm:col-span-1 mt-1 sm:mt-0">{time}<span className="text-soft text-sm"> {sub}</span></span></div>)}
