package com.example.disco.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.jspecify.annotations.Nullable;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.example.disco.dto.UpdateUserRequest;
import com.example.disco.entity.Role;
import com.example.disco.entity.User;
import com.example.disco.repository.UserRepository;

@Service
public class UserService {

	@Autowired
	private UserRepository userRepository;
	
	@Autowired
    private PasswordEncoder passwordEncoder; 

	public List<User> findAll() {
		return userRepository.findAll();
	}

	public Optional<User> findById(Long id) {
		return userRepository.findById(id);
	}

	public User saveUser(User user) {
		return userRepository.save(user);
	}

	public void deleteById(Long id) {
		userRepository.deleteById(id);
	}
	
//	public void deleteByUsername(String username) {
//		userRepository.deleteByUsername(username);
//	}
	
	@Transactional
	public void deleteByEmail(String email) {
	    User user = userRepository.findByEmail(email)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    userRepository.delete(user);
	}


	public Optional<User> findByUsername(String username) {
		return userRepository.findByUsername(username);
	}

	public Optional<User> findByEmail(String email) {
		return userRepository.findByEmail(email);
	}

//	public List<User> findByDisplayname(String displayName) {
//		return userRepository.findByDisplayNameContainingIgnoreCase(displayName);
//	}
	
	public List<User> searchUsers(String keyword) {
	    if (keyword == null || keyword.trim().isEmpty()) {
	        return List.of(); // or throw exception
	    }

	    return userRepository
	            .findByDisplayNameContainingIgnoreCaseOrUsernameContainingIgnoreCase(
	                    keyword,
	                    keyword
	            );
	}

	
	public String uploadAvatar(Long userId, MultipartFile file) throws IOException {

	    if (file == null || file.isEmpty()) {
	        throw new IllegalArgumentException("Avatar file is empty");
	    }

	    // Validate image type (basic protection)
	    String contentType = file.getContentType();
	    if (contentType == null || !contentType.startsWith("image/")) {
	        throw new IllegalArgumentException("Only image files are allowed");
	    }

	    // uploads/avatars/{userId}
	    Path uploadDir = Paths.get("uploads", "avatars", userId.toString());
	    Files.createDirectories(uploadDir);

	    // avatar_{uuid}.ext
	    String originalFilename = file.getOriginalFilename();
	    String extension = originalFilename != null && originalFilename.contains(".")
	            ? originalFilename.substring(originalFilename.lastIndexOf("."))
	            : ".jpg";

	    String filename = "avatar_" + UUID.randomUUID() + extension;
	    Path filePath = uploadDir.resolve(filename);

	    // Save file
	    Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

	    // Return public URL (same style as post images)
	    return "/api/files/avatars/" + userId + "/" + filename;
	}

	public User updateUser(String email, UpdateUserRequest request) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));

        // Update display name
        if (request.getDisplayName() != null && !request.getDisplayName().isBlank()) {
            user.setDisplayName(request.getDisplayName());
        }

        // Update bio
        if (request.getBio() != null) {
            user.setBio(request.getBio());
        }

        // Update email (optional)
        if (request.getEmail() != null && !request.getEmail().isBlank()) {

            // Prevent duplicate email
            userRepository.findByEmail(request.getEmail())
                    .filter(u -> !u.getId().equals(user.getId()))
                    .ifPresent(u -> {
                        throw new IllegalArgumentException("Email already in use");
                    });

            user.setEmail(request.getEmail());
        }

        if (request.getNewPassword() != null && !request.getNewPassword().isBlank()) {
            user.setPasswordHash(passwordEncoder.encode(request.getNewPassword()));
        }

        return userRepository.save(user);
    }
	
	public User changeRole(Long userId, Role newRole) {

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (user.getRole() == newRole) {
            return user; 
        }

        user.setRole(newRole);
        return userRepository.save(user);
    }



	
}
