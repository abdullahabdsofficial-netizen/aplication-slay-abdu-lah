/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'motion/react';
import { StoreProvider } from './context/StoreContext';

// Import Screens (we will create these)
import SplashScreen from './screens/SplashScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import LoginScreen from './screens/LoginScreen';
import MainLayout from './components/MainLayout';
import HomeScreen from './screens/HomeScreen';
import ProductListingScreen from './screens/ProductListingScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import WishlistScreen from './screens/WishlistScreen';
import ProfileScreen from './screens/ProfileScreen';
import OrderTrackingScreen from './screens/OrderTrackingScreen';

const AnimatedRoutes = () => {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(true);
  const [hasSeenOnboarding, setHasSeenOnboarding] = useState(false);

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/onboarding" element={<OnboardingScreen onComplete={() => setHasSeenOnboarding(true)} />} />
        <Route path="/login" element={<LoginScreen />} />
        
        <Route 
          path="/" 
          element={!hasSeenOnboarding ? <Navigate to="/onboarding" replace /> : <MainLayout />}
        >
          <Route index element={<HomeScreen />} />
          <Route path="shop" element={<ProductListingScreen />} />
          <Route path="product/:id" element={<ProductDetailScreen />} />
          <Route path="cart" element={<CartScreen />} />
          <Route path="wishlist" element={<WishlistScreen />} />
          <Route path="profile" element={<ProfileScreen />} />
          <Route path="checkout" element={<CheckoutScreen />} />
          <Route path="tracking/:orderId" element={<OrderTrackingScreen />} />
        </Route>
        
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
};

export default function App() {
  return (
    <StoreProvider>
      <Router>
        <div className="max-w-[450px] mx-auto min-h-screen bg-[#050505] text-white relative overflow-hidden shadow-2xl font-sans">
          {/* Background Glows */}
          <div className="absolute top-[-5%] right-[-10%] w-[300px] h-[300px] bg-accent opacity-[0.05] rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-[-5%] left-[-10%] w-[250px] h-[250px] bg-electric-blue opacity-[0.05] rounded-full blur-[70px] pointer-events-none" />
          
          <AnimatedRoutes />
        </div>
      </Router>
    </StoreProvider>
  );
}

