package com.example.disco.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.*;

@Entity
@Table(name = "posts")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Post {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id")
    @JsonIgnoreProperties({"posts"})
    private User user;

    @ManyToOne
    @JoinColumn(name = "community_id")
    @JsonIgnoreProperties({"posts"})
    private Community community;
    
    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties({"post"})
    private List<PostImage> images = new ArrayList<>();


    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @Enumerated(EnumType.STRING)
    private PostType postType;

    private Boolean isPaid;
    private Integer price;

    @Column(name = "score")
    private Integer score; // total vote score

    @Transient
    private Integer userVote; // current user's vote

    private Integer commentCount = 0;
    private Integer viewCount = 0;

//    @Enumerated(EnumType.STRING)
//    private PostStatus status;
    
    @Enumerated(EnumType.STRING) // This is mandatory for text-based enums
    @Column(name = "status", length = 20)
    private PostStatus status;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    @Column(nullable = false)
    private boolean hidden = false;

    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties({"post"})
    private List<Vote> votes = new ArrayList<>();

    @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnoreProperties({"post"})
    private List<Comment> comments = new ArrayList<>();

    public Post() {}

    public Post(User user, Community community, String title, String content, PostType postType,
                Boolean isPaid, Integer price,Integer score, Integer commentCount, Integer viewCount,
                PostStatus status, LocalDateTime createdAt, LocalDateTime updatedAt) {
        this.user = user;
        this.community = community;
        this.title = title;
        this.content = content;
        this.postType = postType;
        this.isPaid = isPaid;
        this.price = price;
        this.score = score;
        this.commentCount = commentCount;
        this.viewCount = viewCount;
        this.status = status;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
    }

    // Auto-update score and comment count before saving
    @PrePersist
    @PreUpdate
    public void updateDerivedFields() {
        if (votes != null) {
            this.score = votes.stream().mapToInt(Vote::getValue).sum();
        }
        if (comments != null) {
            this.commentCount = comments.size();
        }
    }

    // Increment view count
    public void incrementViewCount() {
        this.viewCount = this.viewCount == null ? 1 : this.viewCount + 1;
    }

    // Calculate current user's vote
    @Transient
    public Integer getUserVote(Long userId) {
        if (votes == null || userId == null) return 0;
        return votes.stream()
                .filter(v -> v.getUser().getId().equals(userId))
                .map(Vote::getValue)
                .findFirst()
                .orElse(0);
    }

    // Add a new vote
    public void addVote(Vote vote) {
        votes.add(vote);
        this.score += vote.getValue();
    }

    // Remove a vote (undo)
    public void removeVote(Vote vote) {
        votes.remove(vote);
        this.score -= vote.getValue();
    }

    // Update or change vote
    public void changeVote(Vote vote, Integer newValue) {
        this.score = this.score - vote.getValue() + newValue;
        vote.setValue(newValue);
    }

    // Increment comment count manually
    public void incrementCommentCount() {
        this.commentCount = this.commentCount == null ? 1 : this.commentCount + 1;
    }

    // --- Getters and Setters ---
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Community getCommunity() { return community; }
    public void setCommunity(Community community) { this.community = community; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public PostType getPostType() { return postType; }
    public void setPostType(PostType postType) { this.postType = postType; }

    public Boolean isPaid() { return isPaid; }
    public void setPaid(Boolean paid) { isPaid = paid; }

    public Integer getPrice() { return price; }
    public void setPrice(Integer price) { this.price = price; }

    public Integer getScore() { return score; }
    public void setScore(Integer score) { this.score = score; }

    public Integer getUserVote() { return userVote; }
    public void setUserVote(Integer userVote) { this.userVote = userVote; }

    public Integer getCommentCount() { return commentCount; }
    public void setCommentCount(Integer commentCount) { this.commentCount = commentCount; }

    public Integer getViewCount() { return viewCount; }
    public void setViewCount(Integer viewCount) { this.viewCount = viewCount; }

    public PostStatus getStatus() { return status; }
    public void setStatus(PostStatus status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }

    public List<Vote> getVotes() { return votes; }
    public void setVotes(List<Vote> votes) { this.votes = votes; }

    public List<Comment> getComments() { return comments; }
    public void setComments(List<Comment> comments) { this.comments = comments; }

	public List<PostImage> getImages() {
		return images;
	}

	public void setImages(List<PostImage> images) {
		this.images = images;
	}

	public boolean isHidden() {
		return hidden;
	}

	public void setHidden(boolean hidden) {
		this.hidden = hidden;
	}
    
	
    
    
    
}