package com.unirideconnect.service;

import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;

import com.unirideconnect.dto.RideDto;
import com.unirideconnect.exception.ResourceNotFoundException;
import com.unirideconnect.mapper.RideMapper;
import com.unirideconnect.model.Ride;
import com.unirideconnect.model.User;
import com.unirideconnect.repository.RideRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class RideServiceImpl implements RideService {

    private final RideRepository rideRepository;

    @Override
    public Ride createRide(Ride ride) {
        return rideRepository.save(ride);
    }

    @Override
    public List<RideDto> searchRides(String source, String destination) {

        List<Ride> rides = rideRepository.findBySourceAndDestination(source, destination);

        if (rides.isEmpty()) {
            throw new ResourceNotFoundException("No rides found");
        }

        return rides.stream()
                .map(RideMapper::mapToRideDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<RideDto> getRidesByDriver(User driver) {

        List<Ride> rides = rideRepository.findByDriver(driver);

        if (rides.isEmpty()) {
            throw new ResourceNotFoundException("No rides found for this driver");
        }

        return rides.stream()
                .map(RideMapper::mapToRideDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<RideDto> getAllRides() {
        List<Ride> rides = rideRepository.findAll();

        return rides.stream()
                .map(RideMapper::mapToRideDto)
                .collect(Collectors.toList());
    }
}
