package com.example.disco.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.example.disco.auth.CustomUserDetails;
import com.example.disco.entity.Post;
import com.example.disco.entity.User;
import com.example.disco.entity.Vote;
import com.example.disco.repository.PostRepository;
import com.example.disco.repository.UserRepository;
import com.example.disco.service.VoteService;

@RestController
@RequestMapping("/api/votes")
public class VoteController {

    @Autowired
    private PostRepository postRepository;

    @Autowired
    private VoteService voteService;

    @PostMapping("/{postId}")
    public ResponseEntity<Map<String, Object>> vote(
            @PathVariable("postId") Long postId,
            @RequestParam("value") int value,
            @AuthenticationPrincipal CustomUserDetails userDetails
    ) {
        if (userDetails == null) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Please login first"));
        }

        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        User currentUser = userDetails.getUser(); // 🔥 IMPORTANT

        voteService.vote(post, currentUser, value);

        Map<String, Object> response = new HashMap<>();
        response.put("score", post.getScore());
        response.put("userVote", post.getUserVote(currentUser.getId()));

        return ResponseEntity.ok(response);
    }
}
