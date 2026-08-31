import { Navigate, Route, Routes } from 'react-router-dom'

import Splash from './pages/onboarding/Splash'
import SignIn from './pages/onboarding/SignIn'
import SignUp from './pages/onboarding/SignUp'
import SelectAnchor from './pages/onboarding/SelectAnchor'
import ValidateCustomer from './pages/onboarding/ValidateCustomer'
import CreatePin from './pages/onboarding/CreatePin'
import Profile from './pages/onboarding/Profile'
import Kyc from './pages/onboarding/Kyc'
import Business from './pages/onboarding/Business'
import BusinessDocuments from './pages/onboarding/BusinessDocuments'

import Dashboard from './pages/Dashboard'
import Anchors from './pages/Anchors'
import Transactions from './pages/Transactions'
import Notifications from './pages/Notifications'
import Support from './pages/Support'

import LoanApply from './pages/loan/LoanApply'
import LoanReview from './pages/loan/LoanReview'
import LoanStatus from './pages/loan/LoanStatus'
import LoanDetails from './pages/loan/LoanDetails'

import Repay from './pages/repay/Repay'
import RepayStatus from './pages/repay/RepayStatus'

import LimitReview from './pages/limitReview/LimitReview'
import LimitReviewStatus from './pages/limitReview/LimitReviewStatus'

import ProfileSettings from './pages/settings/ProfileSettings'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Splash />} />
      <Route path="/sign-in" element={<SignIn />} />
      <Route path="/sign-up" element={<SignUp />} />
      <Route path="/select-anchor" element={<SelectAnchor />} />
      <Route path="/validate-customer" element={<ValidateCustomer />} />
      <Route path="/create-pin" element={<CreatePin />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/kyc" element={<Kyc />} />
      <Route path="/business" element={<Business />} />
      <Route path="/business-documents" element={<BusinessDocuments />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/anchors" element={<Anchors />} />

      <Route path="/loan/apply" element={<LoanApply />} />
      <Route path="/loan/review" element={<LoanReview />} />
      <Route path="/loan/status" element={<LoanStatus />} />
      <Route path="/loan/status/:id" element={<LoanStatus />} />
      <Route path="/loan/details/:id" element={<LoanDetails />} />
      <Route path="/loan/details" element={<Navigate to="/loan/status" replace />} />

      <Route path="/repay" element={<Repay />} />
      <Route path="/repay/status" element={<RepayStatus />} />

      <Route path="/transactions" element={<Transactions />} />

      <Route path="/limit-review" element={<LimitReview />} />
      <Route path="/limit-review/status" element={<LimitReviewStatus />} />
      <Route path="/limit-review/status/:id" element={<LimitReviewStatus />} />

      <Route path="/notifications" element={<Notifications />} />
      <Route path="/support" element={<Support />} />
      <Route path="/profile/settings" element={<ProfileSettings />} />

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
