import type {
  Anchor,
  AppNotification,
  Customer,
  Loan,
  LoanApplication,
  Transaction,
  LimitReview,
  SupportCategory,
} from '../types'

// All data below is PROTOTYPE / MOCK DATA ONLY — realistic Kenyan sample data
// used purely to demonstrate the experience. No real customer or vendor data.

export const mockCustomer: Customer = {
  id: 'cust-001',
  fullName: 'Bonface Macharia',
  phone: '0712 345 678',
  email: 'bonface.macharia@example.com',
  ncbaAccountNumber: '1023 4455 667',
  businessName: 'Macharia General Traders',
  businessType: 'SOLE_PROPRIETOR',
  kycStatus: 'VERIFIED',
  memberSince: '2023-11-02',
}

export const mockAnchors: Anchor[] = [
  {
    id: 'anchor-eabl',
    name: 'EABL',
    logoInitial: 'E',
    type: 'ANCHOR',
    approvedLimit: 3_000_000,
    usedLimit: 1_000_000,
    availableLimit: 2_000_000,
    limitStatus: 'ACTIVE',
    activeLoanId: 'loan-001',
    scorecardVersion: 'ncba-scorecard-v1',
  },
  {
    id: 'anchor-coke',
    name: 'Coca-Cola',
    logoInitial: 'C',
    type: 'ANCHOR',
    approvedLimit: 2_000_000,
    usedLimit: 0,
    availableLimit: 2_000_000,
    limitStatus: 'ACTIVE',
    scorecardVersion: 'ncba-scorecard-v1',
  },
  {
    id: 'anchor-ncba',
    name: 'NCBA Anchor',
    logoInitial: 'N',
    type: 'SUB_ANCHOR',
    approvedLimit: 5_000_000,
    usedLimit: 0,
    availableLimit: 0,
    limitStatus: 'SUSPENDED_CRB',
    scorecardVersion: 'ncba-scorecard-v1',
  },
]

export const mockLoans: Loan[] = [
  {
    id: 'loan-001',
    applicationId: 'app-001',
    anchorId: 'anchor-eabl',
    principal: 1_000_000,
    outstandingBalance: 1_000_000,
    disbursedAt: '2026-08-05',
    dueDate: '2026-09-04',
    status: 'ACTIVE',
  },
]

export const mockApplications: LoanApplication[] = [
  {
    id: 'app-001',
    reference: 'BOO-000123',
    anchorId: 'anchor-eabl',
    requestedAmount: 1_000_000,
    tenorDays: 30,
    purpose: 'Stock purchase',
    processingFee: 35_000,
    interest: 3_800,
    insurance: 110,
    exciseDuty: 700,
    disbursedAmount: 964_390,
    status: 'DISBURSED',
    submittedAt: '2026-08-05T08:12:00Z',
    decisionAt: '2026-08-05T08:14:00Z',
    dueDate: '2026-09-04',
  },
  {
    id: 'app-002',
    reference: 'BOO-000124',
    anchorId: 'anchor-ncba',
    requestedAmount: 1_000_000,
    tenorDays: 30,
    purpose: 'Stock purchase',
    processingFee: 0,
    interest: 0,
    insurance: 0,
    exciseDuty: 0,
    disbursedAmount: 0,
    status: 'DECLINED',
    declineReason: 'CREDIT_CHECK_ISSUE',
    submittedAt: '2026-08-12T10:02:00Z',
    decisionAt: '2026-08-12T10:05:00Z',
  },
  {
    id: 'app-003',
    reference: 'BOO-000125',
    anchorId: 'anchor-coke',
    requestedAmount: 500_000,
    tenorDays: 14,
    purpose: 'Stock purchase',
    processingFee: 12_500,
    interest: 950,
    insurance: 55,
    exciseDuty: 250,
    disbursedAmount: 0,
    status: 'UNDER_ASSESSMENT',
    submittedAt: '2026-08-24T09:30:00Z',
  },
]

