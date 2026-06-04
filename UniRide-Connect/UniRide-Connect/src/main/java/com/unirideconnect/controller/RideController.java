package com.unirideconnect.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.unirideconnect.dto.RideDto;
import com.unirideconnect.mapper.RideMapper;
import com.unirideconnect.model.User;
import com.unirideconnect.service.RideService;
import com.unirideconnect.service.UserService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/rides")
public class RideController {

    private final RideService rideService;
    private final UserService userService;

    @PostMapping
    public RideDto createRide(@RequestBody RideDto rideDto) {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User driver = userService.findByEmail(email);

        var ride = RideMapper.mapToRide(rideDto);
        ride.setDriver(driver);

        var savedRide = rideService.createRide(ride);

        return RideMapper.mapToRideDto(savedRide);
    }

    @GetMapping("/search")
    public List<RideDto> searchRides(
            @RequestParam String source,
            @RequestParam String destination) {

        return rideService.searchRides(source, destination); // ✅ already DTO
    }

    @GetMapping("/my")
    public List<RideDto> getMyRides() {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String email = auth.getName();
        User driver = userService.findByEmail(email);

        return rideService.getRidesByDriver(driver); // ✅ already DTO
    }

    @GetMapping("/all")
    public ResponseEntity<List<RideDto>> getAllRides() {
        return ResponseEntity.ok(rideService.getAllRides());
    }
}
