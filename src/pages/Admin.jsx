import React, { useState } from 'react'
import dayjs from 'dayjs'


const Admin = () => {
const { addShow, shows } = useAppContext()
const [name, setName] = useState('')
const [startTime, setStartTime] = useState('')
const [totalSeats, setTotalSeats] = useState(40)
const [error, setError] = useState('')
const [saving, setSaving] = useState(false)


const submit = async (e) => {
e.preventDefault()
setError('')
if (!name || !startTime || !totalSeats) { setError('Please fill all fields'); return }
setSaving(true)
try {
await addShow({ name, startTime: dayjs(startTime).toISOString(), totalSeats, bookedSeats: [] })
setName(''); setStartTime(''); setTotalSeats(40)
} catch (err) { setError(err?.message || 'Failed to create') }
finally { setSaving(false) }
}


return (
<div className="grid md:grid-cols-2 gap-6">
<form onSubmit={submit} className="bg-white p-4 rounded shadow">
<h2 className="font-semibold mb-3">Create Show / Trip</h2>
{error && <div className="text-red-600">{error}</div>}
<label className="block mt-2">Name
<input value={name} onChange={e=>setName(e.target.value)} className="w-full border p-2 rounded mt-1" />
</label>
<label className="block mt-2">Start Time
<input type="datetime-local" value={startTime} onChange={e=>setStartTime(e.target.value)} className="w-full border p-2 rounded mt-1" />
</label>
<label className="block mt-2">Total Seats
<input type="number" value={totalSeats} onChange={e=>setTotalSeats(Number(e.target.value))} className="w-full border p-2 rounded mt-1" />
</label>
<button className="mt-3 bg-green-600 text-white px-3 py-1 rounded" disabled={saving}>{saving ? 'Creating...' : 'Create'}</button>
</form>


<div>
<h3 className="font-semibold mb-2">Existing Shows</h3>
<div className="space-y-2">
{shows.map(s=> (
<div key={s.id} className="bg-white p-2 rounded shadow-sm">
<div className="flex justify-between items-center">
<div>
<div className="font-medium">{s.name}</div>
<div className="text-sm text-gray-500">Seats: {s.totalSeats} | Booked: {s.bookedSeats?.length || 0}</div>
</div>
</div>
</div>
))}
</div>
</div>
</div>
)
}


export default Admin