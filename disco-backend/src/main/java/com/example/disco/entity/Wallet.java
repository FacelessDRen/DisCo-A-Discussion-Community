package com.example.disco.entity;

import java.util.*;

import jakarta.persistence.*;

@Entity
@Table(name = "wallets")
public class Wallet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // 1:1 user (one wallet per user)
    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // store amount in cents for accuracy
    private Integer balance;

    @OneToMany(mappedBy = "wallet", cascade = CascadeType.ALL)
    private List<Transaction> transactions;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public User getUser() {
		return user;
	}

	public void setUser(User user) {
		this.user = user;
	}

	public Integer getBalance() {
		return balance;
	}

	public void setBalance(Integer balance) {
		this.balance = balance;
	}

	public List<Transaction> getTransactions() {
		return transactions;
	}

	public void setTransactions(List<Transaction> transactions) {
		this.transactions = transactions;
	}

	public Wallet(Long id, User user, Integer balance) {
		super();
		this.id = id;
		this.user = user;
		this.balance = balance;
	}

	public Wallet(User user, Integer balance) {
		super();
		this.user = user;
		this.balance = balance;
	}
	
	public Wallet() {
		super();
	}
    
    
}
