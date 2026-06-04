package com.unirideconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.unirideconnect.model.Booking;
import com.unirideconnect.model.Ride;
import com.unirideconnect.model.User;

public interface BookingRepository extends JpaRepository<Booking, Long> {

	@Query("SELECT b FROM Booking b WHERE b.student = ?1")
	List<Booking> findByStudent(User student);

	boolean existsByRideAndStudent(Ride ride, User student);
}
