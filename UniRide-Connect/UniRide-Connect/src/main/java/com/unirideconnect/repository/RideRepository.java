package com.unirideconnect.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.unirideconnect.model.Ride;
import com.unirideconnect.model.User;

public interface RideRepository extends JpaRepository<Ride, Long>{
	
	@Query("SELECT r FROM Ride r WHERE r.source = ?1 and r.destination = ?2")
	List<Ride> findBySourceAndDestination(String source,String destination);
	
	@Query("SELECT r FROM Ride r WHERE r.driver = ?1")
	List<Ride> findByDriver(User driver);
}
