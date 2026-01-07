package com.example.disco.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.disco.entity.PostImage;

public interface PostImageRepository extends JpaRepository<PostImage, Long> {

    List<PostImage> findByPostId(Long postId);
}

