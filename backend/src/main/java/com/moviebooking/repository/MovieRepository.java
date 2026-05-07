package com.moviebooking.repository;

import com.moviebooking.model.Movie;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MovieRepository extends MongoRepository<Movie, String> {
    List<Movie> findByNowShowing(boolean nowShowing);
    Optional<Movie> findByTmdbId(String tmdbId);
    List<Movie> findByTitleContainingIgnoreCase(String title);
}
