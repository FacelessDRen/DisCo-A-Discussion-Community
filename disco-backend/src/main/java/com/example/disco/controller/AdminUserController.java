package com.example.disco.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.disco.entity.Post;
import com.example.disco.entity.Role;
import com.example.disco.entity.User;
import com.example.disco.service.PostService;
import com.example.disco.service.UserService;

@RestController
@RequestMapping("/api/admin/users")
@PreAuthorize("hasRole('ADMIN')")
public class AdminUserController {

    @Autowired
    private UserService userService;
    
    @Autowired
    private PostService postService;

    @GetMapping
    public List<User> getAllUsers() {
        return userService.findAll();
    }

    @GetMapping("/{id}")
    public User getUser(@PathVariable("id") Long id) {
        return userService.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PutMapping("/{id}/role")
    public User changeRole(
            @PathVariable("id") Long id,
            @RequestParam("role") Role role
    ) {
        return userService.changeRole(id, role);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteUser(@PathVariable("id") Long id) {
        userService.deleteById(id);
        return ResponseEntity.ok("User deleted");
    }
    
    @GetMapping("/posts")
    public ResponseEntity<List<Post>> getAllPostsForModeration() {
        return ResponseEntity.ok(postService.findAll());
    }
    
}

