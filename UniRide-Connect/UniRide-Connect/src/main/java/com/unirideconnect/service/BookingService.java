package com.unirideconnect.service;

import java.util.List;

import com.unirideconnect.model.Booking;
import com.unirideconnect.model.User;

public interface BookingService {
    Booking requestBooking(Long rideId, User student);

	List<Booking> getBookingsByStudent(User student);
	
	Booking cancelBooking(Long bookingId, User student);
}
