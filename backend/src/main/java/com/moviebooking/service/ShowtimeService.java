package com.moviebooking.service;

import com.moviebooking.model.Showtime;
import com.moviebooking.repository.ShowtimeRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.*;

@Service
public class ShowtimeService {

    private final ShowtimeRepository showtimeRepository;

    public ShowtimeService(ShowtimeRepository showtimeRepository) {
        this.showtimeRepository = showtimeRepository;
    }

    public List<Showtime> getShowtimesByMovie(String movieId) {
        return showtimeRepository.findByMovieId(movieId);
    }

    public List<Showtime> getShowtimesByMovieAndDate(String movieId, String date) {
        return showtimeRepository.findByMovieIdAndDate(movieId, date);
    }

    public Optional<Showtime> getShowtimeById(String id) {
        return showtimeRepository.findById(id);
    }

    public Showtime save(Showtime showtime) {
        return showtimeRepository.save(showtime);
    }

    // Seed showtimes for a movie across next 5 days
    public void seedShowtimesForMovie(String movieId) {
        if (!showtimeRepository.findByMovieId(movieId).isEmpty()) return;

        String[] times = {"10:00 AM", "1:30 PM", "4:45 PM", "8:00 PM", "11:00 PM"};
        String[] screens = {"Screen 1", "Screen 2", "Screen 3"};
        String[] formats = {"2D", "3D", "IMAX"};
        double[] prices = {180.0, 220.0, 320.0};

        LocalDate today = LocalDate.now();
        List<Showtime> showtimes = new ArrayList<>();

        for (int d = 0; d < 5; d++) {
            String date = today.plusDays(d).toString();
            for (int i = 0; i < times.length; i++) {
                Showtime st = new Showtime();
                st.setMovieId(movieId);
                st.setDate(date);
                st.setTime(times[i]);
                st.setScreen(screens[i % screens.length]);
                st.setFormat(formats[i % formats.length]);
                st.setPrice(prices[i % prices.length]);
                st.setTotalSeats(60);
                st.setBookedSeats(new ArrayList<>());
                showtimes.add(st);
            }
        }
        showtimeRepository.saveAll(showtimes);
    }
}
