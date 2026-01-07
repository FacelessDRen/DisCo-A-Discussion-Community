package com.example.disco.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.server.ResponseStatusException;

import com.example.disco.dto.PostRequest;
import com.example.disco.entity.Community;
import com.example.disco.entity.Post;
import com.example.disco.entity.PostImage;
import com.example.disco.entity.PostStatus;
import com.example.disco.entity.PostType;
import com.example.disco.entity.User;
import com.example.disco.repository.CommunityRepository;
import com.example.disco.repository.PostRepository;
import com.example.disco.repository.UserRepository;

@Service
public class PostService {

    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private CommunityRepository communityRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private FileStorageService fileStorageService;

    public List<Post> findAll() {
        return postRepository.findAll();
    }
    
    public List<Post> findAllVisible() {
        return postRepository.findByHiddenFalse();
    }

    public Optional<Post> findById(Long id) {
        return postRepository.findById(id);
    }
    
    public Optional<Post> findVisibleById(Long id) {
        return postRepository.findByIdAndHiddenFalse(id);
    }

    public Post save(Post post) {
        return postRepository.save(post);
    }

    public void deleteById(Long id) {
        postRepository.deleteById(id);
    }

    public List<Post> findByCommunity(Community community) {
        return postRepository.findByCommunity(community);
    }

    public List<Post> findByUser(User user) {
        return postRepository.findByUser(user);
    }

    public List<Post> findByPostType(PostType type) {
        return postRepository.findByPostType(type);
    }
    
    public List<Post> findByContentContainingIgnoreCase(String search){
		return postRepository.findByContentContainingIgnoreCase(search);
	}

//    public Post createPost(PostRequest req, String username) {
//
//        User user = userRepository
//                .findByUsername(username)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        Community community = communityRepository
//                .findById(req.getCommunityId())
//                .orElseThrow(() -> new RuntimeException("Community not found"));
//
//        Post post = new Post();
//        post.setTitle(req.getTitle());
//        post.setContent(req.getContent());
//        post.setPostType(req.getType());
//        post.setPaid(req.getIsPaid());
//        post.setPrice(req.getPrice());
//        //post.setTierAccess(req.getTierAccess());
//
//        post.setUser(user);   
//        post.setCommunity(community);
//        post.setCreatedAt(LocalDateTime.now());
//
//        return postRepository.save(post);
//    }
    
//    public Post createPost(PostRequest req) {
//
//        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
//
//        if (auth == null || !auth.isAuthenticated()) {
//            throw new RuntimeException("Unauthenticated");
//        }
//
//        String email = auth.getName(); // JWT subject
//
//        User user = userRepository
//                .findByEmail(email)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        Community community = communityRepository
//                .findById(req.getCommunityId())
//                .orElseThrow(() -> new RuntimeException("Community not found"));
//
//        Post post = new Post();
//        post.setTitle(req.getTitle());
//        post.setContent(req.getContent());
//        post.setPostType(req.getType());
//        post.setPaid(req.getIsPaid());
//        post.setPrice(req.getPrice());
//        post.setUser(user);
//        post.setCommunity(community);
//        post.setCreatedAt(LocalDateTime.now());
//
//        return postRepository.save(post);
//    }
    
    
    public Post createPostWithImages(PostRequest req) {

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || !auth.isAuthenticated()) {
            throw new RuntimeException("Unauthenticated");
        }
        String email = auth.getName(); 

        User user = userRepository
                .findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Community community = communityRepository
                .findById(req.getCommunityId())
                .orElseThrow(() -> new RuntimeException("Community not found"));

        Post post = new Post();
        post.setTitle(req.getTitle());
        post.setContent(req.getContent());
        post.setPostType(req.getType());
        post.setPaid(req.getIsPaid());
        post.setPrice(req.getPrice());
        post.setUser(user);
        post.setCommunity(community);
        post.setCreatedAt(LocalDateTime.now());

        List<PostImage> postImages = new ArrayList<>();
        
        if (req.getImages() != null && !req.getImages().isEmpty()) {
            for (MultipartFile file : req.getImages()) {
                if (!file.isEmpty()) {
                    try {
                        String fileUrl = fileStorageService.storeFile(file); 

                        PostImage image = new PostImage(fileUrl, post);
                        postImages.add(image);
                        
                    } catch (IOException e) {
                        throw new RuntimeException("Failed to store file: " + file.getOriginalFilename(), e);
                    }
                }
            }
        }

        post.setImages(postImages); 

        return postRepository.save(post);
    }
  
    public Post updatePostWithImages(Long id, PostRequest req) throws IOException {
        Post post = postRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Post not found"));
        
        if (post.getStatus() == PostStatus.LOCKED) {
            throw new ResponseStatusException(
                org.springframework.http.HttpStatus.BAD_REQUEST, 
                "Cannot edit a locked post"
            );
        }

        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (!post.getUser().getEmail().equals(auth.getName())) {
            throw new RuntimeException("Unauthorized");
        }

        post.setTitle(req.getTitle());
        post.setContent(req.getContent());
        post.setPostType(req.getType());
        post.setPaid(req.getIsPaid());
        post.setPrice(req.getPrice());

        List<String> keepImages = req.getExistingImages(); 
        post.getImages().removeIf(img -> !keepImages.contains(img.getImageUrl()));

        if (req.getImages() != null) {
            for (MultipartFile file : req.getImages()) {
                if (!file.isEmpty()) {
                    String url = fileStorageService.storeFile(file);post.getImages().add(new PostImage(url, post));
                }
            }
        }

        return postRepository.save(post);
    }

    
    public List<Post> getPostsByCommunityId(Long communityId) {
        return postRepository.findByCommunityIdOrderByCreatedAtDesc(communityId);
    }

	public List<Post> getPostsByUserId(Long id) {
		// TODO Auto-generated method stub
		return postRepository.findByUserId(id);
	}
	
	public void hidePost(Long postId, Long userId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new RuntimeException("Post not found"));

        if (!post.getUser().getId().equals(userId)) {
            throw new RuntimeException("Unauthorized");
        }

        post.setHidden(true);
        postRepository.save(post);
    }
	
	public Post getPostById(Long id) {
        return postRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Post not found with id: " + id));
    }
}