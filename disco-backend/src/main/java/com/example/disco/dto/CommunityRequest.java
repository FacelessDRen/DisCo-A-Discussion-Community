package com.example.disco.dto;

import org.springframework.web.multipart.MultipartFile;

public class CommunityRequest {

	private Long id;
    private String name;
    private String slug;
    private String description;
    private Boolean isPrivate;     // 👈 Boolean, not boolean
    private MultipartFile image;  // community avatar / banner
    private long memberCount;
    private boolean isMember;    
    
    
	public String getSlug() {
		return slug;
	}
	public void setSlug(String slug) {
		this.slug = slug;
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
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public Boolean getIsPrivate() {
	    return isPrivate;
	}
	public void setIsPrivate(Boolean isPrivate) {
	    this.isPrivate = isPrivate;
	}
	public Boolean isIsPrivate() {
	    return isPrivate;
	}
	public MultipartFile getImage() {
		return image;
	}
	public void setImage(MultipartFile image) {
		this.image = image;
	}
	public long getMemberCount() {
		return memberCount;
	}
	public void setMemberCount(long memberCount) {
		this.memberCount = memberCount;
	}
	public boolean isMember() {
		return isMember;
	}
	public void setMember(boolean isMember) {
		this.isMember = isMember;
	}

	public CommunityRequest(Long id, String name, String description, long memberCount, boolean isMember) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.memberCount = memberCount;
        this.isMember = isMember;
	}    
	
	 public CommunityRequest() {}
    
    
}