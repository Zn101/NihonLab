import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Locale } from '@/types/domain';

const ROUTE_TITLES: Record<string, { vi: string; en: string }> = {
  '/': {
    vi: 'NihonLab — Học & Luyện Thi Tiếng Nhật JLPT N5–N3',
    en: 'NihonLab — Free JLPT N5–N3 Japanese Study & Exam Lab',
  },
  '/kana': {
    vi: 'Unit 0: Bảng Chữ Kana & Kiểm Tra >= 90% | NihonLab',
    en: 'Unit 0: Kana Speedrun & >= 90% Check | NihonLab',
  },
  '/units': {
    vi: 'Lộ Trình 19 Bài JLPT N5–N3 | NihonLab',
    en: '19-Unit JLPT N5–N3 Roadmap | NihonLab',
  },
  '/microlearning': {
    vi: 'Phiên 5 Thẻ Tạo Sinh Chủ Động | NihonLab',
    en: '5-Card Active Microlearning Session | NihonLab',
  },
  '/reference': {
    vi: '200 Kanji (N5–N3), Ô Tập Viết & Ngữ Pháp | NihonLab',
    en: '200 Kanji (N5–N3), Writing Pad & Grammar Sheet | NihonLab',
  },
  '/checkpoint': {
    vi: 'Đề Thi Thử JLPT N5–N3 (20 Câu · Có Dạng ★) | NihonLab',
    en: 'JLPT N5–N3 Timed Mock Exams (20 Qs · With ★) | NihonLab',
  },
  '/games': {
    vi: 'Luyện Chia Động Từ, Tai Nghe & Mini-Games | NihonLab',
    en: 'Verb Drill, Ear Trainer & 60s Mini-Games | NihonLab',
  },
  '/mistakes': {
    vi: 'Sổ Lỗi Sai (SRS 60 Ngày) | NihonLab',
    en: '60-Day SRS Mistake Notebook | NihonLab',
  },
  '/login': {
    vi: 'Đăng Nhập / Đồng Bộ Tiến Độ | NihonLab',
    en: 'Sign In / Sync Progress | NihonLab',
  },
  '/admin': {
    vi: 'Quản Trị & Kiểm Duyệt Câu Hỏi | NihonLab',
    en: 'Admin Review Queue & Pilot Metrics | NihonLab',
  },
};

export function usePageTitle(locale: Locale) {
  const { pathname } = useLocation();

  useEffect(() => {
    const match = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
    document.title = match[locale];
    document.documentElement.lang = locale;
  }, [pathname, locale]);
}
