package com.ncba.boosta.customer.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Entity
@Table(name = "business_types")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class BusinessType {
    @Id
    private String id;
    @Column(nullable = false, unique = true)
    private String code;
    @Column(name = "display_name", nullable = false)
    private String displayName;
}
