package com.unirideconnect.mapper;

import com.unirideconnect.dto.RideDto;
import com.unirideconnect.dto.UserDto;
import com.unirideconnect.model.Ride;

public class RideMapper {

    public static RideDto mapToRideDto(Ride ride) {
        if (ride == null) return null;

        UserDto driverDto = UserMapper.mapToUserDto(ride.getDriver());

        return RideDto.builder()
                .id(ride.getId())
                .source(ride.getSource())
                .destination(ride.getDestination())
                .rideTime(ride.getRideTime())
                .availableSeats(ride.getAvailableSeats())
                .farePerSeat(ride.getFarePerSeat())
                .driver(driverDto)     
                .build();
    }

    public static Ride mapToRide(RideDto dto) {
        if (dto == null) return null;

        return Ride.builder()
                .id(dto.getId())
                .source(dto.getSource())
                .destination(dto.getDestination())
                .rideTime(dto.getRideTime())
                .availableSeats(dto.getAvailableSeats())
                .farePerSeat(dto.getFarePerSeat())
                .build();
    }
}
