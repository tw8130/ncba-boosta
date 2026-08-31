// -----------------------------------------------------------------------------
// NCBA BOOSTA — domain types
// These mirror what the mock API layer (src/services/api.ts) returns.
// When real NCBA backend services are ready, only src/services needs to change
// — nothing in components/pages should need to change shape.
// -----------------------------------------------------------------------------

export type LimitStatus = 'ACTIVE' | 'SUSPENDED_CRB' | 'UNDER_REVIEW' | 'NOT_ELIGIBLE'

export interface Customer {
  id: string
  fullName: string
  phone: string
  email?: string
  ncbaAccountNumber: string
  businessName: string
  businessType: 'SOLE_PROPRIETOR' | 'PARTNERSHIP' | 'LIMITED_COMPANY'
  kycStatus: 'PENDING' | 'VERIFIED'
  memberSince: string
}

export interface Anchor {
  id: string
  name: string
  logoInitial: string
  type: 'ANCHOR' | 'SUB_ANCHOR'
  approvedLimit: number
  usedLimit: number
  availableLimit: number
  limitStatus: LimitStatus
  activeLoanId?: string
  scorecardVersion: string
}

export type LoanApplicationStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'UNDER_ASSESSMENT'
  | 'APPROVED'
  | 'DISBURSED'
  | 'DECLINED'

export type DeclineReasonCode =
  | 'CREDIT_CHECK_ISSUE'
  | 'LIMIT_EXCEEDED'
  | 'EXISTING_ACTIVE_LOAN'
  | 'ANCHOR_UNAVAILABLE'

export interface LoanApplication {
  id: string
  reference: string
  anchorId: string
  requestedAmount: number
  tenorDays: number
  purpose: string
  processingFee: number
  interest: number
  insurance: number
  exciseDuty: number
  disbursedAmount: number
  status: LoanApplicationStatus
  declineReason?: DeclineReasonCode
  submittedAt: string
  decisionAt?: string
  dueDate?: string
}

export type LoanStatus = 'ACTIVE' | 'OVERDUE' | 'PAID'

export interface Loan {
  id: string
  applicationId: string
  anchorId: string
  principal: number
  outstandingBalance: number
  disbursedAt: string
  dueDate: string
  status: LoanStatus
}

export type TransactionType = 'DISBURSEMENT' | 'REPAYMENT' | 'PARTIAL_REPAYMENT' | 'FEE' | 'PENALTY'
export type TransactionStatus = 'COMPLETED' | 'PENDING' | 'FAILED'

export interface Transaction {
  id: string
  reference: string
  date: string
  amount: number
  type: TransactionType
  anchorId: string
  status: TransactionStatus
}

export type StkStage =
  | 'IDLE'
  | 'SENDING'
  | 'SENT'
  | 'WAITING_CONFIRMATION'
  | 'WRONG_PIN'
  | 'CANCELLED'
  | 'TIMEOUT'
  | 'INSUFFICIENT_FUNDS'
  | 'SYSTEM_FAILURE'
  | 'SUCCESS'

export type LimitReviewStatus =
  | 'DRAFT'
  | 'CONSENT_PENDING'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'ASSESSMENT_IN_PROGRESS'
  | 'APPROVED'
  | 'DECLINED'
  | 'MORE_INFO_REQUIRED'

export interface LimitReview {
  id: string
  reference: string
  anchorId: string
  status: LimitReviewStatus
  requestedAt: string
  updatedAt: string
  notes?: string
}

export type NotificationType =
  | 'LOAN_APPROVED'
  | 'LOAN_DISBURSED'
  | 'REPAYMENT_SUCCESS'
  | 'PARTIAL_REPAYMENT'
  | 'DUE_SOON'
  | 'PAYMENT_FAILED'
  | 'LIMIT_REVIEW_SUBMITTED'
  | 'LIMIT_REVIEW_APPROVED'
  | 'LIMIT_CHANGED'
  | 'APPLICATION_DECLINED'
  | 'SYSTEM_MAINTENANCE'

export interface AppNotification {
  id: string
  type: NotificationType
  title: string
  body: string
  date: string
  read: boolean
}

// Shape returned by the (future) NCBA scorecard/credit decision service.
// The frontend only ever consumes this — it never calculates a limit itself.
export interface ScorecardDecision {
  status: 'ELIGIBLE' | 'NOT_ELIGIBLE' | 'UNDER_REVIEW'
  approvedLimit: number
  availableLimit: number
  limitStatus: LimitStatus
  scorecardVersion: string
}

export interface SupportCategory {
  id: string
  title: string
  explanation: string
  solution: string
  hasReference: boolean
}
