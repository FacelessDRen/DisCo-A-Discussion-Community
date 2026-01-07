package com.example.disco.entity;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import com.example.disco.auth.CustomUserDetails;
import com.example.disco.repository.UserRepository;
import com.example.disco.service.UserService;

public class CommentRequest {

//	private Long postId;
//    private Long userId;
//    private Long parentId; // nullable for top-level comments
//    private String content;
//	public CommentRequest(Long postId, Long userId, Long parentId, String content) {
//		super();
//		this.postId = postId;
//		this.userId = userId;
//		this.parentId = parentId;
//		this.content = content;
//	}
//	public Long getPostId() {
//		return postId;
//	}
//	public void setPostId(Long postId) {
//		this.postId = postId;
//	}
//	public Long getUserId() {
//		return userId;
//	}
//	public void setUserId(Long userId) {
//		this.userId = userId;
//	}
//	public Long getParentId() {
//		return parentId;
//	}
//	public void setParentId(Long parentId) {
//		this.parentId = parentId;
//	}
//	public String getContent() {
//		return content;
//	}
//	public void setContent(String content) {
//		this.content = content;
//	}
//	public CommentRequest() {
//		super();
//	}
	
	private Long id;
    private String content;
    private Integer score;
    private LocalDateTime createdAt;
    private Long parentId;
    private CustomUserDetails user;
    private List<CommentRequest> replies = new ArrayList<>();

    public CommentRequest(Comment comment) {
        this.id = comment.getId();
        this.content = comment.getContent();
        this.score = comment.getScore();
        this.createdAt = comment.getCreatedAt();
        this.parentId = comment.getParent() != null
                ? comment.getParent().getId()
                : null;
        
        this.user = new CustomUserDetails(comment.getUser());

        for (Comment child : comment.getChildren()) {
            this.replies.add(new CommentRequest(child));
        }
    }

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getContent() {
		return content;
	}

	public void setContent(String content) {
		this.content = content;
	}

	public Integer getScore() {
		return score;
	}

	public void setScore(Integer score) {
		this.score = score;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public Long getParentId() {
		return parentId;
	}

	public void setParentId(Long parentId) {
		this.parentId = parentId;
	}

	public CustomUserDetails getUser() {
		return user;
	}

	public void setUser(CustomUserDetails user) {
		this.user = user;
	}

	public List<CommentRequest> getReplies() {
		return replies;
	}

	public void setReplies(List<CommentRequest> replies) {
		this.replies = replies;
	}

	public CommentRequest() {
		super();
	}
    
    
    

    
}