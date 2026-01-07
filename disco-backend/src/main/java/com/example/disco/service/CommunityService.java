package com.example.disco.service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.security.Principal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.example.disco.dto.CommunityRequest;
import com.example.disco.entity.Community;
import com.example.disco.entity.CommunityMember;
import com.example.disco.entity.CommunityRole;
import com.example.disco.entity.User;
import com.example.disco.repository.CommunityMemberRepository;
import com.example.disco.repository.CommunityRepository;
import com.example.disco.repository.UserRepository;

@Service
public class CommunityService {

	@Autowired
	private CommunityRepository communityRepo;
	

	@Autowired
    private UserRepository userRepo;

    @Autowired
    private CommunityMemberRepository memberRepo;
    
//	public List<Community> findAll() {
//		return communityRepo.findAll();
//	}
    
    public List<CommunityRequest> getAllCommunities() {
        List<Community> communities = communityRepo.findAll();

        return communities.stream().map(c -> {
            long count = memberRepo.countByCommunityId(c.getId());

            CommunityRequest res = new CommunityRequest();
            res.setId(c.getId());
            res.setName(c.getName());
            res.setDescription(c.getDescription());
            //res.setImage(c.getImageUrl());
            res.setIsPrivate(c.isPrivate());
            res.setMemberCount(count);

            return res;
        }).toList();
    }


	public Optional<Community> findById(Long id) {
		return communityRepo.findById(id);
	}
	
	public CommunityRequest getCommunityWithMembership(Long communityId,Long userId) {
        Community community = communityRepo.findById(communityId)
                .orElseThrow(() -> new RuntimeException("Community not found"));

        // Count members
        long memberCount = memberRepo.countByCommunityId(communityId);

        // Check if user is member
        boolean isMember = memberRepo.existsByCommunityIdAndUserId(communityId, userId);
        System.out.println("is Member" + isMember);

        return new CommunityRequest(
                community.getId(),
                community.getName(),
                community.getDescription(),
                memberCount,
                isMember
        );
    }

	public Community save(Community community) {
		return communityRepo.save(community);
	}

	public void deleteById(Long id) {
		communityRepo.deleteById(id);
	}

	public Optional<Community> findBySlug(String slug) {
		return communityRepo.findBySlug(slug);
	}
	
	 // JOIN community
    public Map<String, Object> join(Long communityId, Long userId) {
        Community community = communityRepo.findById(communityId)
                .orElseThrow(() -> new RuntimeException("Community not found"));

        User user = userRepo.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        boolean alreadyMember = memberRepo.existsByCommunityIdAndUserId(communityId, userId);
        if (!alreadyMember) {
            CommunityMember member = new CommunityMember();
            member.setCommunity(community);
            member.setUser(user);
            member.setRole(CommunityRole.MEMBER);
            member.setJoinedAt(LocalDateTime.now());
            memberRepo.save(member);
        }

        // Calculate member count from member table
        long memberCount = memberRepo.countByCommunityId(communityId);

        return Map.of(
                "communityId", communityId,
                "member", true,
                "memberCount", memberCount
        );
    }

    // LEAVE community
    public Map<String, Object> leave(Long communityId, Long userId) {
        CommunityMember member = memberRepo.findByCommunityIdAndUserId(communityId, userId)
                .orElseThrow(() -> new RuntimeException("Not a member"));

        if (member.getRole() == CommunityRole.ADMIN) {
            throw new RuntimeException("Admin cannot leave the community");
        }

        memberRepo.delete(member);

        // Calculate member count
        long memberCount = memberRepo.countByCommunityId(communityId);

        return Map.of(
                "communityId", communityId,
                "member", false,
                "memberCount", memberCount
        );
    }
 


    // CHECK if user is a member
    public boolean isMember(Long communityId, Long userId) {
        return memberRepo.existsByCommunityIdAndUserId(communityId, userId);
    }

