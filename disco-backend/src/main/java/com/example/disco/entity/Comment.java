package com.example.disco.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;

import jakarta.persistence.*;

@Entity
@Table(name = "comments")
public class Comment {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne
	@JoinColumn(name = "post_id")
	private Post post;

	@ManyToOne
	@JoinColumn(name = "user_id")
	private User user;

	@ManyToOne
	@JsonIgnore
	@JoinColumn(name = "parent_id")
	private Comment parent;

	@OneToMany(mappedBy = "parent")
	@JsonIgnore
	private List<Comment> children;
	
//	@OneToMany(mappedBy = "parent", cascade = CascadeType.ALL)
//	@JsonManagedReference // This allows the children to be sent to the frontend
//	@OrderBy("createdAt ASC")
//	private List<Comment> children;

	@Column(columnDefinition = "TEXT")
	private String content;

	private Integer score = 0;
	private LocalDateTime createdAt;

	public Comment(Long id, Post post, User user, Comment parent, List<Comment> children, String content, Integer score,
			LocalDateTime createdAt) {
		super();
		this.id = id;
		this.post = post;
		this.user = user;
		this.parent = parent;
		this.children = children;
		this.content = content;
		this.score = score;
		this.createdAt = createdAt;
	}

	public Comment(Post post, User user, Comment parent, List<Comment> children, String content, Integer score,
			LocalDateTime createdAt) {
		super();
		this.post = post;
		this.user = user;
		this.parent = parent;
		this.children = children;
		this.content = content;
		this.score = score;
		this.createdAt = createdAt;
	}

	public Comment() {

	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Post getPost() {
		return post;
	}

	public void setPost(Post post) {
		this.post = post;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public Comment getParent() {
		return parent;
	}

	public void setParent(Comment parent) {
		this.parent = parent;
	}

	public List<Comment> getChildren() {
		return children;
	}

	public void setChildren(List<Comment> children) {
		this.children = children;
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

}
