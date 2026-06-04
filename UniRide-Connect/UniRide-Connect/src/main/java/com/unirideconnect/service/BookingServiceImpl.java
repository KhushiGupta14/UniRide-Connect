package com.unirideconnect.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.unirideconnect.exception.BadRequestException;
import com.unirideconnect.exception.ResourceNotFoundException;
import com.unirideconnect.model.Booking;
import com.unirideconnect.model.Ride;
import com.unirideconnect.model.User;
import com.unirideconnect.repository.BookingRepository;
import com.unirideconnect.repository.RideRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BookingServiceImpl implements BookingService {

    private final BookingRepository bookingRepository;
    private final RideRepository rideRepository;

    @Override
    public Booking requestBooking(Long rideId, User student) {

        Ride ride = rideRepository.findById(rideId)
                .orElseThrow(() -> new ResourceNotFoundException("Ride not found"));

        if (ride.getAvailableSeats() <= 0) {
            throw new BadRequestException("No seats available");
        }

        boolean alreadyBooked = bookingRepository
                .existsByRideAndStudent(ride, student);

        if (alreadyBooked) {
            throw new BadRequestException("You already booked this ride");
        }

        ride.setAvailableSeats(ride.getAvailableSeats() - 1);
        rideRepository.save(ride);

        Booking booking = Booking.builder()
                .ride(ride)
                .student(student)
                .status("CONFIRMED")
                .build();

        return bookingRepository.save(booking);
    }

	@Override
	public List<Booking> getBookingsByStudent(User student) {
		List<Booking> bookings = bookingRepository.findByStudent(student);

	    if (bookings.isEmpty()) {
	        throw new ResourceNotFoundException("No bookings found for this student");
	    }

	    return bookings;
	}

	@Override
	public Booking cancelBooking(Long bookingId, User student) {
		Booking booking = bookingRepository.findById(bookingId)
	            .orElseThrow(() -> new ResourceNotFoundException("Booking not found"));

	    if (!booking.getStudent().getId().equals(student.getId())) {
	        throw new BadRequestException("You cannot cancel this booking");
	    }

	    if ("CANCELLED".equals(booking.getStatus())) {
	        throw new BadRequestException("Booking already cancelled");
	    }

	    Ride ride = booking.getRide();
	    ride.setAvailableSeats(ride.getAvailableSeats() + 1);
	    rideRepository.save(ride);

	    booking.setStatus("CANCELLED");

	    return bookingRepository.save(booking);
	}
}
