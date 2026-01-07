package com.example.disco.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.disco.entity.Comment;
import com.example.disco.entity.Post;
import com.example.disco.entity.User;

@Repository
public interface CommentRepository extends JpaRepository<Comment, Long> {
List<Comment> findByPost(Post post);
List<Comment> findByUser(User user);
List<Comment> findByParent(Comment parent);

List<Comment> findByPostAndParentIsNull(Post post);
}
