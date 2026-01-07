package com.example.disco.controller;

import java.io.IOException;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.example.disco.dto.PostRequest;
import com.example.disco.entity.Post;
import com.example.disco.entity.PostStatus;
import com.example.disco.entity.User;
import com.example.disco.repository.UserRepository;
import com.example.disco.service.PostAccessService;
import com.example.disco.service.PostImageService;
import com.example.disco.service.PostService;
import com.example.disco.service.UserService;

@RestController
@RequestMapping("/api/posts")
public class PostController {

    @Autowired
    private PostService postService;

    @Autowired
    private PostAccessService accessService;
    
    @Autowired
    private UserService userService;
    
    @Autowired
    private PostImageService postImageService;

    @Autowired
    private UserRepository userRepo;
    
    @GetMapping
    @PreAuthorize("hasAuthority('ADMIN')")
    public List<Post> getAllPosts() {
        return postService.findAll();
    }
    
    @GetMapping("/visible")
    public List<Post> getAllVisiblePosts() {
        return postService.findAllVisible();
    }

//    @GetMapping("/{id}")
//    public ResponseEntity<Post> getPostById(@PathVariable("id") Long id) {
//        Optional<Post> postOpt = postService.findById(id);
//        if (!postOpt.isPresent()) return ResponseEntity.notFound().build();
//
//        Post post = postOpt.get();
//        post.incrementViewCount(); 
//        postService.save(post);    
//        return ResponseEntity.ok(post);
//    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Post> getPostById(
            @PathVariable("id") Long id,
            Principal principal
    ) {
        Optional<Post> postOpt = postService.findById(id);
        if (!postOpt.isPresent()) return ResponseEntity.notFound().build();

        Post post = postOpt.get();

        if (post.isHidden()) {
            if (principal == null ||
                !post.getUser().getEmail().equals(principal.getName())) {
                return ResponseEntity.notFound().build();
            }
        }

        post.incrementViewCount();
        postService.save(post);
        return ResponseEntity.ok(post);
    }

    @PostMapping
    public Post createPost(@ModelAttribute PostRequest postRequest) { 
        return postService.createPostWithImages(postRequest); 
    }

//    @PutMapping("/{id}")
//    public ResponseEntity<Post> updatePost(@PathVariable("id") Long id, @RequestBody Post details) {
//        Optional<Post> p = postService.findById(id);
//        if (!p.isPresent()) return ResponseEntity.notFound().build();
//
//        Post post = p.get();
//        post.setTitle(details.getTitle());
//        post.setContent(details.getContent());
//        post.setPostType(details.getPostType());
//        post.setPaid(details.isPaid());
//        post.setPrice(details.getPrice());
//        return ResponseEntity.ok(postService.save(post));
//    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Post> updatePost(
    		@PathVariable("id") Long id,
            @ModelAttribute PostRequest postRequest) throws IOException {

        Post updated = postService.updatePostWithImages(id, postRequest);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePost(@PathVariable("id") Long id) {
        postService.deleteById(id);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/search")
    public List<Post> searchPosts(@RequestParam("search") String search) {
        return postService.findByContentContainingIgnoreCase(search);
    }
    
    @PutMapping("/{id}/hide")
    public ResponseEntity<?> hidePost(@PathVariable("id") Long id, Principal principal) {

        User user = userService.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        postService.hidePost(id, user.getId());

        return ResponseEntity.ok().build();
    }
    
    @GetMapping("/{postId}/view")
    public ResponseEntity<?> viewPost(@PathVariable("postId") Long postId, @RequestParam("userId") Long userId) {

    	Post post = postService.findById(postId)
    	        .orElseThrow(() -> new RuntimeException("Post not found"));

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (!accessService.canView(post, user)) {
            return ResponseEntity.status(403).body("Access denied");
        }

        return ResponseEntity.ok(post);
    }
    
    @GetMapping("/{postId}/images")
    public ResponseEntity<List<String>> getPostImages(
            @PathVariable("postId") Long postId
    ) {
        return ResponseEntity.ok(
                postImageService.getImageUrlsByPostId(postId)
        );
    }
    
//    @PatchMapping("/{id}/lock") // Path becomes /api/posts/{id}/lock
//    @PreAuthorize("hasAnyAuthority('ADMIN', 'ROLE_ADMIN')")
//    public ResponseEntity<?> toggleLock(@PathVariable("id") Long id) {
//        try {
//            Post post = postService.getPostById(id); // Using your service to find the post
//            
//            if (post == null) {
//                return ResponseEntity.status(HttpStatus.NOT_FOUND).body("Post not found");
//            }
//
//            // Toggle logic based on 	your Enum
//            if (post.getStatus() == PostStatus.ACTIVE) {
//                post.setStatus(PostStatus.LOCKED);
//            } else if (post.getStatus() == PostStatus.LOCKED) {
//                post.setStatus(PostStatus.ACTIVE);
//            } else {
//                return ResponseEntity.badRequest().body("Only Active or Locked posts can be toggled.");
//            }
//
//            postService.save(post);
//            return ResponseEntity.ok(post.getStatus());
//        } catch (Exception e) {
//            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(e.getMessage());
//        }
//    }
    
    @PatchMapping("/{id}/lock")
    public ResponseEntity<?> toggleLock(@PathVariable("id") Long id) {
        try {
            Post post = postService.getPostById(id);
            if (post == null) return ResponseEntity.notFound().build();

            // Safe toggle: Treat NULL or anything else as ACTIVE to start
            if (post.getStatus() == PostStatus.LOCKED) {
                post.setStatus(PostStatus.ACTIVE);
            } else {
                post.setStatus(PostStatus.LOCKED);
            }

            postService.save(post); // The error happens here if DB isn't ready
            return ResponseEntity.ok(post.getStatus());
        } catch (Exception e) {
            // Log the actual error to your IntelliJ/Eclipse console
            e.printStackTrace(); 
            return ResponseEntity.status(500).body("DB Error: " + e.getMessage());
        }
    }
    
}


