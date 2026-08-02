package com.example.taskmanagement.mapper;

import com.example.taskmanagement.dto.request.RegisterRequest;
import com.example.taskmanagement.entity.User;
import com.example.taskmanagement.enums.Role;

public class UserMapper {

    private UserMapper() {
    }

    public static User toEntity(RegisterRequest request) {

        User user = new User();

        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());

        // Every new registered user is a USER
        user.setRole(Role.USER);

        return user;
    }
}