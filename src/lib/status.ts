import type { LoanApplicationStatus, LoanStatus, LimitStatus, LimitReviewStatus, TransactionStatus, DeclineReasonCode } from '../types'

export const applicationStatusMeta: Record<LoanApplicationStatus, { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  DRAFT: { label: 'Draft', tone: 'neutral' },
  SUBMITTED: { label: 'Submitted', tone: 'info' },
  UNDER_ASSESSMENT: { label: 'Under assessment', tone: 'warning' },
  APPROVED: { label: 'Approved', tone: 'success' },
  DISBURSED: { label: 'Disbursed', tone: 'success' },
  DECLINED: { label: 'Declined', tone: 'danger' },
}

export const loanStatusMeta: Record<LoanStatus, { label: string; tone: 'success' | 'warning' | 'danger' }> = {
  ACTIVE: { label: 'Active', tone: 'success' },
  OVERDUE: { label: 'Overdue', tone: 'danger' },
  PAID: { label: 'Paid off', tone: 'success' },
}

export const limitStatusMeta: Record<LimitStatus, { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  ACTIVE: { label: 'Active', tone: 'success' },
  SUSPENDED_CRB: { label: 'On hold', tone: 'warning' },
  UNDER_REVIEW: { label: 'Under review', tone: 'info' },
  NOT_ELIGIBLE: { label: 'Not available', tone: 'neutral' },
}

export const limitReviewStatusMeta: Record<LimitReviewStatus, { label: string; tone: 'success' | 'warning' | 'danger' | 'info' | 'neutral' }> = {
  DRAFT: { label: 'Draft', tone: 'neutral' },
  CONSENT_PENDING: { label: 'Consent pending', tone: 'warning' },
  SUBMITTED: { label: 'Submitted', tone: 'info' },
  UNDER_REVIEW: { label: 'Under review', tone: 'info' },
  ASSESSMENT_IN_PROGRESS: { label: 'Assessment in progress', tone: 'warning' },
  APPROVED: { label: 'Approved', tone: 'success' },
  DECLINED: { label: 'Declined', tone: 'danger' },
  MORE_INFO_REQUIRED: { label: 'More information needed', tone: 'warning' },
}

export const transactionStatusMeta: Record<TransactionStatus, { label: string; tone: 'success' | 'warning' | 'danger' }> = {
  COMPLETED: { label: 'Completed', tone: 'success' },
  PENDING: { label: 'Pending', tone: 'warning' },
  FAILED: { label: 'Failed', tone: 'danger' },
}

export const declineReasonCopy: Record<DeclineReasonCode, string> = {
  CREDIT_CHECK_ISSUE: 'Your application could not be completed because of a credit-check issue.',
  LIMIT_EXCEEDED: 'The amount requested was more than your available limit at the time.',
  EXISTING_ACTIVE_LOAN: 'You already have an active loan with this supplier.',
  ANCHOR_UNAVAILABLE: 'This supplier is temporarily unavailable for financing.',
}
