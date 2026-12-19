import { useEffect, useState } from 'react'
import RiskBadge from '../components/RiskBadge'

// The Lambda Function URL comes from the .env file (see .env.example)
const API = import.meta.env.VITE_API_URL
const LEVEL = { 'SAFE': 'safe', 'AT RISK': 'moderate', 'LIKELY MISSED': 'high' }

// default value for a datetime-local box: now + minutes, in local time
const soon = (min) => {
  const d = new Date(Date.now() + min * 60000)
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset())
  return d.toISOString().slice(0, 16)
}

async function call(body) {
  if (!API) throw new Error('VITE_API_URL is not set. Add it to the .env file and restart.')
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  const data = await res.json()
  if (!res.ok) throw new Error(data.error || 'Server error ' + res.status)
  return data
}

const inp = 'w-full min-h-[44px] bg-paper border border-ink px-3 mono'

export default function Live() {
  const [f, setF] = useState({ arrival: soon(60), departure: soon(100), walk_min: 5, walk_max: 15, backup: '' })
  const [trips, setTrips] = useState([])
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const load = () => call({ action: 'list' })
    .then((t) => setTrips(t.sort((a, b) => a.departure.localeCompare(b.departure))))
    .catch((e) => setError(e.message))

  useEffect(() => {
    load()
    const timer = setInterval(load, 15000)
    return () => clearInterval(timer)
  }, [])

  async function send(body) {
    setError(''); setBusy(true)
    try { await call(body); await load() } catch (e) { setError(e.message) }
    setBusy(false)
  }

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })

  return (
    <section id="live" className="bg-paper py-24">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-5">
          <h2 className="headline">Watch a real connection.</h2>
          <p className="mt-4 text-soft">
            This one runs on AWS. Your trip is saved, checked again every few minutes, and you get an email when the risk changes. Train delays are simulated with the buttons.
          </p>
          <form className="mt-6 grid gap-4" onSubmit={(e) => { e.preventDefault(); send({ action: 'create', ...f }) }}>
            <label className="grid gap-1 text-sm">First train reaches the junction at
              <input required type="datetime-local" className={inp} value={f.arrival} onChange={set('arrival')} /></label>
            <label className="grid gap-1 text-sm">Second train leaves at
              <input required type="datetime-local" className={inp} value={f.departure} onChange={set('departure')} /></label>
            <div className="grid grid-cols-2 gap-4">
              <label className="grid gap-1 text-sm">Fastest platform change (min)
                <input required type="number" min="0" className={inp} value={f.walk_min} onChange={set('walk_min')} /></label>
              <label className="grid gap-1 text-sm">Slowest platform change (min)
                <input required type="number" min="0" className={inp} value={f.walk_max} onChange={set('walk_max')} /></label>
            </div>
            <label className="grid gap-1 text-sm">Next train if you miss it
              <input required className={inp} placeholder="e.g. 12988 Jaipur Morning Link, 06:55" value={f.backup} onChange={set('backup')} /></label>
            <button className="btn btn-signal" disabled={busy}>Watch my connection</button>
          </form>
          {error && <p role="alert" className="mt-4" style={{ color: 'var(--danger)' }}>{error}</p>}
        </div>

        <div className="lg:col-span-7" aria-live="polite">
          {trips.length === 0 ? (
            <div className="box p-6 sm:p-8" style={{ borderStyle: 'dashed' }}>
              <p className="font-serif text-2xl">No trips yet.</p>
              <p className="text-soft mt-1">Add one on the left and it appears here.</p>
            </div>
          ) : trips.map((t) => (
            <div key={t.id} className="box bg-paper p-6 sm:p-8 mb-6 pop">
              <RiskBadge level={LEVEL[t.status] || 'safe'} showNote />
              <dl className="grid sm:grid-cols-3 gap-6 mt-6">
                <div><dt className="text-sm text-soft">Train 2 leaves</dt><dd className="mono text-xl">{t.departure.replace('T', ' ')}</dd></div>
                <div><dt className="text-sm text-soft">Train 1 delay</dt><dd className="mono text-3xl">{t.delay} min</dd></div>
                <div><dt className="text-sm text-soft">Backup</dt><dd className="mono text-sm">{t.backup}</dd></div>
              </dl>
              <div className="mt-6 rule pt-5">
                <p className="text-sm text-soft">Simulate a delay on the first train:</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {[0, 15, 30, 60].map((m) => (
                    <button key={m} disabled={busy} className="btn btn-ghost"
                      onClick={() => send({ action: 'update', id: t.id, delay: m })}>
                      {m === 0 ? 'On time' : m + ' min late'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
