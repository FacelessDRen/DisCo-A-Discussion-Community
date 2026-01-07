package com.example.disco.controller;

import java.security.Principal;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.disco.entity.Comment;
import com.example.disco.entity.CommentRequest;
import com.example.disco.entity.Post;
import com.example.disco.repository.CommentRepository;
import com.example.disco.service.CommentService;
import com.example.disco.service.PostService;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

	@Autowired
	private CommentService commentService;


	@GetMapping
	public List<Comment> getAllComments() {
		return commentService.findAll();
	}

	@GetMapping("/{id}")
	public ResponseEntity<Comment> getCommentById(@PathVariable("id") Long id) {
		Optional<Comment> comment = commentService.findById(id);
		return comment.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
	}
	
//	@GetMapping("/post/{postId}")
//	public ResponseEntity<List<Comment>> getCommentsByPostId(
//	        @PathVariable("postId") Long postId) {
//
//	    List<Comment> comments = commentService.findByPostId(postId);
//	    return ResponseEntity.ok(comments);
//	}
	
	@GetMapping("/post/{postId}")
	public ResponseEntity<List<CommentRequest>> getCommentsByPostId(
	        @PathVariable("postId") Long postId) {

	    List<Comment> comments = commentService.findByPostId(postId);

	    List<CommentRequest> response = comments.stream()
	            .map(CommentRequest::new)
	            .toList();	

	    return ResponseEntity.ok(response);
	}



//@PostMapping
//public Comment createComment(@RequestBody Comment comment) {
//return commentService.save(comment);
//}
	@PostMapping("/post/{postId}")
	public Comment createComment(
	        @PathVariable("postId") Long postId,
	        @RequestBody CommentRequest req,
	        Principal principal
	) {
	    return commentService.addComment(
	            postId,
	            principal.getName(),   // 👈 username
	            req.getContent(),
	            req.getParentId()
	    );
	}

	
	@PostMapping("/{postId}/reply/{parentId}")
    public Comment replyToComment(
            @PathVariable("postId") Long postId,
            @PathVariable("parentId") Long parentId,
            @RequestBody CommentRequest req, Principal principal) {

        return commentService.addComment(
                postId,
                principal.getName(),
                req.getContent(),
                parentId
        );
    }

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteComment(@PathVariable("id") Long id) {
		commentService.deleteById(id);
		return ResponseEntity.noContent().build();
	}
	
	
}
