package com.example.disco.dto;

import java.util.List;

import org.springframework.web.multipart.MultipartFile;

import com.example.disco.entity.PostStatus;
import com.example.disco.entity.PostType;

public class PostRequest {

    private String title;
    private String content;
    private PostType type;
    private PostStatus status;
    private Long communityId;
    private Boolean isPaid;
    private Integer price;
    private List<MultipartFile> images;
    private List<String> existingImages; 

    // --- Getters & Setters ---
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }

    public PostType getType() { return type; }
    public void setType(PostType type) { this.type = type; }

    public Long getCommunityId() { return communityId; }
    public void setCommunityId(Long communityId) { this.communityId = communityId; }

    public Boolean getIsPaid() { return isPaid; }
    public void setIsPaid(Boolean isPaid) { this.isPaid = isPaid; }

    public Integer getPrice() { return price; }
    public void setPrice(Integer price) { this.price = price; }
    
    public List<MultipartFile> getImages() {
        return images;
    }

    public void setImages(List<MultipartFile> images) {
        this.images = images;
    }
	public List<String> getExistingImages() {
		return existingImages;
	}
	public void setExistingImages(List<String> existingImages) {
		this.existingImages = existingImages;
	}
	public PostStatus getStatus() {
		return status;
	}
	public void setStatus(PostStatus status) {
		this.status = status;
	}
	
    
    
}