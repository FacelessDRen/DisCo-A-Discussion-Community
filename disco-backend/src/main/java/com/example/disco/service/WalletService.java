package com.example.disco.service;

import com.example.disco.entity.User;
import com.example.disco.entity.Wallet;
import com.example.disco.repository.WalletRepository;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

@Service
public class WalletService {

    private final WalletRepository walletRepository;

    public WalletService(WalletRepository walletRepository) {
        this.walletRepository = walletRepository;
    }

    public Wallet createWalletForUser(User user) {
        if (walletRepository.findByUserId(user.getId()).isPresent()) {
            throw new RuntimeException("User already has a wallet.");
        }else{
        Wallet wallet = new Wallet(user,0);
        return walletRepository.save(wallet);
    }
   }

    public Wallet getWalletByUserId(Long userId) {
        return walletRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Wallet not found for user"));
    }
}