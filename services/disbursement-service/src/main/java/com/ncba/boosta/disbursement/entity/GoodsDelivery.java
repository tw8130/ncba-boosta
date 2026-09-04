//package com.ncba.boosta.disbursement.entity;
//
//import jakarta.persistence.*;
//import lombok.*;
//
//import java.time.LocalDateTime;
//import java.util.UUID;
//
//@Entity
//@Table(name = "goods_deliveries")
//@Getter
//@Setter
//@NoArgsConstructor
//@AllArgsConstructor
//@Builder
//public class GoodsDelivery {
//    @Id
//    @GeneratedValue(strategy = GenerationType.UUID)
//    private UUID id;
//
//    @Column(nullable = false)
//    private UUID loanId;
//
//    @Column(nullable = false)
//    private UUID customerId;
//
//    @Column(nullable = false)
//    private UUID anchorId;
//
//    @Column(nullable = false)
//    private String deliveryReference;
//
//    @Column(nullable = false)
//    private LocalDateTime deliveredAt;
//}
