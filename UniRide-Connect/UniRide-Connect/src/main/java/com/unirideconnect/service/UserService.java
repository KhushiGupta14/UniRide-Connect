package com.unirideconnect.service;

import com.unirideconnect.dto.UserDto;
import com.unirideconnect.model.User;

public interface UserService {
    User registerUser(UserDto userDto);
    User findByEmail(String email);
    User updateUser(String email, UserDto userDto); 

    User getUserById(Long id);
}
