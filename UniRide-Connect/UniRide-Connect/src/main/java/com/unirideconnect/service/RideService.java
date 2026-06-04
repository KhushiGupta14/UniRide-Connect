package com.unirideconnect.service;

import java.util.List;

import com.unirideconnect.dto.RideDto;
import com.unirideconnect.model.Ride;
import com.unirideconnect.model.User;

public interface RideService {
    Ride createRide(Ride ride);
    List<RideDto> searchRides(String source, String destination);
	List<RideDto> getRidesByDriver(User driver);
	List<RideDto> getAllRides();
}
