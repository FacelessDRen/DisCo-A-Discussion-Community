package com.example.disco.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.OneToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User {
	
		@Id @GeneratedValue(strategy = GenerationType.IDENTITY)
		private Long id;


		@Column(nullable = false, unique = true)
		private String username;


		@Column(nullable = false, unique = true)
		private String email;


		@Column(nullable = false)
		@JsonIgnore
		private String passwordHash;


		@Enumerated(EnumType.STRING)
		private Role role;


		private String displayName;
		private String avatarUrl;
		private String bio;
		private Integer reputation = 0;


		private LocalDateTime createdAt;


		@OneToMany(mappedBy = "user")
		@JsonIgnore
		private List<Post> posts;


		@OneToMany(mappedBy = "user")
		@JsonIgnore
		private List<Vote> votes;


		@OneToMany(mappedBy = "user")
		@JsonIgnore
		private List<Comment> comments;


		public User(Long id, String username, String email, String passwordHash, Role role, String displayName,
				String avatarUrl, String bio, Integer reputation, LocalDateTime createdAt, List<Post> posts,
				List<Vote> votes, List<Comment> comments) {
			super();
			this.id = id;
			this.username = username;
			this.email = email;
			this.passwordHash = passwordHash;
			this.role = role;
			this.displayName = displayName;
			this.avatarUrl = avatarUrl;
			this.bio = bio;
			this.reputation = reputation;
			this.createdAt = createdAt;
			this.posts = posts;
			this.votes = votes;
			this.comments = comments;
		}


		public User(String username, String email, String passwordHash, Role role, String displayName, String avatarUrl,
				String bio, Integer reputation, LocalDateTime createdAt, List<Post> posts, List<Vote> votes,
				List<Comment> comments) {
			super();
			this.username = username;
			this.email = email;
			this.passwordHash = passwordHash;
			this.role = role;
			this.displayName = displayName;
			this.avatarUrl = avatarUrl;
			this.bio = bio;
			this.reputation = reputation;
			this.createdAt = createdAt;
			this.posts = posts;
			this.votes = votes;
			this.comments = comments;
		}
		
		
		
		public User(String username, String email, String passwordHash, Role role, String displayName) {
			super();
			this.username = username;
			this.email = email;
			this.passwordHash = passwordHash;
			this.role = role;
			this.displayName = displayName;
		}


		public User() {
			super();
	
		}


		public Long getId() {
			return id;
		}


		public void setId(Long id) {
			this.id = id;
		}


		public String getUsername() {
			return username;
		}


		public void setUsername(String username) {
			this.username = username;
		}


		public String getEmail() {
			return email;
		}


		public void setEmail(String email) {
			this.email = email;
		}


		public String getPasswordHash() {
			return passwordHash;
		}


		public void setPasswordHash(String passwordHash) {
			this.passwordHash = passwordHash;
		}


		public Role getRole() {
			return role;
		}


		public void setRole(Role role) {
			this.role = role;
		}


		public String getDisplayName() {
			return displayName;
		}


		public void setDisplayName(String displayName) {
			this.displayName = displayName;
		}


		public String getAvatarUrl() {
			return avatarUrl;
		}


		public void setAvatarUrl(String avatarUrl) {
			this.avatarUrl = avatarUrl;
		}


		public String getBio() {
			return bio;
		}


		public void setBio(String bio) {
			this.bio = bio;
		}


		public Integer getReputation() {
			return reputation;
		}


		public void setReputation(Integer reputation) {
			this.reputation = reputation;
		}


		public LocalDateTime getCreatedAt() {
			return createdAt;
		}


		public void setCreatedAt(LocalDateTime createdAt) {
			this.createdAt = createdAt;
		}


		public List<Post> getPosts() {
			return posts;
		}


		public void setPosts(List<Post> posts) {
			this.posts = posts;
		}


		public List<Vote> getVotes() {
			return votes;
		}


		public void setVotes(List<Vote> votes) {
			this.votes = votes;
		}


		public List<Comment> getComments() {
			return comments;
		}


		public void setComments(List<Comment> comments) {
			this.comments = comments;
		}



	
	
	
}
