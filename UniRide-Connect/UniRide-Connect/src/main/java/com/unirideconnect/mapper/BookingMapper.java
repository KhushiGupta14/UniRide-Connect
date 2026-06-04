package com.unirideconnect.mapper;

import com.unirideconnect.dto.BookingDto;
import com.unirideconnect.model.Booking;

public class BookingMapper {
	public static BookingDto mapToBookingDto(Booking booking) {
		BookingDto bookingDto = BookingDto.builder().id(booking.getId()).ride(RideMapper.mapToRideDto(booking.getRide()))
				.student(UserMapper.mapToUserDto(booking.getStudent())).status(booking.getStatus()).build();
		return bookingDto;
	}
	
	public static Booking mapToBooking(BookingDto booking) {
		Booking b = Booking.builder().id(booking.getId()).ride(RideMapper.mapToRide(booking.getRide())).student(UserMapper.mapToUser(booking.getStudent()))
				.status(booking.getStatus()).build();
		return b;
	}
}