    // LIST members
    public List<CommunityMember> getMembers(Long communityId) {
        return memberRepo.findByCommunityId(communityId);
    }

    // CHANGE ROLE
    public void changeRole(Long communityId, Long targetUserId, CommunityRole newRole, Long requesterId) {

        CommunityMember requester = memberRepo
                .findByCommunityIdAndUserId(communityId, requesterId)
                .orElseThrow(() -> new RuntimeException("Requester not in community"));

        if (requester.getRole() != CommunityRole.ADMIN)
            throw new RuntimeException("Only ADMIN can change roles");

        CommunityMember target = memberRepo
                .findByCommunityIdAndUserId(communityId, targetUserId)
                .orElseThrow(() -> new RuntimeException("Target not in community"));

        target.setRole(newRole);
        memberRepo.save(target);
    }


    
//    public String uploadCommunityImage(Long communityId, MultipartFile file)
//            throws IOException {
//
//        String filename = UUID.randomUUID() + "_" + file.getOriginalFilename();
//
//        Path uploadDir = Paths.get("uploads/communities", communityId.toString());
//        Files.createDirectories(uploadDir);
//
//        Path filePath = uploadDir.resolve(filename);
//        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
//
//        return "/api/files/communities/" + communityId + "/" + filename;
//    }
    
//    public String uploadCommunityImage(Long communityId, MultipartFile file) throws IOException {
//
//        if (file == null || file.isEmpty()) {
//            throw new IllegalArgumentException("Community image file is empty");
//        }
//
//        // Validate image type
//        String contentType = file.getContentType();
//        if (contentType == null || !contentType.startsWith("image/")) {
//            throw new IllegalArgumentException("Only image files are allowed");
//        }
//
//        // uploads/communities/{communityId}
//        Path uploadDir = Paths.get("uploads", "communities", communityId.toString());
//        Files.createDirectories(uploadDir);
//
//        // community_{uuid}.ext
//        String originalFilename = file.getOriginalFilename();
//        String extension = originalFilename != null && originalFilename.contains(".")
//                ? originalFilename.substring(originalFilename.lastIndexOf("."))
//                : ".jpg";
//
//        String filename = "community_" + UUID.randomUUID() + extension;
//        Path filePath = uploadDir.resolve(filename);
//
//        // Save file
//        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
//
//        // Public URL
//        return "/api/files/communities/" + communityId + "/" + filename;
//    }
//    
    
    public String uploadCommunityImage(Long communityId, MultipartFile file)
            throws IOException {

        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException("Image is empty");
        }

        if (!file.getContentType().startsWith("image/")) {
            throw new IllegalArgumentException("Only images allowed");
        }

        Path uploadDir = Paths.get("uploads", "communities", communityId.toString());
        Files.createDirectories(uploadDir);

        String extension = file.getOriginalFilename()
                .substring(file.getOriginalFilename().lastIndexOf("."));

        String filename = "community_" + UUID.randomUUID() + extension;

        Path filePath = uploadDir.resolve(filename);
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

        return "/api/files/communities/" + communityId + "/" + filename;
    }

    
    public Community createCommunity(CommunityRequest req, Principal principal)
            throws IOException {

        User user = userRepo.findByEmail(principal.getName())
                .orElseThrow(() -> new RuntimeException("User not found"));

        Community community = new Community();
        community.setName(req.getName());
        community.setDescription(req.getDescription());
        //community.setPrivate(req.getIsPrivate());
     // CommunityService.java
        //community.setSlug(req.getSlug());
        community.setPrivate(req.getIsPrivate() != null && req.getIsPrivate());
        community.setCreatedBy(user);

        community = communityRepo.save(community);

        if (req.getImage() != null && !req.getImage().isEmpty()) {
            String imageUrl = uploadCommunityImage(community.getId(), req.getImage());
            community.setImageUrl(imageUrl);
        }

        return communityRepo.save(community);
    }


    

}