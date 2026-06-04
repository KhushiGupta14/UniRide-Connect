package com.unirideconnect.dto;

import java.time.LocalDateTime;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class RideDto {

    private Long id;

    private String source;

    private String destination;

    private LocalDateTime rideTime;

    private int availableSeats;

    private double farePerSeat;

    private UserDto driver;
}
