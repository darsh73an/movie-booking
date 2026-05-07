import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { movieAPI } from '../api'
import MovieCard from '../components/MovieCard'
import { Film, RefreshCw } from 'lucide-react'
import toast from 'react-hot-toast'

export default function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [searchParams] = useSearchParams()
  const searchQuery = searchParams.get('search')

  const fetchMovies = async () => {
    setLoading(true)
    try {
      const res = searchQuery
        ? await movieAPI.search(searchQuery)
        : await movieAPI.getAll()
      setMovies(res.data)
    } catch {
      toast.error('Failed to load movies')
    } finally {
      setLoading(false)
    }
  }

  const syncTMDB = async () => {
    setSyncing(true)
    try {
      const res = await movieAPI.sync()
      setMovies(res.data)
      toast.success(`Synced ${res.data.length} movies from TMDB!`)
    } catch {
      toast.error('Sync failed — check your TMDB API key in application.properties')
    } finally {
      setSyncing(false)
    }
  }

  useEffect(() => { fetchMovies() }, [searchQuery])

  return (
    <main className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero Banner */}
      {!searchQuery && (
        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-cinema-card via-cinema-dark to-cinema-card border border-cinema-border mb-10 p-8 md:p-12">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top_left,#e50914,transparent_60%)]" />
          <div className="relative z-10">
            <p className="text-cinema-accent font-semibold tracking-widest text-sm uppercase mb-2">🎬 Now Showing</p>
            <h1 className="font-display text-5xl md:text-7xl text-white tracking-wider mb-3">
              Book Your <br />
              <span className="text-cinema-accent">Perfect Seat</span>
            </h1>
            <p className="text-cinema-muted max-w-md">
              Choose from the latest movies, pick your showtime, and select your seats — all in one place.
            </p>
            <button
              onClick={syncTMDB}
              disabled={syncing}
              className="mt-6 flex items-center gap-2 bg-cinema-accent hover:bg-red-700 text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors disabled:opacity-60"
            >
              <RefreshCw size={16} className={syncing ? 'animate-spin' : ''} />
              {syncing ? 'Syncing from TMDB...' : 'Sync Live Movies (TMDB)'}
            </button>
          </div>
        </div>
      )}

      {/* Search result heading */}
      {searchQuery && (
        <div className="mb-6">
          <h2 className="font-display text-3xl text-white tracking-wider">
            Results for <span className="text-cinema-accent">"{searchQuery}"</span>
          </h2>
        </div>
      )}

      {/* Loading */}
      {loading && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl bg-cinema-card aspect-[2/3]" />
          ))}
        </div>
      )}

      {/* Movies Grid */}
      {!loading && movies.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {movies.map((m) => <MovieCard key={m.id} movie={m} />)}
        </div>
      )}

      {/* Empty state */}
      {!loading && movies.length === 0 && (
        <div className="text-center py-24">
          <Film size={48} className="mx-auto text-cinema-muted mb-4" />
          <p className="text-cinema-muted text-lg">No movies found</p>
          <p className="text-cinema-border text-sm mt-1">Try syncing from TMDB or check your backend</p>
        </div>
      )}
    </main>
  )
}
