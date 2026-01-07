package com.example.disco.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.disco.entity.PostImage;
import com.example.disco.repository.PostImageRepository;

@Service
public class PostImageService {

	@Autowired
	private PostImageRepository postImageRepository;

    public List<String> getImageUrlsByPostId(Long postId) {
        return postImageRepository.findByPostId(postId)
                .stream()
                .map(PostImage::getImageUrl)
                .toList();
    }
}

