package com.unirideconnect.controller;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.unirideconnect.dto.BookingDto;
import com.unirideconnect.mapper.BookingMapper;
import com.unirideconnect.model.Booking;
import com.unirideconnect.model.User;
import com.unirideconnect.service.BookingService;
import com.unirideconnect.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/bookings")
public class BookingController {

    private final BookingService bookingService;
    private final UserService userService;

    @PostMapping("/{rideId}")
    public BookingDto bookRide(@PathVariable Long rideId) {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User student = userService.findByEmail(email);

        var booking = bookingService.requestBooking(rideId, student);

        return BookingMapper.mapToBookingDto(booking);
    }

    @GetMapping("/my")
    public List<BookingDto> getMyBookings() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User student = userService.findByEmail(email);

        return bookingService.getBookingsByStudent(student)
                .stream()
                .map(BookingMapper::mapToBookingDto)
                .collect(Collectors.toList());
    }
    
    @PutMapping("/cancel/{bookingId}")
    public BookingDto cancelBooking(@PathVariable Long bookingId) {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User student = userService.findByEmail(email);

        Booking booking = bookingService.cancelBooking(bookingId, student);

        return BookingMapper.mapToBookingDto(booking);
    }

}
