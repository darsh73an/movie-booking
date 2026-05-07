package com.moviebooking.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.moviebooking.model.Movie;
import com.moviebooking.repository.MovieRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class MovieService {

    private final MovieRepository movieRepository;
    private final RestTemplate restTemplate;
    private final ObjectMapper objectMapper;

    @Value("${tmdb.api.key}")
    private String tmdbApiKey;

    @Value("${tmdb.api.base-url}")
    private String tmdbBaseUrl;

    @Value("${tmdb.image.base-url}")
    private String imageBaseUrl;

    public MovieService(MovieRepository movieRepository) {
        this.movieRepository = movieRepository;
        this.restTemplate = new RestTemplate();
        this.objectMapper = new ObjectMapper();
    }

    // Fetch now playing movies from TMDB and store in MongoDB
    public List<Movie> syncNowPlayingFromTMDB() {
        try {
            String url = tmdbBaseUrl + "/movie/now_playing?api_key=" + tmdbApiKey + "&language=en-US&page=1";
            String response = restTemplate.getForObject(url, String.class);
            JsonNode root = objectMapper.readTree(response);
            JsonNode results = root.get("results");

            List<Movie> movies = new ArrayList<>();
            for (JsonNode node : results) {
                String tmdbId = node.get("id").asText();

                // Skip if already exists
                if (movieRepository.findByTmdbId(tmdbId).isPresent()) {
                    movies.add(movieRepository.findByTmdbId(tmdbId).get());
                    continue;
                }

                Movie movie = new Movie();
                movie.setTmdbId(tmdbId);
                movie.setTitle(node.get("title").asText());
                movie.setOverview(node.path("overview").asText(""));
                movie.setPosterPath(imageBaseUrl + node.path("poster_path").asText(""));
                movie.setBackdropPath(imageBaseUrl + node.path("backdrop_path").asText(""));
                movie.setReleaseDate(node.path("release_date").asText(""));
                movie.setRating(node.path("vote_average").asDouble(0.0));
                movie.setLanguage(node.path("original_language").asText("en"));
                movie.setNowShowing(true);

                // Genre IDs from TMDB
                List<String> genres = new ArrayList<>();
                JsonNode genreIds = node.path("genre_ids");
                for (JsonNode gid : genreIds) {
                    genres.add(mapGenre(gid.asInt()));
                }
                movie.setGenres(genres);

                movieRepository.save(movie);
                movies.add(movie);
            }
            return movies;

        } catch (Exception e) {
            // If TMDB key not set, return seeded movies from DB
            return movieRepository.findByNowShowing(true);
        }
    }

    public List<Movie> getAllNowShowing() {
        List<Movie> movies = movieRepository.findByNowShowing(true);
        if (movies.isEmpty()) {
            return syncNowPlayingFromTMDB();
        }
        return movies;
    }

    public Optional<Movie> getMovieById(String id) {
        return movieRepository.findById(id);
    }

    public List<Movie> searchMovies(String query) {
        return movieRepository.findByTitleContainingIgnoreCase(query);
    }

    // Seed sample movies for demo (when TMDB key not configured)
    public List<Movie> seedDemoMovies() {
        if (!movieRepository.findByNowShowing(true).isEmpty()) {
            return movieRepository.findByNowShowing(true);
        }

        List<Movie> demoMovies = List.of(
            createDemo("1", "Avengers: Endgame",
                "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions.",
                "https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg",
                "2024-04-26", 8.4, List.of("Action", "Adventure", "Sci-Fi")),
            createDemo("2", "Inception",
                "A thief who enters the dreams of others to steal secrets gets a chance to have his past erased.",
                "https://image.tmdb.org/t/p/w500/9gk7adHYeDvHkCSEqAvQNLV5Uge.jpg",
                "2024-07-16", 8.8, List.of("Action", "Sci-Fi", "Thriller")),
            createDemo("3", "Interstellar",
                "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
                "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
                "2024-11-07", 8.6, List.of("Adventure", "Drama", "Sci-Fi")),
            createDemo("4", "The Dark Knight",
                "Batman faces the Joker, a criminal mastermind who seeks to create chaos in Gotham City.",
                "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
                "2024-07-18", 9.0, List.of("Action", "Crime", "Drama")),
            createDemo("5", "Dune: Part Two",
                "Paul Atreides unites with Chani and the Fremen while seeking revenge against those who destroyed his family.",
                "https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg",
                "2024-03-01", 8.5, List.of("Sci-Fi", "Adventure", "Drama"))
        );

        return movieRepository.saveAll(demoMovies);
    }

    private Movie createDemo(String tmdbId, String title, String overview,
                              String poster, String date, double rating, List<String> genres) {
        Movie m = new Movie();
        m.setTmdbId(tmdbId);
        m.setTitle(title);
        m.setOverview(overview);
        m.setPosterPath(poster);
        m.setBackdropPath(poster);
        m.setReleaseDate(date);
        m.setRating(rating);
        m.setLanguage("en");
        m.setRuntime(150);
        m.setGenres(genres);
        m.setNowShowing(true);
        return m;
    }

    private String mapGenre(int id) {
        Map<Integer, String> genres = Map.ofEntries(
            Map.entry(28, "Action"), Map.entry(12, "Adventure"),
            Map.entry(16, "Animation"), Map.entry(35, "Comedy"),
            Map.entry(80, "Crime"), Map.entry(18, "Drama"),
            Map.entry(14, "Fantasy"), Map.entry(27, "Horror"),
            Map.entry(9648, "Mystery"), Map.entry(10749, "Romance"),
            Map.entry(878, "Sci-Fi"), Map.entry(53, "Thriller"),
            Map.entry(10752, "War"), Map.entry(37, "Western")
        );
        return genres.getOrDefault(id, "Other");
    }
}
