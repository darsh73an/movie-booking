package com.moviebooking.controller;

import com.moviebooking.model.Movie;
import com.moviebooking.service.MovieService;
import com.moviebooking.service.ShowtimeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

    private final MovieService movieService;
    private final ShowtimeService showtimeService;

    public MovieController(MovieService movieService, ShowtimeService showtimeService) {
        this.movieService = movieService;
        this.showtimeService = showtimeService;
    }

    // GET /api/movies — returns now showing movies (with auto-seed if empty)
    @GetMapping
    public ResponseEntity<List<Movie>> getNowShowing() {
        List<Movie> movies = movieService.getAllNowShowing();
        if (movies.isEmpty()) {
            movies = movieService.seedDemoMovies();
        }
        // Ensure showtimes exist for each movie
        for (Movie m : movies) {
            showtimeService.seedShowtimesForMovie(m.getId());
        }
        return ResponseEntity.ok(movies);
    }

    // GET /api/movies/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Movie> getMovieById(@PathVariable String id) {
        return movieService.getMovieById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // GET /api/movies/search?q=title
    @GetMapping("/search")
    public ResponseEntity<List<Movie>> search(@RequestParam String q) {
        return ResponseEntity.ok(movieService.searchMovies(q));
    }

    // POST /api/movies/sync — sync from TMDB
    @PostMapping("/sync")
    public ResponseEntity<List<Movie>> syncFromTMDB() {
        List<Movie> movies = movieService.syncNowPlayingFromTMDB();
        for (Movie m : movies) {
            showtimeService.seedShowtimesForMovie(m.getId());
        }
        return ResponseEntity.ok(movies);
    }
}
