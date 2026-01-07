package com.example.disco.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.disco.entity.Community;

@Repository
public interface CommunityRepository extends JpaRepository<Community, Long> {
Optional<Community> findBySlug(String slug);

}