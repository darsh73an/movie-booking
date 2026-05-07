package com.moviebooking.model;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Document(collection = "bookings")
public class Booking {

    @Id
    private String id;

    private String showtimeId;
    private String movieId;
    private String movieTitle;
    private String showDate;
    private String showTime;
    private String screen;

    private String userName;
    private String userEmail;
    private String userPhone;

    private List<String> selectedSeats;
    private int totalSeats;
    private double totalAmount;

    private String bookingRef;
    private LocalDateTime bookedAt;
    private String status; // CONFIRMED, CANCELLED
}
