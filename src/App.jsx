import { useState, useEffect, useCallback } from 'react'
import React from 'react';
import { CssBaseline, ThemeProvider } from '@mui/material';
import theme from './theme';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
// import YourKeys from './pages/YourKeys';
import Wallet from './pages/Wallet';
import CreateDrop from './pages/CreateDrop';
// import Unlock from './pages/Unlock';
import Earnings from './pages/Earnings';
import Auth from './components/Auth';
import HelpPage from './pages/HelpPage';
import Main from './pages/Main';
import PurchaseHistory from './pages/PurchaseHistory';
import Redeem from './pages/Redeem';
import ProtectedRoute from './components/ProtectedRoute';
import Account from './pages/Account';

import SignUp2Unlock from './pages/SignUp2Unlock';
import UnlockPreview from './pages/UnlockPreview';
import LoadingPage from './pages/Loading';


// import { fetchUserProfile } from './api/client';
import { useNavigate } from 'react-router-dom';
// import YourKeys from './pages/YourKeys';
// import Listings from './pages/Listing';

import PurchaseCrypto from './pages/PurchaseCrypto';
import PurchaseCashApp from './pages/PurchaseCashApp';
import PurchasePaypal from './pages/PurchasePaypal';
import PurchaseStripe from './pages/PurchaseStripe';

import Info from './pages/Info';

import LoadingPage from './pages/Loading';

import { StripeCheckoutForm, Return } from "./components/Stripe";
import Plans from './pages/Plans';

import Subscribe from './pages/Subscribe';
import SubscribeConfirmation from './pages/SubscribeConfirmation';
import SubscriptionPlans from './pages/SubscriptionPlans';
import SubscriptionSuccess from './pages/SubscriptionSuccess';
import PurchaseStripeSuccessful from './pages/PurchaseStripeSuccesful';

import BonusCredits from './pages/BonusCredits';

import './styles.css';
import { ToastProvider } from './contexts/ToastContext';
import { FingerprintProvider } from './contexts/FingerprintContext';
import ErrorBoundary from './components/ErrorBoundary';
import { fetchUserData } from './utils/fetchUserData';

// import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { GA_TRACKING_ID, pageview } from './utils/gtag';


// A component to track page views
function TrackPageViews() {
  const location = useLocation();
  React.useEffect(() => {
    if (GA_TRACKING_ID) {
      pageview(location.pathname);
    }
  }, [location]);
  return null;
}



