import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { showtimeAPI, bookingAPI, movieAPI } from '../api'
import SeatGrid from '../components/SeatGrid'
import { Ticket, User, Mail, Phone, ArrowLeft } from 'lucide-react'
import toast from 'react-hot-toast'

export default function BookingPage() {
  const { showtimeId } = useParams()
  const navigate = useNavigate()

  const [showtime, setShowtime] = useState(null)
  const [movie, setMovie] = useState(null)
  const [selectedSeats, setSelectedSeats] = useState([])
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(false)

  useEffect(() => {
    const load = async () => {
      try {
        const stRes = await showtimeAPI.getById(showtimeId)
        setShowtime(stRes.data)
        const mRes = await movieAPI.getById(stRes.data.movieId)
        setMovie(mRes.data)
      } catch {
        toast.error('Failed to load showtime')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [showtimeId])

  const toggleSeat = (seatId) => {
    setSelectedSeats((prev) =>
      prev.includes(seatId) ? prev.filter((s) => s !== seatId) : [...prev, seatId]
    )
  }

  const handleBook = async (e) => {
    e.preventDefault()
    if (selectedSeats.length === 0) { toast.error('Please select at least one seat'); return }
    if (!form.name || !form.email) { toast.error('Please fill in your details'); return }

    setBooking(true)
    try {
      const payload = {
        showtimeId,
        movieId: showtime.movieId,
        movieTitle: movie?.title,
        userName: form.name,
        userEmail: form.email,
        userPhone: form.phone,
        selectedSeats,
      }
      const res = await bookingAPI.create(payload)
      toast.success('Booking confirmed!')
      navigate(`/confirmation/${res.data.bookingRef}`)
    } catch (err) {
      toast.error(err.response?.data?.error || 'Booking failed')
    } finally {
      setBooking(false)
    }
  }

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-cinema-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  const totalAmount = selectedSeats.length * (showtime?.price || 0)

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 animate-slide-up">
      {/* Back button */}
      <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-cinema-muted hover:text-white mb-6 transition-colors text-sm">
        <ArrowLeft size={16} /> Back
      </button>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Seat Selection */}
        <div className="md:col-span-3 bg-cinema-card rounded-2xl border border-cinema-border p-6">
          <div className="mb-6">
            <h1 className="font-display text-3xl text-white tracking-wider">{movie?.title}</h1>
            <p className="text-cinema-muted text-sm mt-1">
              {showtime?.date} &bull; {showtime?.time} &bull; {showtime?.screen} &bull;
              <span className="text-cinema-accent font-semibold ml-1">{showtime?.format}</span>
            </p>
          </div>

          <SeatGrid
            bookedSeats={showtime?.bookedSeats || []}
            selectedSeats={selectedSeats}
            onSeatToggle={toggleSeat}
            totalSeats={showtime?.totalSeats || 60}
          />
        </div>

        {/* Booking Form & Summary */}
        <div className="md:col-span-2 space-y-4">
          {/* Selected Seats */}
          <div className="bg-cinema-card rounded-2xl border border-cinema-border p-5">
            <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
              <Ticket size={16} className="text-cinema-accent" /> Selected Seats
            </h3>
            {selectedSeats.length === 0 ? (
              <p className="text-cinema-muted text-sm">Click seats on the left to select</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {selectedSeats.map((s) => (
                  <span key={s} className="px-2 py-1 bg-cinema-accent text-white text-xs rounded-lg font-bold">{s}</span>
                ))}
              </div>
            )}
            {selectedSeats.length > 0 && (
              <div className="mt-4 pt-4 border-t border-cinema-border">
                <div className="flex justify-between text-sm">
                  <span className="text-cinema-muted">{selectedSeats.length} × ₹{showtime?.price}</span>
                  <span className="text-cinema-gold font-bold text-lg">₹{totalAmount}</span>
                </div>
              </div>
            )}
          </div>

          {/* User Details */}
          <form onSubmit={handleBook} className="bg-cinema-card rounded-2xl border border-cinema-border p-5 space-y-4">
            <h3 className="font-semibold text-white">Your Details</h3>

            <div className="relative">
              <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cinema-muted" />
              <input
                type="text"
                placeholder="Full Name *"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                className="w-full bg-cinema-dark border border-cinema-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-cinema-text placeholder-cinema-muted focus:outline-none focus:border-cinema-accent transition-colors"
              />
            </div>

            <div className="relative">
              <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cinema-muted" />
              <input
                type="email"
                placeholder="Email *"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
                className="w-full bg-cinema-dark border border-cinema-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-cinema-text placeholder-cinema-muted focus:outline-none focus:border-cinema-accent transition-colors"
              />
            </div>

            <div className="relative">
              <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-cinema-muted" />
              <input
                type="tel"
                placeholder="Phone Number"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full bg-cinema-dark border border-cinema-border rounded-lg pl-9 pr-4 py-2.5 text-sm text-cinema-text placeholder-cinema-muted focus:outline-none focus:border-cinema-accent transition-colors"
              />
            </div>

            <button
              type="submit"
              disabled={booking || selectedSeats.length === 0}
              className="w-full py-3 bg-cinema-accent hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors text-sm tracking-wide"
            >
              {booking ? 'Booking...' : `Confirm Booking — ₹${totalAmount}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
