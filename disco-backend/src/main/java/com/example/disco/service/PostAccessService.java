package com.example.disco.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.disco.entity.Post;
import com.example.disco.entity.User;
import com.example.disco.repository.CommunityMemberRepository;

@Service
public class PostAccessService {

    @Autowired
    private CommunityMemberRepository memberRepo;

//    @Autowired
//    private PaymentService paymentService;

    public boolean canView(Post post, User user) {

        switch (post.getPostType()) {

            case FREE:
                return true;

            case PAID:
                //return paymentService.hasPurchased(user.getId(), post.getId());

            case COMMUNITY:
                return memberRepo.existsByCommunityIdAndUserId(
                    post.getCommunity().getId(),
                    user.getId()
                );
        }

        return false;
    }
}

