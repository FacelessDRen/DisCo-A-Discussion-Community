package com.example.disco.config;

import com.example.disco.entity.*;
import com.example.disco.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.beans.factory.annotation.Autowired;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final VoteRepository voteRepository;

    private static final Logger logger = LoggerFactory.getLogger(DataInitializer.class);
    
    @Autowired
    private PasswordEncoder passwordEncoder;

    private final UserRepository userRepository;
   // private final WalletRepository walletRepository;
    private final CommunityRepository communityRepository;
    private final PostRepository postRepository;
    private final CommentRepository commentRepository;
    //private final BadgeRepository badgeRepository;

    @Autowired
    public DataInitializer(UserRepository userRepository,
                           //WalletRepository walletRepository,
                           CommunityRepository communityRepository,
                           PostRepository postRepository,
                           CommentRepository commentRepository 
                           , VoteRepository voteRepository) {
        this.userRepository = userRepository;
        //this.walletRepository = walletRepository;
        this.communityRepository = communityRepository;
        this.postRepository = postRepository;
        this.commentRepository = commentRepository;
        this.voteRepository = voteRepository;
        //this.badgeRepository = badgeRepository;
    }

    @Override
    public void run(String... args) throws Exception {

        if(userRepository.count() == 0) {

            // --- Users ---
        	User admin = new User("admin", "admin@example.com", 
        		    passwordEncoder.encode("1234"), Role.ADMIN, "Disco Admin");

        		User user1 = new User("john", "john@example.com",
        		    passwordEncoder.encode("1234"), Role.USER, "John");

        		User user2 = new User("jane", "jane@example.com",
        		    passwordEncoder.encode("1234"), Role.USER, "Jane");
        		
        		User user3 = new User("julia", "julia@example.com",
            		    passwordEncoder.encode("1234"), Role.USER, "Julia");


            userRepository.saveAll(List.of(admin, user1, user2,user3));
            logger.info("Default users inserted");

            // --- Wallets ---
//            Wallet wallet1 = new Wallet(user1, 10000, "USD");
//            Wallet wallet2 = new Wallet(user2, 5000, "USD");

//            walletRepository.saveAll(List.of(wallet1, wallet2));
//            logger.info("Default wallets inserted");

            // --- Communities ---
            Community community1 = new Community("Spring Boot Dev", "spring-boot-dev", "Community for Spring Boot developers", false, admin, LocalDateTime.now());
            Community community2 = new Community("React Dev", "react-dev", "Community for React developers", false, admin, LocalDateTime.now());

            communityRepository.saveAll(List.of(community1, community2));
            logger.info("Default communities inserted");
            
           
            // --- Posts ---
            Post post1 = new Post(user1, community1, "How to setup Spring Boot", "Tutorial content here", PostType.FREE, false, 1, 340, 1, 1, PostStatus.ACTIVE, LocalDateTime.now(), LocalDateTime.now());
            Post post2 = new Post(user2, community2, "React Hooks Overview", "Tutorial content here", PostType.FREE, false, 1, 560, 1,1, PostStatus.ACTIVE, LocalDateTime.now(), LocalDateTime.now());
            System.out.println("Post 1 score" + post1.getScore() + "Post 2 score" + post2.getScore());
            postRepository.saveAll(List.of(post1, post2));
            logger.info("Default posts inserted");
            
//            Vote v1 = new Vote(post1,user1, 1);
//            Vote v2 = new Vote(post1,user2,  1);
//            Vote v3 = new Vote(post1,user3,  -1);
//            
//            Vote v4 = new Vote(post2,user1, 1);
//            Vote v5 = new Vote(post2,user2,  1);
//            Vote v6 = new Vote(post2,user3,  1);
//            voteRepository.saveAll(List.of(v1, v2, v3,v4,v5,v6));
            
           

            // --- Comments ---
//            Comment comment1 = new Comment(post1, admin, null, null, "Great post!", 0, LocalDateTime.now());
//            Comment comment2 = new Comment(post2, admin, null, null, "Very helpful", 0, LocalDateTime.now());

//            commentRepository.saveAll(List.of(comment1, comment2));
//            logger.info("Default comments inserted");

            // --- Badges ---
//            Badge badge1 = new Badge("Helpful Member", "Awarded for helping community", "helpful_icon.png", "10+ upvotes on comments");
//            Badge badge2 = new Badge("Pro Contributor", "Awarded for high-quality posts", "pro_icon.png", "5+ posts with 20+ upvotes");
//
//            badgeRepository.saveAll(List.of(badge1, badge2));
//            logger.info("Default badges inserted");
        }
    }
}