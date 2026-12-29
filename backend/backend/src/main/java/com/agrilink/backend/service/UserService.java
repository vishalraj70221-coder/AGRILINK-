package com.agrilink.backend.service;

import com.agrilink.backend.model.User;
import com.agrilink.backend.repository.UserRepository;
import com.agrilink.backend.security.JwtUtil;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // REGISTER USER
    public Map<String, Object> registerUser(User user) {
        String role = user.getRole();

        if (role == null ||
                (!role.equalsIgnoreCase("FARMER") &&
                        !role.equalsIgnoreCase("BUYER"))) {

            throw new IllegalArgumentException("Invalid user role");
        }

        user.setRole(role.toUpperCase());
        // Hash password before saving
        user.setPassword(
                passwordEncoder.encode(user.getPassword())
        );
        System.out.println("PASSWORD HASHED: " +
                user.getPassword().startsWith("$2"));
        User savedUser = userRepository.save(user);
        // Keep the remaining existing code
        String token = jwtUtil.generateToken(
                savedUser.getEmail(),
                savedUser.getRole(),
                savedUser.getId()
        );

        Map<String, Object> response = new HashMap<>();

        response.put("token", token);
        response.put("user", getSafeUserDetails(savedUser));

        return response;
    }

    // LOGIN USER
    public Map<String, Object> login(String email, String password) {

        Optional<User> userOpt = userRepository.findByEmail(email);

        if (userOpt.isPresent()) {

            User user = userOpt.get();

            // Compare entered password with stored BCrypt hash
            if (passwordEncoder.matches(password, user.getPassword())) {

                String token = jwtUtil.generateToken(
                        user.getEmail(),
                        user.getRole(),
                        user.getId()
                );

                Map<String, Object> response = new HashMap<>();

                response.put("token", token);
                response.put("user", getSafeUserDetails(user));

                return response;
            }
        }

        return null;
    }

    // RETURN SAFE USER DETAILS
    private Map<String, Object> getSafeUserDetails(User user) {

        Map<String, Object> details = new HashMap<>();

        details.put("id", user.getId());
        details.put("name", user.getName());
        details.put("email", user.getEmail());
        details.put("role", user.getRole());
        details.put("location", user.getLocation());

        return details;
    }

    public Optional<User> getUserByEmail(String email) {
        return userRepository.findByEmail(email);
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }
}
