import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { TurnstileWidget } from '../components/common/TurnstileWidget';
import { apiFetch } from '../api/client';
import { Locale } from '../types/domain';
import { useLearningState } from '../context/LearningStateContext';

export const AuthPage: React.FC = () => {
  const { i18n } = useTranslation();
  const navigate = useNavigate();
  const { setAuthSession } = useLearningState();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captchaToken, setCaptchaToken] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    if (!captchaToken) {
      setErrorMessage(
        locale === 'vi'
          ? 'Vui lòng hoàn thành bước xác minh Turnstile trước khi tiếp tục.'
          : 'Please complete the Turnstile security check before continuing.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const endpoint = mode === 'login' ? '/auth/login' : '/auth/register';
      const payload =
        mode === 'login'
          ? { email, password, captchaToken }
          : {
              fullName,
              email,
              password,
              uiLocale: locale,
              timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Ho_Chi_Minh',
              captchaToken,
            };

      const res = await apiFetch<{
        success: boolean;
        message: string;
        data?: {
          accessToken: string;
          user: { email: string; fullName: string; role: string };
        };
      }>(endpoint, {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (res.data?.accessToken && res.data?.user) {
        setAuthSession(res.data.accessToken, res.data.user);
        setStatusMessage(res.message || 'Success');
        navigate('/');
        return;
      }
      setStatusMessage(res.message || 'Success');
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Backend not running yet — start Spring Boot on :8080 to authenticate.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white border border-[#1C242B] p-6 md:p-8 space-y-6">
      <div className="border-b border-[#E5E2D9] pb-4 flex items-baseline justify-between">
        <h1 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
          {mode === 'login'
            ? locale === 'vi'
              ? 'Đăng nhập'
              : 'Sign in'
            : locale === 'vi'
            ? 'Tạo tài khoản'
            : 'Create account'}
        </h1>
        <button
          type="button"
          onClick={() => {
            setMode(mode === 'login' ? 'register' : 'login');
            setErrorMessage(null);
            setStatusMessage(null);
          }}
          className="text-xs font-medium text-[#1E3A5F] underline underline-offset-4 cursor-pointer"
        >
          {mode === 'login'
            ? locale === 'vi'
              ? 'Chưa có tài khoản?'
              : 'Create an account'
            : locale === 'vi'
            ? 'Đã có tài khoản?'
            : 'Already have an account?'}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'register' && (
          <div className="space-y-1.5">
            <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#1C242B]">
              {locale === 'vi' ? 'Họ và tên' : 'Full name'}
            </label>
            <input
              id="auth-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3 py-2 border border-[#1C242B] bg-white text-sm focus:outline-none focus:border-[#1E3A5F]"
            />
          </div>
        )}

        <div className="space-y-1.5">
          <label htmlFor="auth-email" className="block text-xs font-semibold text-[#1C242B]">
            Email
          </label>
          <input
            id="auth-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-3 py-2 border border-[#1C242B] bg-white text-sm focus:outline-none focus:border-[#1E3A5F]"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="auth-password" className="block text-xs font-semibold text-[#1C242B]">
            {locale === 'vi' ? 'Mật khẩu (tối thiểu 8 ký tự)' : 'Password (min 8 chars)'}
          </label>
          <input
            id="auth-password"
            type="password"
            required
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-3 py-2 border border-[#1C242B] bg-white text-sm focus:outline-none focus:border-[#1E3A5F]"
          />
        </div>

        {/* Cloudflare Turnstile gate to block bot signups & automated scraping */}
        <TurnstileWidget
          onVerify={(token) => {
            setCaptchaToken(token);
            setErrorMessage(null);
          }}
          onExpire={() => setCaptchaToken('')}
        />

        {captchaToken && (
          <p className="text-xs text-[#3D6B52] font-medium">
            {locale === 'vi' ? 'Đã xác minh chống bot.' : 'Anti-bot check passed.'}
          </p>
        )}

        {errorMessage && (
          <p className="text-xs text-[#C83E2B] border-l-2 border-[#C83E2B] pl-3 py-1">
            {errorMessage}
          </p>
        )}

        {statusMessage && (
          <p className="text-xs text-[#3D6B52] border-l-2 border-[#3D6B52] pl-3 py-1">
            {statusMessage}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] disabled:opacity-40 cursor-pointer"
        >
          {mode === 'login'
            ? locale === 'vi'
              ? 'Đăng nhập'
              : 'Sign in'
            : locale === 'vi'
            ? 'Đăng ký tài khoản'
            : 'Register'}
        </button>

        <div className="pt-3 border-t border-[#E5E2D9] text-xs text-[#5A6570] space-y-1">
          <p className="font-semibold text-[#1C242B]">
            {locale === 'vi' ? 'Tài khoản seed sẵn (khi bật Backend + MySQL):' : 'Seeded dev accounts (when Backend + MySQL are running):'}
          </p>
          <p>
            Learner: <code>learner@nihongogo.local</code> / <code>password123</code>
          </p>
          <p>
            Admin: <code>admin@nihongogo.local</code> / <code>admin1234</code>
          </p>
        </div>
      </form>
    </div>
  );
};
