import React from 'react'
import { Link } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import dayjs from 'dayjs'


const ShowsList = () => {
const { shows, loading, error } = useAppContext()


if (loading) return <div>Loading shows...</div>
if (error) return <div className="text-red-600">{error}</div>
if (!shows.length) return <div>No shows available</div>


return (
<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
{shows.map(show => {
const available = show.totalSeats - (show.bookedSeats?.length || 0)
return (
<div key={show.id} className="bg-white p-4 rounded-lg shadow-sm">
<h3 className="font-semibold text-lg">{show.name}</h3>
<p className="text-sm text-gray-500">{dayjs(show.startTime).format('DD MMM YYYY, HH:mm')}</p>
<p className="mt-2">Available Seats: <strong>{available}</strong></p>
<Link to={`/booking/${show.id}`} className="mt-3 inline-block bg-blue-600 text-white px-3 py-1 rounded">Book</Link>
</div>
)
})}
</div>
)
}


export default ShowsList