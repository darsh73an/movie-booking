import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import MovieDetail from './pages/MovieDetail'
import BookingPage from './pages/BookingPage'
import Confirmation from './pages/Confirmation'

export default function App() {
  return (
    <div className="min-h-screen bg-cinema-dark">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetail />} />
        <Route path="/book/:showtimeId" element={<BookingPage />} />
        <Route path="/confirmation/:ref" element={<Confirmation />} />
      </Routes>
    </div>
  )
}
