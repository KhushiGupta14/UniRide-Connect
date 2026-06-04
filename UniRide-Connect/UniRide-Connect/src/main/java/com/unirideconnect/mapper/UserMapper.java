package com.unirideconnect.mapper;

import com.unirideconnect.dto.UserDto;
import com.unirideconnect.model.User;

public class UserMapper {

    public static UserDto mapToUserDto(User user) {
        if (user == null) return null;

        return UserDto.builder()
                .id(user.getId())
                .name(user.getName())
                .email(user.getEmail())
                .phone(user.getPhone())
                .rating(user.getRating())
                .build();
    }

    public static User mapToUser(UserDto userDto) {
        if (userDto == null) return null;

        return User.builder()
                .id(userDto.getId())
                .name(userDto.getName())
                .email(userDto.getEmail())
                .password(userDto.getPassword())  
                .phone(userDto.getPhone())
                .rating(userDto.getRating())
                .build();
    }
}
