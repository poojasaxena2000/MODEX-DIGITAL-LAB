import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import ApiClient from '../api/ApiClient'
import SeatGrid from '../components/SeatGrid'

function BookingPage() {
  const { id } = useParams()
  const navigate = useNavigate()

  const [show, setShow] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selectedSeats, setSelectedSeats] = useState([])
  const [bookingStatus, setBookingStatus] = useState('')

  const refreshShows = async () => {
    try {
      const res = await ApiClient.getShow(id)
      setShow(res.data)
    } catch (err) {
      setError(err?.message || 'Failed to load')
    }
  }

  useEffect(() => {
    const load = async () => {
      try {
        const res = await ApiClient.getShow(id)
        setShow(res.data)
      } catch (err) {
        setError(err?.message || 'Failed to load')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])




  

  const onSelect = (seat, sel) => {
    setSelectedSeats(prev =>
      sel ? [...prev, seat] : prev.filter(s => s !== seat)
    )
  }

  const confirmBooking = async () => {
    if (!selectedSeats.length) return alert('Select seats first')

    setBookingStatus('PENDING')

    try {
      const res = await ApiClient.bookSeats(id, { seats: selectedSeats })

      if (res.data?.status === 'CONFIRMED') {
        setBookingStatus('CONFIRMED')
        await refreshShows()
        setTimeout(() => navigate('/'), 1200)
      } else {
        setBookingStatus('FAILED')
      }
    } catch (err) {
      setBookingStatus('FAILED')
      setError(err?.message || 'Booking failed')
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div className="text-red-600">{error}</div>
  if (!show) return <div>No show</div>

  const booked = show.bookedSeats || []

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-semibold">{show.name}</h2>
        <p className="text-sm text-gray-500">
          Start: {new Date(show.startTime).toLocaleString()}
        </p>
        <p className="mt-2">Total seats: {show.totalSeats}</p>

        <div className="mt-4">
          <SeatGrid
            total={show.totalSeats}
            booked={booked}
            onSelect={onSelect}
          />
        </div>
      </div>

      <div className="bg-white p-4 rounded shadow">
        <h3 className="font-medium">Selected Seats</h3>
        <div className="mt-2">
          {selectedSeats.length ? selectedSeats.join(', ') : 'None'}
        </div>

        <div className="mt-4">
          <button
            onClick={confirmBooking}
            className="bg-blue-600 text-white px-3 py-2 rounded"
          >
            Confirm Booking
          </button>
        </div>

        {bookingStatus && (
          <div className="mt-3">
            Status: <strong>{bookingStatus}</strong>
          </div>
        )}
      </div>
    </div>
  )
}

export default BookingPage
