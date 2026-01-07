package com.example.disco.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.disco.entity.Community;
import com.example.disco.entity.CommunityMember;
import com.example.disco.entity.User;
import com.example.disco.repository.CommunityMemberRepository;
import com.example.disco.repository.CommunityRepository;
import com.example.disco.repository.UserRepository;

@Service
public class CommunityMemberService {

    private final CommunityMemberRepository communityMemberRepository;
    private final CommunityRepository communityRepository;
    private final UserRepository userRepository;

    public CommunityMemberService(
            CommunityMemberRepository communityMemberRepository,
            CommunityRepository communityRepository,
            UserRepository userRepository
    ) {
        this.communityMemberRepository = communityMemberRepository;
        this.communityRepository = communityRepository;
        this.userRepository = userRepository;
    }

   
    // LIST MEMBERS
    public List<CommunityMember> getCommunityMembers(Long communityId) {
        return communityMemberRepository.findByCommunityId(communityId);
    }
}