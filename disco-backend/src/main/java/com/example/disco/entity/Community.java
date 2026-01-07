package com.example.disco.entity;

import java.time.LocalDateTime;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "communities")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Community {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	private String name;
	private String slug;
	private String description;
	
	private boolean isPrivate;
	
	@Column(name = "image_url")
	private String imageUrl;

	private LocalDateTime createdAt;

	@ManyToOne
	@JoinColumn(name = "created_by")
	 @JsonIgnoreProperties({"community"})
	private User createdBy;

	@OneToMany(mappedBy = "community")
	 @JsonIgnoreProperties({"community"})
	private List<Post> posts;

	@OneToMany(mappedBy = "community")
	 @JsonIgnoreProperties({"community"})
	private List<CommunityMember> members;

	public Community(Long id, String name, String slug, String description, boolean isPrivate, LocalDateTime createdAt,
			User createdBy, List<Post> posts, List<CommunityMember> members) {
		super();
		this.id = id;
		this.name = name;
		this.slug = slug;
		this.description = description;
		this.isPrivate = isPrivate;
		this.createdAt = createdAt;
		this.createdBy = createdBy;
		this.posts = posts;
		this.members = members;
	}

	public Community(String name, String slug, String description, boolean isPrivate,User createdBy, LocalDateTime createdAt,
			List<Post> posts, List<CommunityMember> members) {
		super();
		this.name = name;
		this.slug = slug;
		this.description = description;
		this.isPrivate = isPrivate;
		this.createdAt = createdAt;
		this.createdBy = createdBy;
		this.posts = posts;
		this.members = members;
	}
	
	public Community(String name, String slug, String description, boolean isPrivate,User createdBy, LocalDateTime createdAt) {
		super();
		this.name = name;
		this.slug = slug;
		this.description = description;
		this.isPrivate = isPrivate;
		this.createdAt = createdAt;
		this.createdBy = createdBy;
	}

	public Community() {
		super();
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public String getSlug() {
		return slug;
	}

	public void setSlug(String slug) {
		this.slug = slug;
	}

	public String getDescription() {
		return description;
	}

	public void setDescription(String description) {
		this.description = description;
	}

	public boolean isPrivate() {
		return isPrivate;
	}

	public void setPrivate(boolean isPrivate) {
		this.isPrivate = isPrivate;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public User getCreatedBy() {
		return createdBy;
	}

	public void setCreatedBy(User createdBy) {
		this.createdBy = createdBy;
	}

	public List<Post> getPosts() {
		return posts;
	}

	public void setPosts(List<Post> posts) {
		this.posts = posts;
	}

	public List<CommunityMember> getMembers() {
		return members;
	}

	public void setMembers(List<CommunityMember> members) {
		this.members = members;
	}

	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}
	
	

}