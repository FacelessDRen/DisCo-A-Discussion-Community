package com.example.disco.repository;

import java.util.*;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.disco.entity.Community;
import com.example.disco.entity.Post;
import com.example.disco.entity.PostType;
import com.example.disco.entity.User;


@Repository
public interface PostRepository extends JpaRepository<Post, Long> {
List<Post> findByCommunity(Community community);
List<Post> findByUser(User user);
List<Post> findByPostType(PostType postType);
List<Post> findByContentContainingIgnoreCase(String content);
Optional<Post> findById(Long id);

List<Post> findByCommunityIdOrderByCreatedAtDesc(Long communityId);
List<Post> findByUserId(Long id);

List<Post> findByHiddenFalse();
Optional<Post> findByIdAndHiddenFalse(Long id);
List<Post> findByUserIdAndHiddenFalse(Long userId);
List<Post> findByUserIdAndHiddenTrue(Long userId);

}
