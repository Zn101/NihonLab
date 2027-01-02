import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './Layout';
import { LearningStateProvider } from './LearningStateContext';
import { DashboardPage } from '@/features/dashboard';

const UnitsPage = lazy(() =>
  import('@/features/curriculum/pages/UnitsPage').then((m) => ({ default: m.UnitsPage }))
);
const KanaSpeedrunPage = lazy(() =>
  import('@/features/curriculum/pages/KanaSpeedrunPage').then((m) => ({
    default: m.KanaSpeedrunPage,
  }))
);
const MicrolearningPage = lazy(() =>
  import('@/features/curriculum/pages/MicrolearningPage').then((m) => ({
    default: m.MicrolearningPage,
  }))
);
const CheckpointPage = lazy(() =>
  import('@/features/exams/CheckpointPage').then((m) => ({ default: m.CheckpointPage }))
);
const ReferenceLabPage = lazy(() =>
  import('@/features/reference/ReferenceLabPage').then((m) => ({
    default: m.ReferenceLabPage,
  }))
);
const MiniGamesPage = lazy(() =>
  import('@/features/games/MiniGamesPage').then((m) => ({ default: m.MiniGamesPage }))
);
const MistakeReviewPage = lazy(() =>
  import('@/features/mistakes/MistakeReviewPage').then((m) => ({
    default: m.MistakeReviewPage,
  }))
);
const AdminPortalPage = lazy(() =>
  import('@/features/admin/AdminPortalPage').then((m) => ({ default: m.AdminPortalPage }))
);
const AuthPage = lazy(() =>
  import('@/features/auth/AuthPage').then((m) => ({ default: m.AuthPage }))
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
