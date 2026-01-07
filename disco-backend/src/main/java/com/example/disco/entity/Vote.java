package com.example.disco.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "votes")
public class Vote {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    private User user;

    @ManyToOne
    private Post post;

    @Column(name = "vote_value")
    private int value; // +1 or -1

    public Vote() {}

    public Vote(User user, Post post, int value) {
        this.user = user;
        this.post = post;
        this.value = value;
    }

    // Getters & Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
    public Post getPost() { return post; }
    public void setPost(Post post) { this.post = post; }
    public int getValue() { return value; }
    public void setValue(int value) { this.value = value; }
}
