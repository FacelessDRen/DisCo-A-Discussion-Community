package com.example.disco.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.disco.entity.Post;
import com.example.disco.entity.User;
import com.example.disco.entity.Vote;

import jakarta.transaction.Transactional;

@Repository
public interface VoteRepository extends JpaRepository<Vote, Long> {

	Optional<Vote> findByPostAndUser(Post post, User user);
	

}

