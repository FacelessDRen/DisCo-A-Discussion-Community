package com.example.disco.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.disco.entity.Comment;
import com.example.disco.entity.Post;
import com.example.disco.entity.User;
import com.example.disco.repository.CommentRepository;
import com.example.disco.repository.PostRepository;
import com.example.disco.repository.UserRepository;

@Service
public class CommentService {

	@Autowired
	private CommentRepository commentRepository;
	
	@Autowired
	private PostRepository postRepository;
	
	@Autowired
	private UserRepository userRepository;

	public List<Comment> findAll() {
		return commentRepository.findAll();
	}

	public Optional<Comment> findById(Long id) {
		return commentRepository.findById(id);
	}

	public Comment save(Comment comment) {
		return commentRepository.save(comment);
	}

	public void deleteById(Long id) {
		commentRepository.deleteById(id);
	}

	public List<Comment> findByPost(Post post) {
		return commentRepository.findByPost(post);
	}

//	public List<Comment> findByPostId(Long postId) {
//	    Post post = postRepository.findById(postId)
//	            .orElseThrow(() -> new RuntimeException("Post not found"));
//
//	    return commentRepository.findByPost(post);
//	}
	
	public List<Comment> findByPostId(Long postId) {

	    Post post = postRepository.findById(postId)
	            .orElseThrow(() -> new RuntimeException("Post not found"));

	    return commentRepository.findByPostAndParentIsNull(post);
	}


	
	public List<Comment> findByUser(User user) {
		return commentRepository.findByUser(user);
	}
	
//	public Comment addComment(Long postId, Long userId, String content, Long parentId) {
//
//	    Post post = postRepository.findById(postId)
//	            .orElseThrow(() -> new RuntimeException("Post not found"));
//
//	    User user = userRepository.findById(userId)
//	            .orElseThrow(() -> new RuntimeException("User not found"));
//
//	    Comment parent = null;
//	    if (parentId != null) {
//	        parent = commentRepository.findById(parentId)
//	                .orElseThrow(() -> new RuntimeException("Parent comment not found"));
//	    }
//
//	    Comment comment = new Comment();
//	    comment.setPost(post);
//	    comment.setUser(user);
//	    comment.setParent(parent);
//	    comment.setContent(content);
//	    comment.setCreatedAt(LocalDateTime.now());
//
//	    post.incrementCommentCount();
//	    postRepository.save(post);
//
//	    return commentRepository.save(comment);
//	}
	public Comment addComment(Long postId, String username, String content, Long parentId) {

	    Post post = postRepository.findById(postId)
	            .orElseThrow(() -> new RuntimeException("Post not found"));
	    System.out.println("Username ****************************************"+ username);
	    User user = userRepository.findByEmail(username)
	            .orElseThrow(() -> new RuntimeException("User not found"));

	    Comment parent = null;
	    if (parentId != null) {
	        parent = commentRepository.findById(parentId)
	                .orElseThrow(() -> new RuntimeException("Parent comment not found"));
	    }

	    Comment comment = new Comment();
	    comment.setPost(post);
	    comment.setUser(user);
	    comment.setParent(parent);
	    comment.setContent(content);
	    comment.setCreatedAt(LocalDateTime.now());

	    post.incrementCommentCount();
	    postRepository.save(post);

	    return commentRepository.save(comment);
	}

	
}