package com.example.disco.service;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.disco.entity.Transaction;
import com.example.disco.entity.TransactionType;
import com.example.disco.entity.Wallet;
import com.example.disco.repository.TransactionRepository;
import com.example.disco.repository.WalletRepository;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;
    
    @Autowired
    private WalletRepository walletRepository;

    public Transaction createTransaction(Long userId, TransactionType type, Integer amount) {

        Wallet wallet = walletRepository.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Wallet not found"));

        // update wallet balance
        wallet.setBalance(wallet.getBalance() + amount);
        walletRepository.save(wallet);


        Transaction t = new Transaction(wallet,type,amount,LocalDateTime.now());

        return transactionRepository.save(t);
    }

    public java.util.List<Transaction> getTransactionsForWallet(Long walletId) {
        return transactionRepository.findByWalletId(walletId);
    }
}
