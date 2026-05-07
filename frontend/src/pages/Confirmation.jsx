import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { bookingAPI } from '../api'
import { CheckCircle, Ticket, Home, Calendar, Clock, Monitor } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Confirmation() {
  const { ref } = useParams()
  const [booking, setBooking] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    bookingAPI.getByRef(ref)
      .then((r) => setBooking(r.data))
      .catch(() => toast.error('Could not load booking'))
      .finally(() => setLoading(false))
  }, [ref])

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-cinema-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!booking) return (
    <div className="text-center py-24 text-cinema-muted">Booking not found</div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full animate-slide-up">
        {/* Success Icon */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 mb-4">
            <CheckCircle size={40} className="text-green-400" />
          </div>
          <h1 className="font-display text-4xl text-white tracking-wider">Booking Confirmed!</h1>
          <p className="text-cinema-muted mt-2 text-sm">Your tickets are ready</p>
        </div>

        {/* Ticket Card */}
        <div className="bg-cinema-card rounded-2xl border border-cinema-border overflow-hidden">
          {/* Ticket Header */}
          <div className="bg-cinema-accent px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/70 text-xs uppercase tracking-widest">Booking Ref</p>
                <p className="font-display text-2xl text-white tracking-widest">{booking.bookingRef}</p>
              </div>
              <Ticket size={36} className="text-white/50" />
            </div>
          </div>

          {/* Ticket Body */}
          <div className="px-6 py-5 space-y-4">
            <h2 className="font-display text-2xl text-white">{booking.movieTitle}</h2>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-start gap-2">
                <Calendar size={14} className="text-cinema-accent mt-0.5" />
                <div>
                  <p className="text-cinema-muted text-xs">Date</p>
                  <p className="text-white font-medium">{booking.showDate}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={14} className="text-cinema-accent mt-0.5" />
                <div>
                  <p className="text-cinema-muted text-xs">Time</p>
                  <p className="text-white font-medium">{booking.showTime}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Monitor size={14} className="text-cinema-accent mt-0.5" />
                <div>
                  <p className="text-cinema-muted text-xs">Screen</p>
                  <p className="text-white font-medium">{booking.screen}</p>
                </div>
              </div>
              <div>
                <p className="text-cinema-muted text-xs">Seats</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {booking.selectedSeats?.map((s) => (
                    <span key={s} className="text-xs px-1.5 py-0.5 bg-cinema-accent text-white rounded font-bold">{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Dotted divider */}
            <div className="border-t border-dashed border-cinema-border my-2" />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-cinema-muted text-xs">Guest</p>
                <p className="text-white font-medium">{booking.userName}</p>
                <p className="text-cinema-muted text-xs">{booking.userEmail}</p>
              </div>
              <div className="text-right">
                <p className="text-cinema-muted text-xs">Total Paid</p>
                <p className="font-display text-2xl text-cinema-gold">₹{booking.totalAmount}</p>
              </div>
            </div>
          </div>

          {/* Dotted tear line */}
          <div className="relative flex items-center px-4">
            <div className="w-6 h-6 rounded-full bg-cinema-dark -ml-3" />
            <div className="flex-1 border-t border-dashed border-cinema-border" />
            <div className="w-6 h-6 rounded-full bg-cinema-dark -mr-3" />
          </div>

          <div className="px-6 py-4 text-center">
            <p className="text-cinema-muted text-xs">Show this at the counter • Enjoy your movie!</p>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <Link
            to="/"
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-cinema-card border border-cinema-border rounded-xl text-cinema-text hover:border-cinema-accent transition-colors text-sm font-medium"
          >
            <Home size={16} /> Back to Home
          </Link>
          <button
            onClick={() => window.print()}
            className="flex-1 py-3 bg-cinema-accent hover:bg-red-700 text-white rounded-xl text-sm font-medium transition-colors"
          >
            Print Ticket
          </button>
        </div>
      </div>
    </div>
  )
}
