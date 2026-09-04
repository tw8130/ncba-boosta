package com.ncba.boosta.loan.service;

import com.ncba.boosta.loan.entity.LoanPricingConfiguration;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

@Service
public class LoanCalculationService {
    static final BigDecimal H = BigDecimal.valueOf(100), D = BigDecimal.valueOf(365);

    public A calculate(BigDecimal p, LocalDate due, LoanPricingConfiguration c) {
        BigDecimal i = p.multiply(c.getInterestRate()).divide(H, 2, RoundingMode.HALF_UP), f = p.multiply(c.getFacilityFeeRate()).divide(H, 2, RoundingMode.HALF_UP), e = f.multiply(c.getExciseDutyRate()).divide(H, 2, RoundingMode.HALF_UP), u = f.add(e), n = p.subtract(u), r = p.add(i);
        long days = Math.max(0, ChronoUnit.DAYS.between(due, LocalDate.now()));
        BigDecimal o = r.multiply(c.getPenaltyInterestRate()).divide(H, 8, RoundingMode.HALF_UP).divide(D, 8, RoundingMode.HALF_UP).multiply(BigDecimal.valueOf(days)).setScale(2, RoundingMode.HALF_UP);
        return new A(i, f, e, u, n, r, o);
    }

    public record A(BigDecimal interest, BigDecimal fee, BigDecimal duty, BigDecimal upfront, BigDecimal net,
                    BigDecimal repay, BigDecimal overdue) {
    }
}
