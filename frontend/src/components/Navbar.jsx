import { Link, useNavigate } from 'react-router-dom'
import { Film, Search, Ticket } from 'lucide-react'
import { useState } from 'react'

export default function Navbar() {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  const handleSearch = (e) => {
    e.preventDefault()
    if (query.trim()) navigate(`/?search=${encodeURIComponent(query)}`)
  }

  return (
    <nav className="sticky top-0 z-50 bg-cinema-dark/90 backdrop-blur-md border-b border-cinema-border">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 bg-cinema-accent rounded-lg flex items-center justify-center">
            <Film size={20} className="text-white" />
          </div>
          <span className="font-display text-2xl tracking-wider text-white">CINEBOOK</span>
        </Link>

        {/* Search */}
        <form onSubmit={handleSearch} className="flex-1 max-w-md">
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-cinema-muted" />
            <input
              type="text"
              placeholder="Search movies..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-cinema-card border border-cinema-border rounded-lg pl-9 pr-4 py-2 text-sm text-cinema-text placeholder-cinema-muted focus:outline-none focus:border-cinema-accent transition-colors"
            />
          </div>
        </form>

        {/* Nav links */}
        <div className="ml-auto flex items-center gap-4">
          <Link to="/" className="text-cinema-muted hover:text-white text-sm transition-colors font-medium">
            Now Showing
          </Link>
          <div className="flex items-center gap-1 text-cinema-muted text-sm">
            <Ticket size={16} />
            <span>My Tickets</span>
          </div>
        </div>
      </div>
    </nav>
  )
}
