import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

interface TurnstileWidgetProps {
  onVerify: (token: string) => void;
  onExpire?: () => void;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback: (token: string) => void;
          'expired-callback'?: () => void;
        }
      ) => string;
      remove?: (widgetId: string) => void;
    };
  }
}

export const TurnstileWidget: React.FC<TurnstileWidgetProps> = ({ onVerify, onExpire }) => {
  const { i18n } = useTranslation();
  const isVi = i18n.language !== 'en';
  const siteKey = import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [devVerified, setDevVerified] = useState(false);

  useEffect(() => {
    if (!siteKey) return;

    let widgetId: string | undefined;
    const renderWidget = () => {
      if (containerRef.current && window.turnstile) {
        widgetId = window.turnstile.render(containerRef.current, {
          sitekey: siteKey,
          theme: 'light',
          callback: (token) => onVerify(token),
          'expired-callback': () => onExpire?.(),
        });
      }
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const existingScript = document.querySelector<HTMLScriptElement>(
        'script[src^="https://challenges.cloudflare.com/turnstile/v0/api.js"]'
      );
      if (existingScript) {
        existingScript.addEventListener('load', renderWidget);
      } else {
        const script = document.createElement('script');
        script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
        script.async = true;
        script.defer = true;
        script.onload = renderWidget;
        document.head.appendChild(script);
      }
    }

    return () => {
      if (widgetId && window.turnstile?.remove) {
        window.turnstile.remove(widgetId);
      }
    };
  }, [siteKey, onVerify, onExpire]);

  if (!siteKey) {
    return (
      <div className="border border-[#D8D4C9] bg-[#F7F6F2] px-4 py-3 text-xs text-[#34404A] flex items-center justify-between gap-3">
        <div>
          <span className="font-semibold text-[#1C242B] block">
            {isVi
              ? 'Cloudflare Turnstile (Chế độ Dev cục bộ)'
              : 'Cloudflare Turnstile (Local Dev Mode)'}
          </span>
          <span className="text-[#5A6570]">
            {isVi
              ? 'Cấu hình VITE_TURNSTILE_SITE_KEY khi triển khai thật.'
              : 'Set VITE_TURNSTILE_SITE_KEY to enable live verification.'}
          </span>
        </div>
        <button
          type="button"
          disabled={devVerified}
          onClick={() => {
            setDevVerified(true);
            onVerify('dev-mock-turnstile-token');
          }}
          className={`px-3 py-1.5 border font-semibold shrink-0 cursor-pointer ${
            devVerified
              ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#3D6B52]'
              : 'border-[#1C242B] bg-white text-[#1C242B] hover:bg-[#1C242B] hover:text-white'
          }`}
        >
          {devVerified
            ? isVi
              ? 'Đã xác minh ✓'
              : 'Verified ✓'
            : isVi
            ? 'Xác minh (Dev)'
            : 'Verify (Dev)'}
        </button>
      </div>
    );
  }

  return <div ref={containerRef} className="min-h-[65px]" />;
};
