package com.example.disco.controller;

import java.io.IOException;
import java.security.Principal;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.disco.dto.UpdateUserRequest;
import com.example.disco.entity.Post;
import com.example.disco.entity.User;
import com.example.disco.repository.PostRepository;
import com.example.disco.service.PostService;
import com.example.disco.service.UserService;
import com.example.disco.service.WalletService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;
    
    @Autowired
    private PostService postService;
    
    @Autowired
    private PostRepository postRepository;

    @GetMapping("/me")
    public User getMe(Principal principal) {
        return userService.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    @PutMapping("/me")
    public User updateMe(
            @RequestBody UpdateUserRequest request,
            Principal principal
    ) {
        return userService.updateUser(principal.getName(), request);
    }
    
    @GetMapping("/{username}/posts")
    public ResponseEntity<List<Post>> getUsersPosts(@PathVariable("username") String username) {
        Optional<User> userOptional = userService.findByUsername(username);

        if (userOptional.isEmpty()) {
            return ResponseEntity.notFound().build();
        }

        User user = userOptional.get();
        List<Post> posts = postService.getPostsByUserId(user.getId());
        return ResponseEntity.ok(posts);
    }

    @GetMapping("/{userId}/posts/hidden")
    public List<Post> getHiddenPosts(@PathVariable("userId") Long userId) {
        return postRepository.findByUserIdAndHiddenTrue(userId);
    }

    @PutMapping("/me/avatar")
    public ResponseEntity<?> updateAvatar(
            @RequestParam("avatar") MultipartFile avatar,
            Principal principal
    ) throws Exception {

        User user = userService.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        String avatarUrl = userService.uploadAvatar(user.getId(), avatar);
        user.setAvatarUrl(avatarUrl);
        userService.saveUser(user);

        return ResponseEntity.ok(
                Map.of("avatarUrl", avatarUrl)
        );
    }

    @DeleteMapping("/me")
    public ResponseEntity<?> deleteMe(Principal principal) {
        userService.deleteByEmail(principal.getName());
        return ResponseEntity.ok("Account deleted");
    }
    
    @GetMapping("/search")
    public List<User> searchUsers(@RequestParam("search") String search) {
        return userService.searchUsers(search);
    }

}
