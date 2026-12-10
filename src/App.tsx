/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { AppProvider, useApp } from './contexts/AppContext.tsx';
import { AuthProvider } from './contexts/AuthContext.tsx';
import { Navbar } from './components/Navbar.tsx';
import { SearchModal } from './components/SearchModal.tsx';
import { Footer } from './components/Footer.tsx';
import { BackToTop } from './components/BackToTop.tsx';
import { HomePage } from './pages/HomePage.tsx';
import { EvolutionPage } from './pages/EvolutionPage.tsx';
import { EnergyLimitsPage } from './pages/EnergyLimitsPage.tsx';
import { DigitalDemandPage } from './pages/DigitalDemandPage.tsx';
import { ServerComparisonPage } from './pages/ServerComparisonPage.tsx';
import { AcceleratorsPage } from './pages/AcceleratorsPage.tsx';
import { ReferencesPage } from './pages/ReferencesPage.tsx';
import { TeamPage } from './pages/TeamPage.tsx';
import { AdminPage } from './pages/AdminPage.tsx';
import { WelcomeSplashModal } from './components/WelcomeSplashModal.tsx';

const PageRouter: React.FC = () => {
  const { currentPage } = useApp();
  const isStudio = currentPage === 'admin';

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'evolution':
        return <EvolutionPage />;
      case 'energy':
        return <EnergyLimitsPage />;
      case 'demand':
        return <DigitalDemandPage />;
      case 'servers':
        return <ServerComparisonPage />;
      case 'accelerators':
        return <AcceleratorsPage />;
      case 'references':
        return <ReferencesPage />;
      case 'team':
        return <TeamPage />;
      case 'admin':
        return <AdminPage />;
    }
  };

  return (
    <div
      className={
        isStudio
          ? 'flex min-h-screen flex-col bg-[#0B1016] text-[#E6EDF3]'
          : 'flex min-h-screen flex-col bg-[#F5F3EE] text-[#252B30] dark:bg-[#14181D] dark:text-[#EAE6DD]'
      }
    >
      <WelcomeSplashModal />
      {!isStudio && <Navbar />}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>
      {!isStudio && <Footer />}
      {!isStudio && <SearchModal />}
      {!isStudio && <BackToTop />}
    </div>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppProvider>
        <PageRouter />
      </AppProvider>
    </AuthProvider>
  );
}
