package com.example.disco.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.disco.entity.Community;
import com.example.disco.entity.CommunityMember;
import com.example.disco.entity.User;

@Repository
public interface CommunityMemberRepository extends JpaRepository<CommunityMember, Long> {
	Optional<CommunityMember> findByCommunityIdAndUserId(Long communityId, Long userId);

    List<CommunityMember> findByCommunityId(Long communityId);

    boolean existsByCommunityIdAndUserId(Long communityId, Long userId);

    void deleteByCommunityIdAndUserId(Long communityId, Long userId);

	long countByCommunityId(Long communityId);

}