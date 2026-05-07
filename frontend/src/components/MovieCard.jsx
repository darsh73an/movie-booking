import { Link } from 'react-router-dom'
import { Star, Clock } from 'lucide-react'

export default function MovieCard({ movie }) {
  const fallbackPoster = `https://via.placeholder.com/300x450/12121a/e50914?text=${encodeURIComponent(movie.title)}`

  return (
    <Link to={`/movie/${movie.id}`} className="movie-card group block">
      <div className="relative overflow-hidden rounded-xl bg-cinema-card border border-cinema-border hover:border-cinema-accent transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-cinema-accent/20">
        
        {/* Poster */}
        <div className="relative aspect-[2/3] overflow-hidden">
          <img
            src={movie.posterPath || fallbackPoster}
            alt={movie.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            onError={(e) => { e.target.src = fallbackPoster }}
          />
          
          {/* Overlay on hover */}
          <div className="movie-overlay absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent flex flex-col justify-end p-4">
            <p className="text-xs text-cinema-text/80 line-clamp-3 mb-3">{movie.overview}</p>
            <div className="bg-cinema-accent text-white text-center py-2 rounded-lg text-sm font-semibold">
              Book Tickets
            </div>
          </div>

          {/* Rating badge */}
          <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
            <Star size={12} className="text-cinema-gold fill-cinema-gold" />
            <span className="text-cinema-gold text-xs font-bold">{movie.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Info */}
        <div className="p-3">
          <h3 className="font-display text-lg text-white tracking-wide leading-tight truncate">
            {movie.title}
          </h3>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            {movie.genres?.slice(0, 2).map((g) => (
              <span key={g} className="text-xs px-2 py-0.5 rounded-full bg-cinema-border text-cinema-muted">
                {g}
              </span>
            ))}
            {movie.runtime > 0 && (
              <span className="text-xs text-cinema-muted flex items-center gap-1 ml-auto">
                <Clock size={11} /> {movie.runtime}m
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  )
}