export const mockTransactions: Transaction[] = [
  { id: 'txn-1', reference: 'TXN-88213', date: '2026-08-05', amount: 964_390, type: 'DISBURSEMENT', anchorId: 'anchor-eabl', status: 'COMPLETED' },
  { id: 'txn-2', reference: 'TXN-88214', date: '2026-08-05', amount: 35_700, type: 'FEE', anchorId: 'anchor-eabl', status: 'COMPLETED' },
  { id: 'txn-3', reference: 'TXN-88350', date: '2026-08-19', amount: 400_000, type: 'PARTIAL_REPAYMENT', anchorId: 'anchor-eabl', status: 'COMPLETED' },
  { id: 'txn-4', reference: 'TXN-88355', date: '2026-08-20', amount: 250_000, type: 'REPAYMENT', anchorId: 'anchor-eabl', status: 'FAILED' },
]

export const mockLimitReviews: LimitReview[] = []

export const mockNotifications: AppNotification[] = [
  { id: 'n1', type: 'LOAN_DISBURSED', title: 'Loan disbursed', body: 'KES 964,390 was sent to EABL for your order. Enjoy your stock!', date: '2026-08-05T08:15:00Z', read: true },
  { id: 'n2', type: 'PARTIAL_REPAYMENT', title: 'Partial payment received', body: 'We received KES 400,000 towards your EABL loan. New balance: KES 600,000.', date: '2026-08-19T14:02:00Z', read: true },
  { id: 'n3', type: 'PAYMENT_FAILED', title: 'Payment did not go through', body: 'Your repayment of KES 250,000 could not be completed. Please try again.', date: '2026-08-20T09:11:00Z', read: false },
  { id: 'n4', type: 'APPLICATION_DECLINED', title: 'Application not approved', body: 'Your NCBA Anchor application (BOO-000124) could not be completed because of a credit-check issue.', date: '2026-08-12T10:05:00Z', read: false },
  { id: 'n5', type: 'DUE_SOON', title: 'Payment due in 5 days', body: 'Your EABL loan balance of KES 600,000 is due on 4 Sep 2026.', date: '2026-08-30T07:00:00Z', read: false },
]

export const supportCategories: SupportCategory[] = [
  { id: 'login', title: 'Login problem', explanation: "You're unable to sign in to your NCBA BOOSTA account.", solution: 'Check your phone number and try again. If you keep seeing an error, request a new verification code.', hasReference: false },
  { id: 'pin', title: 'Forgot PIN', explanation: 'You cannot remember your NCBA BOOSTA app PIN.', solution: "Use 'Forgot PIN' on the sign-in screen to reset it using an OTP sent to your registered number.", hasReference: false },
  { id: 'limit', title: "Can't access my limit", explanation: 'Your limit is not showing, or shows as unavailable.', solution: 'Your limit may be temporarily on hold pending a routine check. This usually clears within 24 hours.', hasReference: true },
  { id: 'application', title: 'Loan application problem', explanation: 'Your application failed or is taking longer than expected.', solution: 'Most applications are decided within minutes. If yours is still pending after 24 hours, contact us with your reference number.', hasReference: true },
  { id: 'repayment', title: 'Repayment problem', explanation: 'A repayment did not go through or is showing the wrong balance.', solution: 'Confirm the payment left your M-Pesa or NCBA account. If it did but your balance has not updated, contact us with the reference number.', hasReference: true },
  { id: 'mpesa', title: 'M-Pesa payment problem', explanation: 'Your M-Pesa STK push failed, timed out, or you entered the wrong PIN.', solution: 'Try the payment again from the Repay screen. You get up to 2 retries before needing to start over.', hasReference: false },
  { id: 'limit-review', title: 'Limit review', explanation: 'You want to ask NCBA to reassess your approved limit.', solution: "Go to Dashboard → Improve / Review My Limit to start a review. We'll let you know if we need anything further.", hasReference: true },
  { id: 'other', title: 'Other', explanation: 'Something else you need help with.', solution: 'Describe your issue and our team will get back to you.', hasReference: true },
]
