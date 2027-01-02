import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { DashboardPage } from './pages/DashboardPage';
import { LearningStateProvider } from './context/LearningStateContext';

const UnitsPage = lazy(() =>
  import('./pages/UnitsPage').then((m) => ({ default: m.UnitsPage }))
);
const MicrolearningPage = lazy(() =>
  import('./pages/MicrolearningPage').then((m) => ({ default: m.MicrolearningPage }))
);
const CheckpointPage = lazy(() =>
  import('./pages/CheckpointPage').then((m) => ({ default: m.CheckpointPage }))
);
const MistakeReviewPage = lazy(() =>
  import('./pages/MistakeReviewPage').then((m) => ({ default: m.MistakeReviewPage }))
);
const AdminPortalPage = lazy(() =>
  import('./pages/AdminPortalPage').then((m) => ({ default: m.AdminPortalPage }))
);
const AuthPage = lazy(() =>
  import('./pages/AuthPage').then((m) => ({ default: m.AuthPage }))
);
const KanaSpeedrunPage = lazy(() =>
  import('./pages/KanaSpeedrunPage').then((m) => ({ default: m.KanaSpeedrunPage }))
);
const MiniGamesPage = lazy(() =>
  import('./pages/MiniGamesPage').then((m) => ({ default: m.MiniGamesPage }))
);
const ReferenceLabPage = lazy(() =>
  import('./pages/ReferenceLabPage').then((m) => ({ default: m.ReferenceLabPage }))
);

const PageFallback: React.FC = () => (
  <div className="py-16 text-center text-sm text-[#5A6570] font-serif-jp">
    読み込み中… / Đang tải…
  </div>
);

export const App: React.FC = () => {
  return (
    <LearningStateProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/kana" element={<KanaSpeedrunPage />} />
              <Route path="/units" element={<UnitsPage />} />
              <Route path="/reference" element={<ReferenceLabPage />} />
              <Route path="/microlearning" element={<MicrolearningPage />} />
              <Route path="/games" element={<MiniGamesPage />} />
              <Route path="/checkpoint" element={<CheckpointPage />} />
              <Route path="/mistakes" element={<MistakeReviewPage />} />
              <Route path="/admin" element={<AdminPortalPage />} />
              <Route path="/login" element={<AuthPage />} />
            </Route>
          </Routes>
        </Suspense>
      </BrowserRouter>
    </LearningStateProvider>
  );
};

export default App;
