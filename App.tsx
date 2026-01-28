
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Zap, Shield, Smartphone, Download, ArrowRight, X, AlertTriangle } from 'lucide-react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import LiveVoiceWidget from './components/LiveVoiceWidget';
import InstallPage from './components/InstallPage';
import StealthSettings from './components/StealthSettings';
import QuestionBank from './components/QuestionBank';
import UserManual from './components/UserManual';
import PrivacyVault from './components/PrivacyVault';
import AdminDashboard from './components/AdminDashboard';
import Auth from './components/Auth';

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'user' | 'admin'>('user');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showInstallPrompt, setShowInstallPrompt] = useState(false);

  useEffect(() => {
    // Listen for the PWA install prompt event
    window.addEventListener('beforeinstallprompt', (e) => {
      // Prevent the mini-infobar from appearing on mobile
      e.preventDefault();
      // Stash the event so it can be triggered later.
      setDeferredPrompt(e);
      // Force show our tactical prompt every time they open the site
      setShowInstallPrompt(true);
    });

    // Handle successful installation
    window.addEventListener('appinstalled', () => {
      console.log('bxLabs Agent Deployed Successfully.');
      setDeferredPrompt(null);
      setShowInstallPrompt(false);
    });
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    
    // Show the native browser prompt
    deferredPrompt.prompt();
    
    // Wait for the user to respond to the prompt
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`Deployment Outcome: ${outcome}`);
    
    // Clear the deferred prompt variable, it can only be used once
    setDeferredPrompt(null);
    setShowInstallPrompt(false);
  };

  const handleLogin = (role: 'user' | 'admin') => {
    setIsLoggedIn(true);
    setUserRole(role);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  if (!isLoggedIn) {
    return (
      <div className="relative">
        <Auth onLogin={handleLogin} />
        {/* Persistent Tactical Install Overlay for Unauthenticated Users */}
        {showInstallPrompt && (
          <InstallOverlay onInstall={handleInstallClick} onDismiss={() => setShowInstallPrompt(false)} />
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      <HashRouter>
        <Layout onLogout={handleLogout} currentRole={userRole} onRoleChange={setUserRole}>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/install" element={<InstallPage />} />
            <Route path="/prep" element={<QuestionBank />} />
            <Route path="/stealth" element={<StealthSettings />} />
            <Route path="/manual" element={<UserManual />} />
            <Route path="/security" element={<PrivacyVault />} />
            <Route path="/analytics" element={<Placeholder title="Growth Insights" description="Deep dive into your interview confidence and success rates." />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/admin/users" element={<Placeholder title="User Management" description="Full control over user accounts, permissions, and billing states." />} />
            <Route path="/admin/stats" element={<Placeholder title="Global Analytics" description="System-wide usage patterns and demographic breakdown." />} />
            <Route path="/admin/bypass" element={<Placeholder title="Bypass Controls" description="Deploy kernel-level updates to counter new detection methods." />} />
            <Route path="/admin/config" element={<Placeholder title="System Config" description="Core API management and infrastructure parameters." />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <LiveVoiceWidget />
        </Layout>
      </HashRouter>

      {/* Persistent Tactical Install Overlay for Logged-In Users */}
      {showInstallPrompt && (
        <InstallOverlay onInstall={handleInstallClick} onDismiss={() => setShowInstallPrompt(false)} />
      )}
    </div>
  );
};

// Tactical Deployment Modal Component
const InstallOverlay = ({ onInstall, onDismiss }: { onInstall: () => void; onDismiss: () => void }) => (
  <div className="fixed inset-0 z-[999] bg-black/80 backdrop-blur-xl flex items-center justify-center p-6 animate-in fade-in duration-500">
    <div className="max-w-md w-full bg-gray-900 border border-indigo-500/30 rounded-[3rem] p-10 relative overflow-hidden shadow-[0_0_100px_rgba(99,102,241,0.2)]">
      {/* Visual Accents */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-600/10 blur-[60px] rounded-full" />
      
      <button onClick={onDismiss} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
        <X size={24} />
      </button>

      <div className="text-center space-y-6">
        <div className="mx-auto w-20 h-20 bg-indigo-600 rounded-[2rem] flex items-center justify-center shadow-2xl shadow-indigo-600/20 group animate-bounce-slow">
          <Smartphone size={38} className="text-white group-hover:scale-110 transition-transform" />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-center gap-2">
            <Shield size={14} className="text-emerald-500" />
            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Deployment Ready</span>
          </div>
          <h2 className="text-2xl font-black text-white tracking-tighter uppercase italic">Deploy Mobile Agent</h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Install the **WAR_ROOM Mobile Hub** for full-device cloaking and native background performance during interviews.
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <button 
            onClick={onInstall}
            className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black uppercase tracking-[0.2em] text-xs flex items-center justify-center gap-3 transition-all shadow-xl shadow-indigo-600/20 active:scale-95"
          >
            <Download size={18} /> Initiate Deployment
          </button>
          
          <div className="flex items-center justify-center gap-4 py-2 opacity-50 grayscale">
            <div className="flex items-center gap-1.5"><Shield size={12}/><span className="text-[8px] font-black uppercase tracking-widest text-white">bxSecured</span></div>
            <div className="w-1 h-1 bg-gray-700 rounded-full" />
            <div className="flex items-center gap-1.5"><Zap size={12}/><span className="text-[8px] font-black uppercase tracking-widest text-white">Low Latency</span></div>
          </div>
        </div>

        <div className="p-4 bg-indigo-500/5 border border-indigo-500/10 rounded-2xl flex items-start gap-3 text-left">
          <AlertTriangle size={16} className="text-indigo-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-500 leading-relaxed font-bold uppercase tracking-tight">
            Note: This adds the encrypted bxLabs agent to your device. This is highly recommended for stable voice connections.
          </p>
        </div>
      </div>
    </div>
  </div>
);

const Placeholder = ({ title, description }: { title: string; description: string }) => (
  <div className="flex flex-col items-center justify-center h-[60vh] text-center space-y-4 animate-in fade-in zoom-in duration-500">
    <div className="w-20 h-20 bg-gray-900 border border-gray-800 rounded-3xl flex items-center justify-center mb-4 group hover:border-indigo-500 transition-all">
      <div className="w-8 h-8 bg-indigo-600/20 rounded-lg flex items-center justify-center">
        <div className="w-4 h-4 bg-indigo-500 rounded-full animate-pulse group-hover:scale-125 transition-transform" />
      </div>
    </div>
    <h2 className="text-3xl font-bold text-white tracking-tight">{title}</h2>
    <p className="text-gray-400 max-w-md text-sm leading-relaxed">
      {description}
    </p>
    <div className="flex gap-3">
      <button className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl transition-all font-bold shadow-lg shadow-indigo-600/10">
        Enter Module
      </button>
      <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-xl transition-all font-bold">
        User Manual
      </button>
    </div>
  </div>
);

export default App;
