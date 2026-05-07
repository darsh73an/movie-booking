package com.moviebooking.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "showtimes")
public class Showtime {

    @Id
    private String id;

    private String movieId;
    private String date;         // e.g. "2025-05-10"
    private String time;         // e.g. "10:30 AM"
    private String screen;       // e.g. "Screen 1"
    private String format;       // "2D", "3D", "IMAX"
    private double price;        // base ticket price
    private int totalSeats;      // e.g. 60
    private List<String> bookedSeats; // seat ids that are already booked
}
