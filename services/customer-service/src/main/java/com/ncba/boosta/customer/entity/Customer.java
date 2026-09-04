package com.ncba.boosta.customer.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.*;
import java.util.*;
@Entity @Table(name="customers")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor

public class Customer{
    @Id
    @GeneratedValue
    (strategy=GenerationType.UUID)

    private UUID id;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(unique=true,updatable=false)
    private String customerNumber;

    @Column(unique=true,updatable=false)
    private String ecosystemNumber;

    @Column(unique=true)
    private String ecosystemId;

    @Column(name="business_name",nullable=false)
    private String businessName;

    @Column(name="first_name",nullable=false)
    private String firstName;

    @Column(name="second_name",nullable=false)
    private String secondName;

    private String thirdName;

    @Column(nullable=false,unique=true)
    private String businessEmail;

    @Column(nullable=false)
    private String phoneNumber;

    @Column(nullable=false,unique=true)
    private String accountNumber;

    @Column(nullable=false)
    private String baseNumber;

    private String dsaCode;
    @Column(nullable=false,unique=true)

    private String businessRegistrationNumber;

    @ManyToOne(fetch=FetchType.LAZY)
    private BusinessType businessType;

    @ManyToOne(fetch=FetchType.LAZY)
    private IndustryType industryType;

    private UUID anchorId;
    @Enumerated(EnumType.STRING)

    @Column(nullable=false)
    private CustomerStatus customerStatus=CustomerStatus.PENDING_VERIFICATION;

    @Column(nullable=false)
    private String createdBy="SYSTEM";

    @Column(nullable=false)
    private LocalDateTime createdAt=LocalDateTime.now();

    private LocalDateTime updatedAt;
    @PrePersist void create()
    {
        if
        (customerNumber==null)
        customerNumber="CUS-"+UUID.randomUUID().toString()
        .substring(0,8).toUpperCase();

        if(ecosystemNumber==null)
            ecosystemNumber="ECO-NO-"+UUID.randomUUID().toString()
        .substring(0,8).toUpperCase();

        if(ecosystemId==null)
            ecosystemId="ECO-"+UUID.randomUUID().toString()
        .substring(0,8).toUpperCase();
     }

             @PreUpdate void update()
             {updatedAt=LocalDateTime.now();


    }
}
