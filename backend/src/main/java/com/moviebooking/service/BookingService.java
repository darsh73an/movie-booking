package com.moviebooking.service;

import com.moviebooking.model.Booking;
import com.moviebooking.model.Showtime;
import com.moviebooking.repository.BookingRepository;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.*;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final ShowtimeRepository showtimeRepository;

    public BookingService(BookingRepository bookingRepository,
                          ShowtimeRepository showtimeRepository) {
        this.bookingRepository = bookingRepository;
        this.showtimeRepository = showtimeRepository;
    }

    public Booking createBooking(Booking bookingRequest) {
        // Fetch showtime
        Showtime showtime = showtimeRepository.findById(bookingRequest.getShowtimeId())
                .orElseThrow(() -> new RuntimeException("Showtime not found"));

        // Check seat availability
        List<String> requested = bookingRequest.getSelectedSeats();
        List<String> alreadyBooked = showtime.getBookedSeats();

        for (String seat : requested) {
            if (alreadyBooked.contains(seat)) {
                throw new RuntimeException("Seat " + seat + " is already booked!");
            }
        }

        // Lock seats
        alreadyBooked.addAll(requested);
        showtime.setBookedSeats(alreadyBooked);
        showtimeRepository.save(showtime);

        // Build booking
        bookingRequest.setBookingRef(generateRef());
        bookingRequest.setBookedAt(LocalDateTime.now());
        bookingRequest.setStatus("CONFIRMED");
        bookingRequest.setTotalSeats(requested.size());
        bookingRequest.setTotalAmount(requested.size() * showtime.getPrice());
        bookingRequest.setShowDate(showtime.getDate());
        bookingRequest.setShowTime(showtime.getTime());
        bookingRequest.setScreen(showtime.getScreen());

        return bookingRepository.save(bookingRequest);
    }

    public Optional<Booking> getBookingByRef(String ref) {
        return bookingRepository.findByBookingRef(ref);
    }

    public List<Booking> getBookingsByEmail(String email) {
        return bookingRepository.findByUserEmail(email);
    }

    private String generateRef() {
        return "MB" + System.currentTimeMillis() % 1000000;
    }
}
