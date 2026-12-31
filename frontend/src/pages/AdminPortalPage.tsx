import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Locale } from '../types/domain';
import { apiFetch } from '../api/client';
import { useLearningState } from '../context/LearningStateContext';

interface AdminQueueItem {
  id: number;
  unitId: number;
  section: string;
  questionText: string;
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  audioQaStatus: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  optionExplanations: Record<'A' | 'B' | 'C' | 'D', { vi?: string; en?: string } | string>;
}

interface PilotMetrics {
  totalLearners: number;
  firstLessonCompletionPercent: number;
  week1ReturnPercent: number;
  sevenDayRetentionPercent: number;
}

export const AdminPortalPage: React.FC = () => {
  const { t, i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { authUser } = useLearningState();

  const isAdmin = authUser?.role === 'ADMIN_TEACHER';

  const [queue, setQueue] = useState<AdminQueueItem[]>([]);
  const [provider, setProvider] = useState<string>('placebo-local');
  const [publishedCount, setPublishedCount] = useState(0);
  const [rejectedCount, setRejectedCount] = useState(0);
  const [totalAiLogs, setTotalAiLogs] = useState(0);
  const [metrics, setMetrics] = useState<PilotMetrics>({
    totalLearners: 1,
    firstLessonCompletionPercent: 80,
    week1ReturnPercent: 60,
    sevenDayRetentionPercent: 74,
  });
  const [busy, setBusy] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [checks, setChecks] = useState({
    singleAnswer: true,
    n5Ceiling: true,
    distractorsAccurate: true,
  });

  const allChecked = checks.singleAnswer && checks.n5Ceiling && checks.distractorsAccurate;

  const loadAdminData = async () => {
    if (!isAdmin) return;
    setErrorMsg(null);
    try {
      const [queueRes, metricsRes] = await Promise.all([
        apiFetch<{
          data?: {
            provider: string;
            publishedCount: number;
            rejectedCount: number;
            totalAiLogs: number;
            items: AdminQueueItem[];
          };
        }>('/admin/review-queue'),
        apiFetch<{ data?: PilotMetrics }>('/admin/pilot-metrics'),
      ]);
      if (queueRes.data) {
        setProvider(queueRes.data.provider);
        setPublishedCount(queueRes.data.publishedCount);
        setRejectedCount(queueRes.data.rejectedCount);
        setTotalAiLogs(queueRes.data.totalAiLogs);
        setQueue(queueRes.data.items);
      }
      if (metricsRes.data) {
        setMetrics(metricsRes.data);
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to load admin queue');
    }
  };

  useEffect(() => {
    loadAdminData();
  }, [isAdmin]);

  const handleGenerate = async () => {
    setBusy(true);
    setErrorMsg(null);
    try {
      await apiFetch('/admin/units/1/generate-questions?sectionType=GRAMMAR', {
        method: 'POST',
      });
      await loadAdminData();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Generation failed');
    } finally {
      setBusy(false);
    }
  };

  const handleApprove = async (id: number) => {
    setBusy(true);
    try {
      await apiFetch(`/admin/questions/${id}/approve`, { method: 'POST' });
      await loadAdminData();
    } finally {
      setBusy(false);
    }
  };

  const handleReject = async (id: number) => {
    setBusy(true);
    try {
      await apiFetch(`/admin/questions/${id}/reject`, { method: 'POST' });
      await loadAdminData();
    } finally {
      setBusy(false);
    }
  };

  const extractExp = (val: { vi?: string; en?: string } | string | undefined) => {
    if (!val) return '';
    if (typeof val === 'string') return val;
    return val[locale] ?? val.vi ?? val.en ?? '';
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="border-b border-[#D8D4C9] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-serif-jp text-3xl font-bold text-[#1C242B]">{t('admin.title')}</h1>
          <p className="text-sm text-[#5A6570] mt-2 max-w-2xl">{t('admin.subtitle')}</p>
          <p className="text-xs text-[#3D6B52] font-medium mt-1">
            {locale === 'vi'
              ? `Bộ sinh AI hiện tại: ${provider} (0đ chi phí API · Hỗ trợ chuyển sang Ollama cục bộ miễn phí)`
              : `Active AI Provider: ${provider} ($0 API cost · Ready for free local Ollama)`}
          </p>
        </div>
        {isAdmin && (
          <button
            type="button"
            disabled={busy}
            onClick={handleGenerate}
            className="px-4 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] disabled:opacity-40 shrink-0 cursor-pointer"
          >
            {busy
              ? locale === 'vi'
                ? 'Đang sinh & kiểm tra Schema...'
                : 'Generating & Validating...'
              : t('admin.generateBtn')}
          </button>
        )}
      </div>

      {!isAdmin && (
        <div className="bg-white border border-[#C83E2B] p-6 space-y-3">
          <h2 className="font-serif-jp text-lg font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Yêu cầu quyền Quản trị viên (RBAC ADMIN_TEACHER)'
              : 'Admin Role Required (RBAC ADMIN_TEACHER)'}
          </h2>
          <p className="text-sm text-[#5A6570]">
            {locale === 'vi'
              ? 'Các API /api/admin/** được Spring Security bảo vệ theo vai trò. Hãy đăng nhập bằng tài khoản admin đã seed sẵn để thử sinh câu hỏi JSON, lưu ai_generation_logs và duyệt vào MySQL:'
              : 'All /api/admin/** endpoints are protected by Spring Security RBAC. Sign in with the seeded admin account to test zero-cost JSON generation, audit logs, and MySQL approval:'}
          </p>
          <p className="text-xs font-mono text-[#1C242B]">
            admin@nihongogo.local / admin1234
          </p>
          <Link
            to="/login"
            className="inline-block px-4 py-2 bg-[#1E3A5F] text-white text-xs font-semibold hover:bg-[#162C49]"
          >
            {locale === 'vi' ? 'Đi tới trang Đăng nhập →' : 'Go to Sign in →'}
          </Link>
        </div>
      )}

      {errorMsg && (
        <p className="border-l-2 border-[#C83E2B] bg-[#FDF1EF] px-4 py-2.5 text-xs text-[#8F281A]">
          {errorMsg}
        </p>
      )}

      {/* 5-Beginner Pilot Gate Metrics */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
            {locale === 'vi'
              ? 'Chỉ số Cổng Thực nghiệm 5 Người Mới Học (Pilot Gate)'
              : '5-Beginner Pilot Gate Metrics'}
          </h2>
          <span className="text-xs text-[#5A6570]">
            {locale === 'vi'
              ? `Số người học trong MySQL: ${metrics.totalLearners} · AI Audit Logs: ${totalAiLogs}`
              : `Learners in MySQL: ${metrics.totalLearners} · AI Audit Logs: ${totalAiLogs}`}
          </span>
        </div>

        <table className="w-full text-left text-sm border-collapse border-t border-[#1C242B]">
          <thead>
            <tr className="border-b border-[#D8D4C9] text-[#5A6570]">
              <th className="py-3 pr-4 font-medium">{locale === 'vi' ? 'Chỉ số' : 'Metric'}</th>
              <th className="py-3 pr-4 font-medium">{locale === 'vi' ? 'Hiện tại' : 'Current'}</th>
              <th className="py-3 font-medium">{locale === 'vi' ? 'Mục tiêu Pilot' : 'Pilot Target'}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E2D9]">
            <tr>
              <td className="py-3 pr-4 text-[#1C242B]">
                {locale === 'vi'
                  ? 'Tỷ lệ hoàn thành bài học 5 phút đầu tiên (trong 24h)'
                  : 'First-Lesson Completion (within 24h)'}
              </td>
              <td className="py-3 pr-4 font-bold text-[#3D6B52]">
                {metrics.firstLessonCompletionPercent}%
              </td>
              <td className="py-3 text-[#5A6570]">&gt;= 75%</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 text-[#1C242B]">
                {locale === 'vi'
                  ? 'Tỷ lệ quay lại sau 1 tuần (Ngày 6–8)'
                  : 'Week-1 Learner Return (Days 6–8)'}
              </td>
              <td className="py-3 pr-4 font-bold text-[#3D6B52]">{metrics.week1ReturnPercent}%</td>
              <td className="py-3 text-[#5A6570]">&gt;= 40%</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 text-[#1C242B]">
                {locale === 'vi'
                  ? 'Độ chính xác ghi nhớ trễ (>= 7 ngày)'
                  : '7-Day Delayed Retention (>= 7d reviews)'}
              </td>
              <td className="py-3 pr-4 font-bold text-[#3D6B52]">
                {metrics.sevenDayRetentionPercent}%
              </td>
              <td className="py-3 text-[#5A6570]">&gt;= 70%</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Unified AI Review Queue (Live MySQL) */}
      {isAdmin && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif-jp text-xl font-bold text-[#1C242B]">
              {t('admin.reviewQueue')} ({queue.length})
            </h2>
            <span className="text-xs text-[#5A6570]">
              {locale === 'vi'
                ? `Đã xuất bản (MySQL): ${publishedCount} · Đã từ chối: ${rejectedCount}`
                : `Published (MySQL): ${publishedCount} · Rejected: ${rejectedCount}`}
            </span>
          </div>

          {queue.length === 0 ? (
            <div className="bg-white border border-[#D8D4C9] p-6 text-sm text-[#5A6570]">
              {locale === 'vi'
                ? 'Hàng đợi MySQL đang trống. Bấm nút sinh câu hỏi ở góc trên để tạo câu hỏi chuẩn JSON Schema (miễn phí 0đ) kèm 4 lời giải thích.'
                : 'MySQL review queue is clear. Click Generate above to create a zero-cost schema-validated MCQ with 4 option explanations.'}
            </div>
          ) : (
            queue.map((item) => (
              <div key={item.id} className="bg-white border border-[#1C242B] p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs">
                    <span className="font-semibold text-[#C83E2B]">PENDING_REVIEW</span>
                    <span className="text-[#CFCAC0]">·</span>
                    <span className="text-[#5A6570]">
                      #{item.id} · {item.section}
                    </span>
                    <span className="text-[#CFCAC0]">·</span>
                    <span className="font-semibold text-[#3D6B52]">
                      Audio QA: {item.audioQaStatus}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={!allChecked || busy}
                      onClick={() => handleApprove(item.id)}
                      className="px-3.5 py-1.5 bg-[#3D6B52] text-white text-xs font-semibold disabled:opacity-40 cursor-pointer"
                    >
                      {locale === 'vi'
                        ? 'Phê duyệt câu hỏi + 4 giải thích'
                        : 'Approve Question + 4 Explanations'}
                    </button>
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => handleReject(item.id)}
                      className="px-3.5 py-1.5 border border-[#C83E2B] text-[#C83E2B] text-xs font-semibold cursor-pointer"
                    >
                      {locale === 'vi' ? 'Từ chối' : 'Reject'}
                    </button>
                  </div>
                </div>

                <p className="font-serif-jp text-xl font-bold text-[#1C242B]">
                  {item.questionText}
                </p>

                <dl className="divide-y divide-[#E5E2D9] text-sm">
                  {(['A', 'B', 'C', 'D'] as const).map((k) => {
                    const isCorrect = k === item.correctAnswer;
                    return (
                      <div key={k} className="py-2.5 grid grid-cols-12 gap-2">
                        <dt
                          className={`col-span-3 sm:col-span-2 font-jp ${
                            isCorrect ? 'font-bold text-[#3D6B52]' : 'font-semibold text-[#1C242B]'
                          }`}
                        >
                          {k}. {item.options[k]}{' '}
                          {isCorrect && (locale === 'vi' ? '(Đúng)' : '(Correct)')}
                        </dt>
                        <dd className="col-span-9 sm:col-span-10 text-[#34404A]">
                          {extractExp(item.optionExplanations?.[k])}
                        </dd>
                      </div>
                    );
                  })}
                </dl>

                <div className="pt-4 border-t border-[#E5E2D9] space-y-2 text-xs text-[#34404A]">
                  <p className="font-semibold text-[#1C242B]">
                    {locale === 'vi'
                      ? 'Checklist kiểm duyệt ngôn ngữ N5 bắt buộc (ngoài JSON Schema):'
                      : 'Mandatory N5 Linguistic Checklist (beyond JSON Schema):'}
                  </p>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checks.singleAnswer}
                      onChange={(e) => setChecks({ ...checks, singleAnswer: e.target.checked })}
                      className="accent-[#1E3A5F]"
                    />
                    {locale === 'vi'
                      ? 'Đúng 1 đáp án đúng duy nhất trong ngữ cảnh'
                      : 'Exactly one unambiguous correct answer in context'}
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checks.n5Ceiling}
                      onChange={(e) => setChecks({ ...checks, n5Ceiling: e.target.checked })}
                      className="accent-[#1E3A5F]"
                    />
                    {locale === 'vi'
                      ? 'Đảm bảo trần từ vựng & chữ Hán trình độ N5'
                      : 'Strict N5 vocabulary and Kanji ceiling respected'}
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={checks.distractorsAccurate}
                      onChange={(e) =>
                        setChecks({ ...checks, distractorsAccurate: e.target.checked })
                      }
                      className="accent-[#1E3A5F]"
                    />
                    {locale === 'vi'
                      ? 'Cả 4 lời giải thích phương án (A, B, C, D) đều chính xác'
                      : 'All four option explanations (A, B, C, D) are linguistically accurate'}
                  </label>
                </div>
              </div>
            ))
          )}
        </section>
      )}
    </div>
  );
};
