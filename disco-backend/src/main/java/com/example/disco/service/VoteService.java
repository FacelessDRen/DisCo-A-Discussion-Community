package com.example.disco.service;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.disco.entity.Post;
import com.example.disco.entity.PostStatus;
import com.example.disco.entity.User;
import com.example.disco.entity.Vote;
import com.example.disco.repository.PostRepository;
import com.example.disco.repository.VoteRepository;

import jakarta.transaction.Transactional;

@Service
public class VoteService {

    @Autowired
    private VoteRepository voteRepository;

    @Transactional
    public void vote(Post post, User user, int value) {
        // Check existing vote
        Vote existing = voteRepository.findByPostAndUser(post, user).orElse(null);
        
        if (post.getStatus() == PostStatus.LOCKED) {
            throw new IllegalStateException("This post is locked. Voting is disabled.");
        }

        if (existing == null) {
            if (value != 0) {
                Vote newVote = new Vote(user, post, value);
                post.addVote(newVote);
                voteRepository.save(newVote);
            }
        } else {
            if (existing.getValue() == value || value == 0) {
                // undo vote
                post.removeVote(existing);
                voteRepository.delete(existing);
            } else {
                // change vote
                post.changeVote(existing, value);
                voteRepository.save(existing);
            }
        }
    }
}
