import { useState } from 'react'
import { books } from '../books.js'
import trend from '../assets/chart-trend.png'
import category from '../assets/chart-category.png'

// Interactive previews built from the real output in each GitHub repository.
const Frame = ({ children, controls, note }) => (
  <div className="flex min-h-[340px] flex-col rounded-3xl bg-mist p-5 sm:p-7">
    <div className="grid flex-1 grid-cols-[minmax(0,1fr)] items-center">{children}</div>
    <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap gap-2">{controls}</div>
      <span className="text-[13px] text-soft">{note}</span>
    </div>
  </div>
)
const Tabs = ({ options, value, onPick }) => options.map((o) => (
  <button key={o} className="small-btn" aria-pressed={o === value} onClick={() => onPick(o)}>{o}</button>
))

function Viz() {
  const [view, setView] = useState('Monthly trend')
  const monthly = view === 'Monthly trend'
  return (
    <Frame note="Generated sample data" controls={<Tabs options={['Monthly trend', 'By category']} value={view} onPick={setView} />}>
      <img src={monthly ? trend : category} width="1200" height="600" className="h-auto w-full rounded-2xl bg-white p-2"
        alt={monthly ? 'Line chart of total sales for each month' : 'Bar chart comparing average sales across four product categories'} />
    </Frame>
  )
}

const sorts = { Cheapest: (a, b) => a[1] - b[1], Priciest: (a, b) => b[1] - a[1], 'A to Z': (a, b) => a[0].localeCompare(b[0]) }
const average = books.reduce((sum, b) => sum + b[1], 0) / books.length
function Scrape() {
  const [sort, setSort] = useState('Cheapest')
  return (
    <Frame note={`${books.length} books, average £${average.toFixed(2)}`} controls={<Tabs options={Object.keys(sorts)} value={sort} onPick={setSort} />}>
      <div className="rounded-2xl bg-white p-4">
        <table className="w-full table-fixed text-left text-sm">
          <thead>
            <tr className="text-soft"><th className="px-2 pb-2 font-medium">Book title</th><th className="w-20 px-2 pb-2 text-right font-medium">Price</th></tr>
          </thead>
          <tbody>
            {[...books].sort(sorts[sort]).slice(0, 6).map(([title, price]) => (
              <tr key={title} className="border-t border-line">
                <td className="truncate p-2" title={title}>{title}</td>
                <td className="p-2 text-right tabular-nums">£{price.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  )
}

// [room, slot, subject, batch, status]
const requests = [
  ['Block A · 104', 'Mon 09:00', 'Statistics', 'BSc DS · 2nd yr', 'Approved'],
  ['Block C · 212', 'Mon 11:00', 'Database Systems', 'BCA · 3rd yr', 'Pending'],
  ['Central Library', 'Tue 14:00', 'Research Methods', 'MBA · 1st yr', 'Approved'],
  ['Block E · 008', 'Wed 10:00', 'Python Lab', 'BSc DS · 1st yr', 'Pending'],
  ['Block B · 301', 'Thu 12:00', 'Economics', 'BA · 2nd yr', 'Rejected'],
]
const roles = {
  Teacher: { note: 'Requests a room and tracks it', action: false },
  Admin: { note: 'Approves or rejects each request', action: true },
  Student: { note: 'Read-only published timetable', action: false },
}
const badge = { Approved: 'bg-emerald-100 text-emerald-800', Pending: 'bg-amber-100 text-amber-800', Rejected: 'bg-rose-100 text-rose-800' }
function Booking() {
  const [role, setRole] = useState('Teacher')
  const [decided, setDecided] = useState({})
  const base = roles[role]
  const rows = requests.map((q) => [...q.slice(0, 4), decided[q[0] + q[1]] || q[4]])
  const r = { ...base, rows: role === 'Student' ? rows.filter((q) => q[4] === 'Approved') : rows }
  const decide = (key, status) => setDecided((d) => ({ ...d, [key]: status }))
  return (
    <Frame note={`Sample data · ${r.note}`} controls={<Tabs options={Object.keys(roles)} value={role} onPick={setRole} />}>
      <div className="rounded-2xl bg-white p-4">
        <ul className="grid gap-2 text-sm">
          {r.rows.map(([room, slot, subject, batch, status]) => (
            <li key={room + slot} className="flex items-center justify-between gap-3 border-t border-line p-2 first:border-t-0">
              <div className="min-w-0">
                <p className="truncate font-medium">{subject} <span className="font-normal text-soft">· {batch}</span></p>
                <p className="text-soft">{room} · {slot}</p>
              </div>
              {r.action && status === 'Pending'
                ? <span className="flex shrink-0 gap-1.5"><button className="small-btn" onClick={() => decide(room + slot, 'Approved')}>Approve</button><button className="small-btn" onClick={() => decide(room + slot, 'Rejected')}>Reject</button></span>
                : <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${badge[status]}`}>{status}</span>}
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  )
}

export default { viz: Viz, scrape: Scrape, booking: Booking }
