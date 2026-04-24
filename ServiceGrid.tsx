import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabase/client';
import { Home } from './pages/Home';
import { Discover } from './pages/Discover';
import { Community } from './pages/Community';
import { Orders } from './pages/Orders';
import { Profile } from './pages/Profile';
import { ServiceDetail } from './pages/ServiceDetail';
import { PublishOrder } from './pages/PublishOrder';
import { Auth } from './pages/Auth';
import { AIChat } from './pages/AIChat';
import { SmartCare } from './pages/SmartCare';
import { Consultation } from './pages/Consultation';
import { BottomNav } from './components/BottomNav';
import { VoiceProvider } from './contexts/VoiceContext';
import { OnboardingModal } from './components/OnboardingModal';
import { CommunityRulesModal } from './components/CommunityRulesModal';

function App() {
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showRules, setShowRules] = useState(false);
  const [session, setSession] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const hasSeen = localStorage.getItem('hasSeenOnboarding');
    if (!hasSeen) {
      setShowOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    setShowOnboarding(false);
    setShowRules(true);
  };

  return (
    <VoiceProvider>
      <HashRouter>
        <div className="min-h-screen bg-[#F0F9FF] pb-20">
          {showOnboarding && <OnboardingModal onComplete={handleOnboardingComplete} />}
          {showRules && <CommunityRulesModal onClose={() => setShowRules(false)} />}

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/smart-care" element={session ? <SmartCare /> : <Navigate to="/auth" />} />
            <Route path="/consultation" element={session ? <Consultation /> : <Navigate to="/auth" />} />
            <Route path="/discover" element={<Discover />} />
            <Route path="/community" element={<Community onShowRules={() => setShowRules(true)} />} />
            <Route path="/orders" element={session ? <Orders /> : <Navigate to="/auth" />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/service/:type" element={<ServiceDetail />} />
            <Route path="/publish" element={session ? <PublishOrder /> : <Navigate to="/auth" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <BottomNav />
        </div>
      </HashRouter>
    </VoiceProvider>
  );
}

export default App;
