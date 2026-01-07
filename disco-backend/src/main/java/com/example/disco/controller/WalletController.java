package com.example.disco.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.disco.entity.User;
import com.example.disco.entity.Wallet;
import com.example.disco.service.WalletService;

@RestController
@RequestMapping("/api/wallets")
public class WalletController {

//    @Autowired
//    private WalletService walletService;
//
//    @GetMapping("/user/{userId}")
//    public ResponseEntity<Wallet> getWalletByUser(@PathVariable Long userId) {
//        User user = new User();
//        user.setId(userId);
//        Wallet wallet = walletService.findByUser(user);
//        return wallet != null ? ResponseEntity.ok(wallet) : ResponseEntity.notFound().build();
//    }
//
//    @PostMapping
//    public Wallet createWallet(@RequestBody Wallet wallet) {
//        return walletService.save(wallet);
//    }
	
	@Autowired
	private WalletService walletService;

    

    @GetMapping("/user/{userId}")
    public Wallet getWalletByUser(@PathVariable("userId") Long userId) {
        return walletService.getWalletByUserId(userId);
    }
	
}
