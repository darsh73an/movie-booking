package com.moviebooking.controller;

import com.moviebooking.model.Showtime;
import com.moviebooking.service.ShowtimeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/showtimes")
public class ShowtimeController {

    private final ShowtimeService showtimeService;

    public ShowtimeController(ShowtimeService showtimeService) {
        this.showtimeService = showtimeService;
    }

    // GET /api/showtimes/movie/{movieId}
    @GetMapping("/movie/{movieId}")
    public ResponseEntity<List<Showtime>> getByMovie(@PathVariable String movieId) {
        return ResponseEntity.ok(showtimeService.getShowtimesByMovie(movieId));
    }

    // GET /api/showtimes/movie/{movieId}?date=2025-05-10
    @GetMapping("/movie/{movieId}/date")
    public ResponseEntity<List<Showtime>> getByMovieAndDate(
            @PathVariable String movieId,
            @RequestParam String date) {
        return ResponseEntity.ok(showtimeService.getShowtimesByMovieAndDate(movieId, date));
    }

    // GET /api/showtimes/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Showtime> getById(@PathVariable String id) {
        return showtimeService.getShowtimeById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
