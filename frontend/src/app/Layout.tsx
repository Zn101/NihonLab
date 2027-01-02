import React, { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useLearningState } from './LearningStateContext';
import { usePageTitle } from './usePageTitle';
import { AudioSpeed, getAudioSpeed, setAudioSpeed } from '@/lib/japaneseAudio';

export const Layout: React.FC = () => {
  const { i18n } = useTranslation();
  const location = useLocation();
  const { currentStreak, freezeShields, authUser, backendConnected, logout, mistakes } =
    useLearningState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioSpeed, setAudioSpeedState] = useState<AudioSpeed>(() => getAudioSpeed());

  const currentLang = i18n.language === 'en' ? 'en' : 'vi';
  usePageTitle(currentLang);
  const dueMistakes = mistakes.filter((m) => m.dueToday).length;

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileMenuOpen]);

  const toggleAudioSpeed = () => {
    const next: AudioSpeed = audioSpeed === 'normal' ? 'slow' : 'normal';
    setAudioSpeed(next);
    setAudioSpeedState(next);
  };

  const setLang = (lang: 'vi' | 'en') => {
    i18n.changeLanguage(lang);
    localStorage.setItem('ui_locale', lang);
  };

  // Focused 4-item learner navigation (no choice paralysis, Admin tucked in footer/role link)
  const navItems = [
    {
      to: '/',
      label: currentLang === 'vi' ? 'Hôm nay' : 'Today',
      match: (p: string) => p === '/',
    },
    {
      to: '/units',
      label: currentLang === 'vi' ? 'Lộ trình N5' : 'N5 Path',
      match: (p: string) =>
        p.startsWith('/units') ||
        p.startsWith('/kana') ||
        p.startsWith('/microlearning') ||
        p.startsWith('/reference'),
    },
    {
      to: '/mistakes',
      label:
        currentLang === 'vi'
          ? `Luyện tập${dueMistakes > 0 ? ` (${dueMistakes})` : ''}`
          : `Practice${dueMistakes > 0 ? ` (${dueMistakes})` : ''}`,
      match: (p: string) => p.startsWith('/mistakes') || p.startsWith('/games'),
    },
    {
      to: '/checkpoint',
      label: 'Checkpoint',
      match: (p: string) => p.startsWith('/checkpoint'),
    },
  ];

  const dayLabel =
    currentLang === 'en' ? (currentStreak === 1 ? 'day' : 'days') : 'ngày';
  const shieldLabel =
    currentLang === 'en' ? (freezeShields === 1 ? 'shield' : 'shields') : 'khiên';

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#1C242B]">
      <a href="#main-content" className="skip-link">
        {currentLang === 'vi' ? 'Bỏ qua điều hướng, tới nội dung chính' : 'Skip to main content'}
      </a>
      <header className="sticky top-0 z-20 bg-[#F7F6F2]/95 backdrop-blur-sm border-b border-[#D8D4C9]">
        <div className="max-w-6xl mx-auto px-4 md:px-5 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-8 min-w-0">
            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 shrink-0"
            >
              <svg
                width="26"
                height="26"
                viewBox="0 0 28 28"
                aria-hidden="true"
                className="shrink-0"
              >
                <rect
                  x="1.5"
                  y="1.5"
                  width="25"
                  height="25"
                  rx="2"
                  fill="none"
                  stroke="#C83E2B"
                  strokeWidth="2"
                />
                <text
                  x="14"
                  y="19.5"
                  textAnchor="middle"
                  fill="#C83E2B"
                  fontSize="14"
                  fontFamily="'Noto Serif JP', serif"
                  fontWeight="700"
                >
                  日
                </text>
              </svg>
              <span className="font-serif-jp text-lg font-bold tracking-tight text-[#1C242B] whitespace-nowrap">
                NihonLab
              </span>
            </NavLink>

            <nav
              aria-label={currentLang === 'vi' ? 'Điều hướng chính' : 'Main navigation'}
              className="hidden md:flex items-center gap-6"
            >
              {navItems.map((item) => {
                const active = item.match(location.pathname);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`py-5 text-sm whitespace-nowrap border-b-2 -mb-[1px] transition-colors ${
                      active
                        ? 'border-[#1E3A5F] text-[#1C242B] font-semibold'
                        : 'border-transparent text-[#5A6570] hover:text-[#1C242B]'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-3 md:gap-4 text-sm shrink-0">
            <div className="hidden sm:flex items-center gap-2 text-[#5A6570] whitespace-nowrap text-xs">
              <span>
                <strong className="text-[#1C242B] font-semibold">{currentStreak}</strong> {dayLabel}
              </span>
              <span className="text-[#CFCAC0]">/</span>
              <span>
                <strong className="text-[#1C242B] font-semibold">{freezeShields}</strong>{' '}
                {shieldLabel}
              </span>
            </div>

            <div className="flex items-center gap-1 border-l border-[#D8D4C9] pl-3 text-xs font-medium whitespace-nowrap">
              <button
                type="button"
                onClick={() => setLang('vi')}
                className={`px-1 py-1 cursor-pointer ${
                  currentLang === 'vi'
                    ? 'text-[#1C242B] font-bold underline decoration-[#C83E2B] underline-offset-4 decoration-2'
                    : 'text-[#5A6570] hover:text-[#1C242B]'
                }`}
              >
                VI
              </button>
              <span className="text-[#CFCAC0]">·</span>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-1 py-1 cursor-pointer ${
                  currentLang === 'en'
                    ? 'text-[#1C242B] font-bold underline decoration-[#C83E2B] underline-offset-4 decoration-2'
                    : 'text-[#5A6570] hover:text-[#1C242B]'
                }`}
              >
                EN
              </button>
            </div>

            {authUser ? (
              <div className="hidden sm:flex items-center gap-2.5 text-xs whitespace-nowrap">
                <span className="font-semibold text-[#1C242B]">{authUser.fullName}</span>
                {authUser.role === 'ADMIN_TEACHER' && (
                  <NavLink
                    to="/admin"
                    className="text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B]"
                  >
                    Admin
                  </NavLink>
                )}
                <button
                  type="button"
                  onClick={logout}
                  className="text-[#5A6570] underline underline-offset-4 hover:text-[#C83E2B] cursor-pointer"
                >
                  {currentLang === 'vi' ? 'Đăng xuất' : 'Sign out'}
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMobileMenuOpen(false)}
                className="hidden sm:inline-block text-xs font-semibold text-[#1E3A5F] underline underline-offset-4 hover:text-[#C83E2B] whitespace-nowrap"
              >
                {currentLang === 'vi' ? 'Đăng nhập' : 'Sign in'}
              </NavLink>
            )}

            <button
              type="button"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden px-2.5 py-1.5 border border-[#1C242B] bg-white text-xs font-semibold text-[#1C242B] cursor-pointer whitespace-nowrap"
            >
              {mobileMenuOpen
                ? currentLang === 'vi'
                  ? 'Đóng'
                  : 'Close'
                : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#D8D4C9] bg-[#F7F6F2] px-4 py-4 space-y-3">
            <div className="flex items-center justify-between text-xs text-[#5A6570] pb-2 border-b border-[#E5E2D9]">
              <span>
                <strong className="text-[#1C242B]">{currentStreak}</strong> {dayLabel} ·{' '}
                <strong className="text-[#1C242B]">{freezeShields}</strong> {shieldLabel}
              </span>
              {authUser ? (
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                  className="font-semibold text-[#C83E2B] underline underline-offset-4 cursor-pointer"
                >
                  {currentLang === 'vi' ? 'Đăng xuất' : 'Sign out'}
                </button>
              ) : (
                <NavLink
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-semibold text-[#1E3A5F] underline underline-offset-4"
                >
                  {currentLang === 'vi' ? 'Đăng nhập' : 'Sign in'}
                </NavLink>
              )}
            </div>
            <nav className="flex flex-col divide-y divide-[#E5E2D9]">
              {navItems.map((item) => {
                const active = item.match(location.pathname);
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`py-2.5 text-sm ${
                      active ? 'text-[#1E3A5F] font-bold' : 'text-[#1C242B]'
                    }`}
                  >
                    {item.label}
                  </NavLink>
                );
              })}
              <NavLink
                to="/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 text-xs text-[#5A6570]"
              >
                {currentLang === 'vi' ? 'Cổng Quản trị (Admin)' : 'Admin Portal'}
              </NavLink>
            </nav>
          </div>
        )}
      </header>

      <main id="main-content" tabIndex={-1} className="flex-1 max-w-6xl w-full mx-auto px-4 md:px-5 py-8 md:py-10 outline-none">
        <Outlet />
      </main>

      <footer className="border-t border-[#D8D4C9] bg-[#F7F6F2] text-xs text-[#5A6570]">
        <div className="max-w-6xl mx-auto px-4 md:px-5 py-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <span>
              NihonLab ·{' '}
              {currentLang === 'vi'
                ? 'Miễn phí 100% · JLPT N5–N3 Practice'
                : '100% Free · JLPT N5–N3 Practice'}
            </span>
            <span className="text-[#CFCAC0]">|</span>
            <button
              type="button"
              onClick={toggleAudioSpeed}
              title={
                currentLang === 'vi'
                  ? 'Chuyển tốc độ phát âm tiếng Nhật (0.75x chậm / 1.0x chuẩn)'
                  : 'Toggle Japanese audio speed (0.75x slow / 1.0x normal)'
              }
              className="font-mono font-semibold text-[#1E3A5F] hover:text-[#C83E2B] underline underline-offset-4 cursor-pointer"
            >
              {currentLang === 'vi' ? 'Âm thanh:' : 'Audio:'}{' '}
              {audioSpeed === 'slow' ? '0.75×' : '1.0×'}
            </button>
            <span className="text-[#CFCAC0]">|</span>
            <span className={backendConnected ? 'text-[#3D6B52] font-medium' : ''}>
              {backendConnected
                ? currentLang === 'vi'
                  ? 'Đồng bộ MySQL'
                  : 'MySQL Synced'
                : currentLang === 'vi'
                ? 'Lưu cục bộ (Offline-ready)'
                : 'Local Study Mode'}
            </span>
          </div>
          <div className="flex items-center gap-4">
            <NavLink to="/kana" className="hover:text-[#1C242B] underline underline-offset-4">
              {currentLang === 'vi' ? 'Bảng chữ Kana' : 'Kana Chart'}
            </NavLink>
            <NavLink to="/reference" className="hover:text-[#1C242B] underline underline-offset-4">
              {currentLang === 'vi' ? '100 Kanji & Ngữ pháp' : '100 Kanji & Grammar'}
            </NavLink>
            <NavLink to="/games" className="hover:text-[#1C242B] underline underline-offset-4">
              {currentLang === 'vi' ? 'Luyện 60 giây' : '60s Drills'}
            </NavLink>
            <NavLink to="/admin" className="hover:text-[#1C242B] underline underline-offset-4">
              {currentLang === 'vi' ? 'Quản trị & Pilot' : 'Admin & Pilot'}
            </NavLink>
          </div>
        </div>
      </footer>
    </div>
  );
};
