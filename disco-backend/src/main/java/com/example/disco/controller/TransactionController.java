package com.example.disco.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.disco.entity.Transaction;
import com.example.disco.entity.TransactionType;
import com.example.disco.entity.Wallet;
import com.example.disco.service.TransactionService;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/user/{userId}")
    public Transaction createTransaction(
            @PathVariable("userId") Long userId,
            @RequestParam("type") TransactionType type,
            @RequestParam("amount") Integer amount
            //@RequestParam(required = false) String description
    ) {
        return transactionService.createTransaction(userId, type, amount);
    }

    @GetMapping("/wallet/{walletId}")
    public List<Transaction> getTransactions(@PathVariable("walletId") Long walletId) {
        return transactionService.getTransactionsForWallet(walletId);
    }
}
