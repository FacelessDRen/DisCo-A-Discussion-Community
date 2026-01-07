package com.example.disco.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "transactions")
public class Transaction {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "wallet_id", nullable = false)
    private Wallet wallet;

    @Enumerated(EnumType.STRING)
    private TransactionType type;

    private Integer amount;

    private LocalDateTime createdAt;

	public Transaction(Long id, Wallet wallet, TransactionType type, Integer amount, LocalDateTime createdAt) {
		super();
		this.id = id;
		this.wallet = wallet;
		this.type = type;
		this.amount = amount;
		this.createdAt = createdAt;
	}

	public Transaction(Wallet wallet, TransactionType type, Integer amount, LocalDateTime createdAt) {
		super();
		this.wallet = wallet;
		this.type = type;
		this.amount = amount;
		this.createdAt = createdAt;
	}
	
	public Transaction() {
		super();
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public Wallet getWallet() {
		return wallet;
	}

	public void setWallet(Wallet wallet) {
		this.wallet = wallet;
	}

	public TransactionType getType() {
		return type;
	}

	public void setType(TransactionType type) {
		this.type = type;
	}

	public Integer getAmount() {
		return amount;
	}

	public void setAmount(Integer amount) {
		this.amount = amount;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}
	
	
    
    
}

