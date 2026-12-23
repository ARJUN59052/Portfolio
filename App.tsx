import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './index.css';
import Navbar from './src/components/Navbar';
import HomePage from './src/pages/HomePage';

const AppShell: React.FC = () => {
  return (
    <div className="App relative min-h-[100svh] bg-[#020B18] text-ink antialiased selection:bg-accent selection:text-accent-ink">
      {/* Full-Page 4K Ocean Waves Video Background — Isolated GPU Layer */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none overflow-hidden transform-gpu"
        style={{ transform: 'translateZ(0)', backfaceVisibility: 'hidden' }}
      >
        <video
          src="/ocean-waves-bg.mp4"
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          disableRemotePlayback
          preload="auto"
          className="w-full h-full object-cover"
        />
        {/* Balanced dark-ocean scrim so all white & sky-blue fonts remain crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#020B18]/50 via-[#020B18]/42 to-[#020B18]/55" />
      </div>

      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer theme="dark" position="bottom-right" />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </MotionConfig>
  );
};

export default App;
