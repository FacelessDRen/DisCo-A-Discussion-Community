package com.example.disco.entity;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "community_members")
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class CommunityMember {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne
	@JoinColumn(name = "community_id")
	@JsonIgnoreProperties({"community_members"}) 
	private Community community;

	@ManyToOne
	@JoinColumn(name = "user_id")
	@JsonIgnoreProperties({"community_members"}) 
	private User user;

	@Enumerated(EnumType.STRING)
	private CommunityRole role; // moderator, admin, member
	private LocalDateTime joinedAt;

	public CommunityMember(Long id, Community community, User user, CommunityRole role, LocalDateTime joinedAt) {
		super();
		this.id = id;
		this.community = community;
		this.user = user;
		this.role = role;
		this.joinedAt = joinedAt;
	}

	public CommunityMember(Community community, User user, CommunityRole role, LocalDateTime joinedAt) {
		super();
		this.community = community;
		this.user = user;
		this.role = role;
		this.joinedAt = joinedAt;
	}

	public CommunityMember() {
		super();
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Community getCommunity() {
		return community;
	}

	public void setCommunity(Community community) {
		this.community = community;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public CommunityRole getRole() {
		return role;
	}

	public void setRole(CommunityRole role) {
		this.role = role;
	}

	public LocalDateTime getJoinedAt() {
		return joinedAt;
	}

	public void setJoinedAt(LocalDateTime joinedAt) {
		this.joinedAt = joinedAt;
	}

}