export default function App() {
  // Initialize with localStorage data synchronously
  const getInitialUserData = () => {
    try {
      const userDataStr = localStorage.getItem('userdata');
      return userDataStr ? JSON.parse(userDataStr) : null;
    } catch (err) {
      console.error("Error parsing user data from localStorage:", err);
      return null;
    }
  };

  const [userData, setUserData] = useState(getInitialUserData());
  const [dayPassExpiry, setDayPassExpiry] = useState("");
  const [dayPassMode, setDayPassMode] = useState("free");
  const [accountType, setAccountType] = useState(localStorage.getItem('userdata') ? JSON.parse(localStorage.getItem('userdata')).accountType : "free");
  const [subscriptionExpiry, setSubscriptionExpiry] = useState("");

  // Helper function to check if user has access to a given tier
  const hasAccessToTier = (requiredTier) => {
    const hierarchy = { 'free': 0, 'basic': 1, 'standard': 2, 'premium': 3 };
    return hierarchy[serviceMode] >= hierarchy[requiredTier];
  };

  // Fetch fresh user data on mount
  useEffect(() => {
    localStorage.setItem('currentModeSelection', "free");
    const loadUserData = async () => {
      const freshUserData = await fetchUserData();
      if (freshUserData) {
        setUserData(freshUserData);
      }
    };

    loadUserData();

    setTimeout(() => {
      updateUserAccess();
    }, 1000);


  }, []);

  const updateUserAccess = useCallback(() => {
    console.log("App.jsx - User Access:", userData);
    setDayPassExpiry(userData?.dayPassExpiry || "");
    setDayPassMode(userData?.dayPassMode || "free");
    setAccountType(userData?.accountType || "free");
    setSubscriptionExpiry(userData?.planExpiry || "");
    setAccountType(userData?.accountType || "free");
  }, [userData]);

  // Update derived state when userData changes
  useEffect(() => {
    // console.log("App.jsx - User Data:", userData);
    setDayPassExpiry(userData?.dayPassExpiry || "");
    setDayPassMode(userData?.dayPassMode || "free");
    setAccountType(userData?.accountType || "free");
    setSubscriptionExpiry(userData?.planExpiry || "");
    setAccountType(userData?.accountType || "free");
  }, [userData]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ErrorBoundary>
        <ToastProvider>
          <FingerprintProvider>
            <BrowserRouter>
              <TrackPageViews />
              <NavBar />
              <Routes>

                {/* Public Routes */}

                <>
                  <Route path="/login" element={<Auth isLogin={true} />} />
                  <Route path="/register" element={<Auth isLogin={false} />} />
                </>

                <Route path="/help" element={<HelpPage />} />
                <Route path="/info" element={<Info />} />


                {/* Purchase Credits Routes */}

                <>
                  <Route path="/purchase-crypto" element={<PurchaseCrypto />} />
                  <Route path="/purchase-stripe" element={<PurchaseStripe />} />
                  <Route path="/purchase-paypal" element={<PurchasePaypal />} />
                  <Route path="/purchase-cashapp" element={<PurchaseCashApp />} />
                  <Route path="/purchase-history" element={<PurchaseHistory />} />
                  <Route path="/account" element={<Account />} />
                </>

                {/* Main Route */}
                {/* not logged in */}
                {!(localStorage.getItem('userdata') ? JSON.parse(localStorage.getItem('userdata')).loginStatus : false) && (
                  <>
                    <Route path="/" element={<Info />} />
                  </>
                )}

                {/* logged in */}
                {(localStorage.getItem('userdata') ? JSON.parse(localStorage.getItem('userdata')).loginStatus : false) && (
                  <Route path="/" element={<Main />} />
                )}


                <Route path="/main" element={<Main />} />

                <Route path="/wallet" element={<Wallet />} />

                <Route path="/plans" element={<Plans />} />

                <Route path="/subscribe" element={<Subscribe />} />

                <Route path="/subscribe-confirmation" element={<SubscribeConfirmation />} />

                <Route path="/stripe/success" element={ 
                  <ProtectedRoute> <StripeCheckoutForm /> </ProtectedRoute>} />

                <Route path="/stripe-checkout" element={
                  <ProtectedRoute> <StripeCheckoutForm /> </ProtectedRoute>} />

            
                <Route path="/return" element={
                  <ProtectedRoute> <Return /> </ProtectedRoute>} />



                <Route path="/audio-tagging" element={<AudioTagging />} />

                {/* Subscription Plans */}
                <Route path="/subscription/plans" element={<SubscriptionPlans />} />

                <Route path="/subscription/success" element={<SubscriptionSuccess />} />

                <Route path="/bonus-credits" element={<BonusCredits />} />

                <Route path="/stripe/success" element={<PurchaseStripeSuccessful />} />

                {/* need a redirect or fallback route if not logged in and the user tries to visit a protected route */}
                <Route path="*" element={<LoadingPage />} />

                {(localStorage.getItem('userdata') ? JSON.parse(localStorage.getItem('userdata')).accountType : null) === 'seller' && (
              <>
                 <Route path="/unlock-preview/:id" element={<UnlockPreview />} />
                <Route path="/earnings" element={<Earnings />} />
                <Route path="/create-drop" element={<CreateDrop />} />
                <Route path="/redeem" element={<Redeem />} />
                <Route path="/listings" element={<Listings />} />
                <Route path="/account" element={<Account />} />
              </>
            )}


              </Routes>
            </BrowserRouter>
          </FingerprintProvider>
        </ToastProvider>
      </ErrorBoundary>
    </ThemeProvider>
  );
}
