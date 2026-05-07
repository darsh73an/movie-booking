export default function SeatGrid({ bookedSeats = [], selectedSeats = [], onSeatToggle, totalSeats = 60 }) {
  const cols = 10
  const rows = Math.ceil(totalSeats / cols)
  const rowLabels = 'ABCDEFGHIJ'.split('')

  return (
    <div className="space-y-4">
      {/* Screen */}
      <div className="relative mb-8">
        <div className="w-3/4 mx-auto h-2 bg-gradient-to-r from-transparent via-cinema-accent to-transparent rounded-full opacity-70" />
        <p className="text-center text-cinema-muted text-xs mt-2 tracking-[0.3em] uppercase">Screen</p>
      </div>

      {/* Seat Grid */}
      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {rowLabels.slice(0, rows).map((row) => (
            <div key={row} className="flex items-center gap-1 mb-1.5 justify-center">
              <span className="w-5 text-cinema-muted text-xs text-right shrink-0">{row}</span>
              <div className="flex gap-1 mx-2">
                {Array.from({ length: cols }, (_, i) => {
                  const seatId = `${row}${i + 1}`
                  const isBooked = bookedSeats.includes(seatId)
                  const isSelected = selectedSeats.includes(seatId)

                  return (
                    <button
                      key={seatId}
                      disabled={isBooked}
                      onClick={() => !isBooked && onSeatToggle(seatId)}
                      title={seatId}
                      className={`seat ${
                        isBooked
                          ? 'seat-booked'
                          : isSelected
                          ? 'seat-selected'
                          : 'seat-available'
                      }`}
                    >
                      {i + 1}
                    </button>
                  )
                })}
              </div>
              <span className="w-5 text-cinema-muted text-xs shrink-0">{row}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-6 mt-6 text-xs text-cinema-muted">
        <div className="flex items-center gap-2">
          <div className="w-6 h-5 rounded-t-md bg-cinema-border" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-5 rounded-t-md bg-cinema-accent" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-5 rounded-t-md bg-cinema-card opacity-50 border border-cinema-border" />
          <span>Booked</span>
        </div>
      </div>
    </div>
  )
}
