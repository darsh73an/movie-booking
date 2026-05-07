import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { movieAPI, showtimeAPI } from '../api'
import { Star, Clock, Globe, Calendar, ChevronRight } from 'lucide-react'
import toast from 'react-hot-toast'

const formatDate = (dateStr) => {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' })
}

export default function MovieDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [movie, setMovie] = useState(null)
  const [showtimes, setShowtimes] = useState([])
  const [selectedDate, setSelectedDate] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const [mRes, sRes] = await Promise.all([
          movieAPI.getById(id),
          showtimeAPI.getByMovie(id),
        ])
        setMovie(mRes.data)
        setShowtimes(sRes.data)

        // Set default date to first available
        const dates = [...new Set(sRes.data.map((s) => s.date))].sort()
        if (dates.length) setSelectedDate(dates[0])
      } catch {
        toast.error('Failed to load movie details')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  const dates = [...new Set(showtimes.map((s) => s.date))].sort()
  const filteredShowtimes = showtimes.filter((s) => s.date === selectedDate)

  // Group by format
  const grouped = filteredShowtimes.reduce((acc, s) => {
    acc[s.format] = acc[s.format] || []
    acc[s.format].push(s)
    return acc
  }, {})

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-10 h-10 border-4 border-cinema-accent border-t-transparent rounded-full animate-spin" />
    </div>
  )

  if (!movie) return <div className="text-center py-24 text-cinema-muted">Movie not found</div>

  return (
    <div className="animate-fade-in">
      {/* Backdrop */}
      <div className="relative h-64 md:h-80 overflow-hidden">
        <img
          src={movie.backdropPath || movie.posterPath}
          alt={movie.title}
          className="w-full h-full object-cover"
          onError={(e) => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cinema-dark via-cinema-dark/60 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-4 -mt-24 relative z-10 pb-12">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Poster */}
          <div className="shrink-0">
            <img
              src={movie.posterPath}
              alt={movie.title}
              className="w-44 rounded-xl shadow-2xl border border-cinema-border"
              onError={(e) => { e.target.src = `https://via.placeholder.com/180x270/12121a/e50914?text=${encodeURIComponent(movie.title)}` }}
            />
          </div>

          {/* Info */}
          <div className="flex-1 pt-4">
            <h1 className="font-display text-4xl md:text-5xl text-white tracking-wider">{movie.title}</h1>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-sm">
              <div className="flex items-center gap-1 text-cinema-gold">
                <Star size={14} fill="currentColor" />
                <span className="font-bold">{movie.rating.toFixed(1)}</span>
              </div>
              {movie.runtime > 0 && (
                <span className="flex items-center gap-1 text-cinema-muted">
                  <Clock size={14} /> {movie.runtime} min
                </span>
              )}
              <span className="flex items-center gap-1 text-cinema-muted">
                <Globe size={14} /> {movie.language?.toUpperCase()}
              </span>
              {movie.releaseDate && (
                <span className="flex items-center gap-1 text-cinema-muted">
                  <Calendar size={14} /> {movie.releaseDate}
                </span>
              )}
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2 mt-3">
              {movie.genres?.map((g) => (
                <span key={g} className="px-3 py-1 rounded-full border border-cinema-accent/40 text-cinema-accent text-xs font-medium">
                  {g}
                </span>
              ))}
            </div>

            {/* Overview */}
            <p className="text-cinema-muted text-sm mt-4 leading-relaxed max-w-2xl">{movie.overview}</p>
          </div>
        </div>

        {/* Showtimes Section */}
        <div className="mt-12">
          <h2 className="font-display text-3xl text-white tracking-wider mb-6">Book Tickets</h2>

          {/* Date Selector */}
          <div className="flex gap-3 overflow-x-auto pb-2 mb-6">
            {dates.map((d) => (
              <button
                key={d}
                onClick={() => setSelectedDate(d)}
                className={`shrink-0 px-4 py-3 rounded-xl border text-sm font-medium transition-all ${
                  selectedDate === d
                    ? 'bg-cinema-accent border-cinema-accent text-white'
                    : 'bg-cinema-card border-cinema-border text-cinema-muted hover:border-cinema-accent hover:text-white'
                }`}
              >
                <div className="font-bold">{formatDate(d)}</div>
              </button>
            ))}
          </div>

          {/* Showtimes by Format */}
          {Object.keys(grouped).length === 0 && (
            <p className="text-cinema-muted text-sm">No showtimes available for this date.</p>
          )}

          {Object.entries(grouped).map(([format, shows]) => (
            <div key={format} className="mb-6">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-bold px-2 py-1 rounded ${
                  format === 'IMAX' ? 'bg-blue-600 text-white' :
                  format === '3D' ? 'bg-purple-600 text-white' :
                  'bg-cinema-border text-cinema-text'
                }`}>{format}</span>
                <div className="flex-1 h-px bg-cinema-border" />
              </div>
              <div className="flex flex-wrap gap-3">
                {shows.map((s) => {
                  const available = s.totalSeats - (s.bookedSeats?.length || 0)
                  return (
                    <button
                      key={s.id}
                      onClick={() => navigate(`/book/${s.id}`)}
                      className="group flex flex-col items-start px-5 py-3 rounded-xl border border-cinema-border bg-cinema-card hover:border-cinema-accent hover:bg-cinema-accent/10 transition-all"
                    >
                      <span className="font-bold text-white text-lg">{s.time}</span>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-cinema-muted">{s.screen}</span>
                        <span className="text-xs text-green-400">{available} seats</span>
                        <span className="text-xs text-cinema-gold font-bold">₹{s.price}</span>
                      </div>
                      <div className="flex items-center gap-1 text-cinema-accent text-xs mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        Select seats <ChevronRight size={12} />
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
