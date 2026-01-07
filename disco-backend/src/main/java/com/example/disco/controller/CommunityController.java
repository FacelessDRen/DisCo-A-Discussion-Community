package com.example.disco.controller;

import java.io.IOException;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.disco.auth.CustomUserDetails;
import com.example.disco.auth.CustomUserDetailsService;
import com.example.disco.dto.CommunityRequest;
import com.example.disco.entity.Community;
import com.example.disco.entity.CommunityMember;
import com.example.disco.entity.CommunityRole;
import com.example.disco.entity.Post;
import com.example.disco.repository.CommunityMemberRepository;
import com.example.disco.service.CommunityMemberService;
import com.example.disco.service.CommunityService;
import com.example.disco.service.PostService;

@RestController
@RequestMapping("/api/communities")
public class CommunityController {

	@Autowired
	private CommunityService communityService;

	@Autowired
	private PostService postService;

	@Autowired
	private CommunityMemberService communityMemberService;

	@Autowired
	private CommunityMemberRepository memberRepo;

	@GetMapping
	public List<CommunityRequest> getAllCommunities() {
		return communityService.getAllCommunities();
	}

	@GetMapping("/{id}")
	public ResponseEntity<CommunityRequest> getCommunityById(@PathVariable("id") Long id,
			@AuthenticationPrincipal CustomUserDetails userDetails) {

		Long userId = userDetails.getId();

		CommunityRequest response = communityService.getCommunityWithMembership(id, userId);

		return ResponseEntity.ok(response);
	}

	@GetMapping("/{communityId}/posts")
	public ResponseEntity<List<Post>> getCommunityPosts(@PathVariable("communityId") Long communityId) {
		List<Post> posts = postService.getPostsByCommunityId(communityId);
		return ResponseEntity.ok(posts);
	}

//	@GetMapping("/{slug}")
//	public ResponseEntity<Community> getCommunityBySlug(@PathVariable("slug") String slug) {
//		Optional<Community> community = communityService.findBySlug(slug);
//		return community.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
//	}

//	@PostMapping
//	public Community createCommunity(@RequestBody Community community) {
//		return communityService.save(community);
//	}

//	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
//	public Community createCommunity(@ModelAttribute CommunityRequest request) throws Exception {
//
//		Community community = new Community();
//		community.setName(request.getName());
//		community.setSlug(request.getSlug());
//		community.setDescription(request.getDescription());
//		community.setPrivate(request.getIsPrivate() != null && request.getIsPrivate());
//		community.setCreatedAt(LocalDateTime.now());
//
//		Community saved = communityService.save(community);
//
//		MultipartFile image = request.getImage();
//		if (image != null && !image.isEmpty()) {
//			String imageUrl = communityService.uploadCommunityImage(saved.getId(), image);
//			saved.setImageUrl(imageUrl);
//			communityService.save(saved);
//		}
//
//		return saved;
//	}
	
//	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
//    public ResponseEntity<Community> createCommunity(
//            @ModelAttribute CommunityRequest request,
//            Principal principal
//    ) throws IOException {
//
//        // Auth check (token already validated by Spring Security)
//        if (principal == null) {
//            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
//        }
//
//        Community community = new Community();
//        community.setName(request.getName());
//        community.setDescription(request.getDescription());
//        community.setPrivate(request.getIsPrivate());
//
//        community = communityService.save(community);
//
//        if (request.getImage() != null && !request.getImage().isEmpty()) {
//            String imageUrl = communityService
//                    .uploadCommunityImage(community.getId(), request.getImage());
//            community.setImageUrl(imageUrl);
//            communityService.save(community);
//        }
//
//        return ResponseEntity.ok(community);
//    }
	
	@PostMapping(consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
	public Community createCommunity(
	        @ModelAttribute CommunityRequest request,
	        Principal principal
	) throws IOException {
	    return communityService.createCommunity(request, principal);
	}


	@PutMapping("/{id}")
	public ResponseEntity<Community> updateCommunity(@PathVariable("id") Long id, @RequestBody Community details) {
		Optional<Community> c = communityService.findById(id);
		if (!c.isPresent())
			return ResponseEntity.notFound().build();
		Community community = c.get();
		community.setName(details.getName());
		community.setDescription(details.getDescription());
		community.setPrivate(details.isPrivate());
		return ResponseEntity.ok(communityService.save(community));
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<Void> deleteCommunity(@PathVariable("id") Long id) {
		communityService.deleteById(id);
		return ResponseEntity.noContent().build();
	}

//	@PostMapping("/{id}/join")
//    public ResponseEntity<?> join(@PathVariable("id") Long id, @RequestParam("userId") Long userId) {
//        communityService.join(id, userId);
//        return ResponseEntity.ok("Joined");
//    }
	@PostMapping("/{id}/join")
	public ResponseEntity<?> join(@PathVariable("id") Long id, @AuthenticationPrincipal CustomUserDetails userDetails) {

		Long userId = userDetails.getId(); // JWT user id
		Map<String, Object> result = communityService.join(id, userId); // ✅ service က memberCount return

		return ResponseEntity.ok(result);
	}

	@PostMapping("/{id}/leave")
	public ResponseEntity<?> leave(@PathVariable("id") Long id,
			@AuthenticationPrincipal CustomUserDetails userDetails) {

		Long userId = userDetails.getId();
		Map<String, Object> result = communityService.leave(id, userId); // ✅ service က memberCount return

		return ResponseEntity.ok(result);
	}

	@PostMapping("/{id}/role")
	public ResponseEntity<?> changeRole(@PathVariable("id") Long id, @RequestParam("targetUserId") Long targetUserId,
			@RequestParam("role") CommunityRole role, @RequestParam("requestId") Long requesterId) {

		communityService.changeRole(id, targetUserId, role, requesterId);
		return ResponseEntity.ok("Role updated");
	}

	// View membership status
//    @GetMapping("/{communityId}/is-member")
//    public ResponseEntity<?> isMember(@PathVariable("communityId") Long communityId, @RequestParam("userId") Long userId) {
//        boolean member = communityService.isMember(communityId, userId);
//        return ResponseEntity.ok(member);
//    }

	// check membership
	@GetMapping("/{communityId}/is-member")
	public ResponseEntity<?> isMember(@PathVariable("communityId") Long communityId,
			@AuthenticationPrincipal CustomUserDetails userDetails) {
		if (userDetails == null) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Unauthorized");
		}

		boolean member = communityService.isMember(communityId, userDetails.getId());
		return ResponseEntity.ok(member);
	}

	// list members
	@GetMapping("/{communityId}/members")
	public ResponseEntity<?> getMembers(@PathVariable("communityId") Long communityId,
			@AuthenticationPrincipal CustomUserDetails userDetails) {
		if (userDetails == null) {
			return ResponseEntity.status(HttpStatus.FORBIDDEN).body("Unauthorized");
		}

		List<CommunityMember> members = communityMemberService.getCommunityMembers(communityId);
		return ResponseEntity.ok(members);
	}
}