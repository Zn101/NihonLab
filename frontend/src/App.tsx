import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { UnitsPage } from './pages/UnitsPage';
import { MicrolearningPage } from './pages/MicrolearningPage';
import { CheckpointPage } from './pages/CheckpointPage';
import { MistakeReviewPage } from './pages/MistakeReviewPage';
import { AdminPortalPage } from './pages/AdminPortalPage';
import { AuthPage } from './pages/AuthPage';
import { KanaSpeedrunPage } from './pages/KanaSpeedrunPage';
import { MiniGamesPage } from './pages/MiniGamesPage';
import { LearningStateProvider } from './context/LearningStateContext';

export const App: React.FC = () => {
  return (
    <LearningStateProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<DashboardPage />} />
            <Route path="/kana" element={<KanaSpeedrunPage />} />
            <Route path="/units" element={<UnitsPage />} />
            <Route path="/microlearning" element={<MicrolearningPage />} />
            <Route path="/games" element={<MiniGamesPage />} />
            <Route path="/checkpoint" element={<CheckpointPage />} />
            <Route path="/mistakes" element={<MistakeReviewPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />
            <Route path="/login" element={<AuthPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LearningStateProvider>
  );
};

export default App;
