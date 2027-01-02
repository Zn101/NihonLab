import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Locale, LocalizedText } from '../../types/domain';
import { speakJapanese } from '../../utils/japaneseAudio';
import { useLearningState } from '../../context/LearningStateContext';

interface MenuItem {
  id: string;
  jp: string;
  kana: string;
  priceYen: number;
  label: LocalizedText;
}

const CAFE_MENU: MenuItem[] = [
  { id: 'coffee', jp: 'コーヒー', kana: 'コーヒー', priceYen: 300, label: { vi: 'Cà phê nóng', en: 'Hot Coffee' } },
  { id: 'iced', jp: 'アイスコーヒー', kana: 'アイスコーヒー', priceYen: 400, label: { vi: 'Cà phê đá', en: 'Iced Coffee' } },
  { id: 'tea', jp: 'おちゃ', kana: 'おちゃ', priceYen: 200, label: { vi: 'Trà xanh', en: 'Green Tea' } },
  { id: 'water', jp: 'みず', kana: 'みず', priceYen: 100, label: { vi: 'Nước lọc', en: 'Water' } },
  { id: 'bread', jp: 'パン', kana: 'パン', priceYen: 200, label: { vi: 'Bánh mì', en: 'Bread' } },
  { id: 'cake', jp: 'ケーキ', kana: 'ケーキ', priceYen: 500, label: { vi: 'Bánh ngọt', en: 'Cake' } },
];

interface CustomerOrder {
  customer: string;
  lineJp: string;
  items: Record<string, number>;
  hint: LocalizedText;
}

const ORDERS: CustomerOrder[] = [
  {
    customer: 'リンさん',
    lineJp: 'アイスコーヒーを ひとつ ください。',
    items: { iced: 1 },
    hint: { vi: 'アイスコーヒー (cà phê đá) × ひとつ (1)', en: 'Iced Coffee × ひとつ (1)' },
  },
  {
    customer: 'さとうさん',
    lineJp: 'コーヒーを ひとつ と パンを ひとつ ください。',
    items: { coffee: 1, bread: 1 },
    hint: { vi: 'コーヒー (1) + パン (1)', en: 'Hot Coffee (1) + Bread (1)' },
  },
  {
    customer: 'やまださん',
    lineJp: 'おちゃを ふたつ ください。',
    items: { tea: 2 },
    hint: { vi: 'おちゃ (trà xanh) × ふたつ (2)', en: 'Green Tea × ふたつ (2)' },
  },
  {
    customer: 'たなか先生',
    lineJp: 'コーヒーを ふたつ と ケーキを ひとつ ください。',
    items: { coffee: 2, cake: 1 },
    hint: { vi: 'コーヒー × ふたつ (2) + ケーキ × ひとつ (1)', en: 'Hot Coffee (2) + Cake (1)' },
  },
  {
    customer: 'ミンさん',
    lineJp: 'みずを ひとつ と パンを ふたつ ください。',
    items: { water: 1, bread: 2 },
    hint: { vi: 'みず (nước lọc) × 1 + パン (bánh mì) × ふたつ (2)', en: 'Water (1) + Bread (2)' },
  },
  {
    customer: 'マイさん',
    lineJp: 'アイスコーヒーを ふたつ と ケーキを ふたつ ください。',
    items: { iced: 2, cake: 2 },
    hint: { vi: 'アイスコーヒー × 2 + ケーキ × 2', en: 'Iced Coffee (2) + Cake (2)' },
  },
  {
    customer: 'けんちゃん',
    lineJp: 'ケーキを ひとつ と みずを ひとつ ください。',
    items: { cake: 1, water: 1 },
    hint: { vi: 'ケーキ (1) + みず (1)', en: 'Cake (1) + Water (1)' },
  },
];

export const TokyoCafeRush: React.FC = () => {
  const { i18n } = useTranslation();
  const locale: Locale = i18n.language === 'en' ? 'en' : 'vi';
  const { completeStudyActivity } = useLearningState();

  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [orderIdx, setOrderIdx] = useState(0);
  const [tray, setTray] = useState<Record<string, number>>({});
  const [servedCount, setServedCount] = useState(0);
  const [revenueYen, setRevenueYen] = useState(0);
  const [bestServed, setBestServed] = useState<number>(() =>
    parseInt(localStorage.getItem('ng_cafe_best') || '0', 10)
  );
  const [listeningOnly, setListeningOnly] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const currentOrder = ORDERS[orderIdx % ORDERS.length];

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          setRunning(false);
          setFinished(true);
          completeStudyActivity();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const startShift = () => {
    setRunning(true);
    setFinished(false);
    setSecondsLeft(60);
    setOrderIdx(0);
    setTray({});
    setServedCount(0);
    setRevenueYen(0);
    setFeedback(null);
    speakJapanese(ORDERS[0].lineJp);
  };

  const addToTray = (item: MenuItem) => {
    if (!running) return;
    setTray((prev) => ({ ...prev, [item.id]: (prev[item.id] || 0) + 1 }));
    speakJapanese(item.kana);
  };

  const removeOneFromTray = (itemId: string) => {
    if (!running) return;
    setTray((prev) => {
      const nextCount = (prev[itemId] || 0) - 1;
      const copy = { ...prev };
      if (nextCount <= 0) delete copy[itemId];
      else copy[itemId] = nextCount;
      return copy;
    });
  };

  const trayTotalYen = Object.entries(tray).reduce((sum, [id, qty]) => {
    const item = CAFE_MENU.find((m) => m.id === id);
    return sum + (item ? item.priceYen * qty : 0);
  }, 0);

  const trayEntries = Object.entries(tray).filter(([, qty]) => qty > 0);

  const handleServe = () => {
    if (!running) return;
    const expectedKeys = Object.keys(currentOrder.items);
    const trayKeys = Object.keys(tray).filter((k) => tray[k] > 0);
    const isMatch =
      expectedKeys.length === trayKeys.length &&
      expectedKeys.every((k) => tray[k] === currentOrder.items[k]);

    if (isMatch) {
      const nextServed = servedCount + 1;
      setServedCount(nextServed);
      setRevenueYen((y) => y + trayTotalYen);
      if (nextServed > bestServed) {
        setBestServed(nextServed);
        localStorage.setItem('ng_cafe_best', String(nextServed));
      }
      setFeedback({
        ok: true,
        text:
          locale === 'vi'
            ? `ありがとう！(${trayTotalYen}円) — Khách rất hài lòng!`
            : `ありがとう！(${trayTotalYen}円) — Exact order served!`,
      });
      setTray({});
      const nextIdx = orderIdx + 1;
      setOrderIdx(nextIdx);
      speakJapanese(ORDERS[nextIdx % ORDERS.length].lineJp);
    } else {
      setFeedback({
        ok: false,
        text:
          locale === 'vi'
            ? `Chưa đúng đơn! Gợi ý: ${currentOrder.hint.vi}`
            : `Order mismatch! Hint: ${currentOrder.hint.en}`,
      });
      speakJapanese(currentOrder.lineJp);
    }
  };

  return (
    <div className="bg-white border border-[#1C242B] p-6 space-y-6">
      {/* Shift Status Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E2D9] pb-4 text-xs">
        <div className="flex items-center gap-4">
          <span className="font-mono text-base font-bold text-[#1C242B]">{secondsLeft}s</span>
          <span>
            {locale === 'vi' ? 'Đơn xong:' : 'Served:'}{' '}
            <strong className="text-[#1E3A5F]">{servedCount}</strong>
          </span>
          <span>
            {locale === 'vi' ? 'Doanh thu:' : 'Sales:'}{' '}
            <strong className="text-[#3D6B52]">{revenueYen}円</strong>
          </span>
          <span>
            {locale === 'vi' ? 'Kỷ lục:' : 'Best:'}{' '}
            <strong className="text-[#1C242B]">{bestServed}</strong>
          </span>
        </div>

        <label className="flex items-center gap-2 text-[#5A6570] cursor-pointer">
          <input
            type="checkbox"
            checked={listeningOnly}
            onChange={(e) => setListeningOnly(e.target.checked)}
            className="accent-[#1E3A5F]"
          />
          {locale === 'vi' ? 'Chế độ chỉ nghe (ẩn chữ)' : 'Listening-only mode (hide text)'}
        </label>
      </div>

      {!running && !finished ? (
        <div className="py-6 text-center space-y-4">
          <h2 className="font-serif-jp text-2xl font-bold text-[#1C242B]">
            {locale === 'vi' ? 'Quán Cà Phê Tokyo · Ca làm 60 giây' : 'Tokyo Café Rush · 60s Shift'}
          </h2>
          <p className="text-sm text-[#5A6570] max-w-lg mx-auto">
            {locale === 'vi'
              ? 'Nghe khách gọi món bằng tiếng Nhật (ひとつ = 1, ふたつ = 2), bấm chọn đúng đồ lên khay rồi phục vụ trước khi hết giờ!'
              : 'Listen to Japanese customer orders (ひとつ = 1, ふたつ = 2), build the exact tray from the menu, and serve before the 60s shift ends!'}
          </p>
          <button
            type="button"
            onClick={startShift}
            className="px-6 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
          >
            {locale === 'vi' ? 'Mở cửa quán (60 giây)' : 'Open Café Shift (60s)'}
          </button>
        </div>
      ) : finished ? (
        <div className="py-6 text-center space-y-4">
          <div className="inline-block border-2 border-[#C83E2B] text-[#C83E2B] px-3 py-1 font-serif-jp font-bold text-sm">
            満員御礼
          </div>
          <h2 className="font-serif-jp text-2xl font-bold text-[#3D6B52]">
            {locale === 'vi'
              ? `Hết ca! Phục vụ ${servedCount} khách · Doanh thu ${revenueYen}円`
              : `Shift Complete! Served ${servedCount} orders · ${revenueYen}円 revenue`}
          </h2>
          <p className="text-xs text-[#5A6570]">
            {locale === 'vi'
              ? 'Đã ghi nhận hoạt động hôm nay vào chuỗi ngày học & sổ đóng dấu Hanko.'
              : 'Logged toward your Daily Streak and Hanko Stamp Book.'}
          </p>
          <button
            type="button"
            onClick={startShift}
            className="px-5 py-2.5 bg-[#1E3A5F] text-white text-sm font-semibold hover:bg-[#162C49] cursor-pointer"
          >
            {locale === 'vi' ? 'Chơi ca mới (60 giây)' : 'Start Another Shift (60s)'}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {/* Customer Order Counter */}
          <div className="border-l-2 border-[#C83E2B] bg-[#F7F6F2] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#1E3A5F]">{currentOrder.customer}</span>
              {listeningOnly ? (
                <p className="text-sm italic text-[#5A6570]">
                  {locale === 'vi'
                    ? '(Đang ẩn chữ — bấm "Nghe lại đơn" để nghe khách gọi món)'
                    : '(Text hidden — click "Replay Order" to listen)'}
                </p>
              ) : (
                <p className="font-serif-jp text-xl font-bold text-[#1C242B]">
                  {currentOrder.lineJp}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => speakJapanese(currentOrder.lineJp)}
              className="px-3.5 py-2 border border-[#1E3A5F] bg-white text-[#1E3A5F] text-xs font-semibold hover:bg-[#1E3A5F] hover:text-white cursor-pointer shrink-0"
            >
              {locale === 'vi' ? 'Nghe lại đơn' : 'Replay Order'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
            {/* Menu Board (7 cols) */}
            <div className="md:col-span-7 space-y-2">
              <p className="text-xs text-[#5A6570]">
                {locale === 'vi'
                  ? 'Bấm món để đặt lên khay (ひとつ = 1, ふたつ = 2):'
                  : 'Tap items to place on tray (ひとつ = 1, ふたつ = 2):'}
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {CAFE_MENU.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => addToTray(item)}
                    className="p-3 border border-[#1C242B] bg-white hover:bg-[#F7F6F2] text-left cursor-pointer"
                  >
                    <div className="font-jp font-bold text-sm text-[#1C242B]">{item.jp}</div>
                    <div className="text-xs text-[#5A6570]">{item.label[locale]}</div>
                    <div className="text-xs font-mono font-semibold text-[#1E3A5F] mt-1">
                      {item.priceYen}円
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Serving Tray & Register (5 cols) */}
            <div className="md:col-span-5 border border-[#D8D4C9] bg-[#F7F6F2] p-4 space-y-4">
              <div className="flex items-center justify-between text-xs border-b border-[#D8D4C9] pb-2">
                <span className="font-semibold text-[#1C242B]">
                  {locale === 'vi' ? 'Khay phục vụ' : 'Serving Tray'}
                </span>
                <span className="font-mono font-bold text-[#1E3A5F]">{trayTotalYen}円</span>
              </div>

              {trayEntries.length === 0 ? (
                <p className="text-xs text-[#8C969E] py-4 text-center">
                  {locale === 'vi' ? 'Chưa có món nào trên khay' : 'Tray is empty'}
                </p>
              ) : (
                <ul className="divide-y divide-[#E5E2D9] text-sm">
                  {trayEntries.map(([id, qty]) => {
                    const item = CAFE_MENU.find((m) => m.id === id)!;
                    return (
                      <li key={id} className="py-1.5 flex items-center justify-between gap-2">
                        <span className="font-jp text-[#1C242B]">
                          {item.jp} × <strong>{qty}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={() => removeOneFromTray(id)}
                          className="text-xs text-[#C83E2B] underline underline-offset-2 cursor-pointer"
                        >
                          -1
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  disabled={trayEntries.length === 0}
                  onClick={handleServe}
                  className="flex-1 py-2.5 bg-[#3D6B52] text-white text-xs font-semibold hover:bg-[#2F5440] disabled:opacity-40 cursor-pointer"
                >
                  {locale === 'vi' ? 'Phục vụ khách!' : 'Serve Order!'}
                </button>
                <button
                  type="button"
                  onClick={() => setTray({})}
                  className="px-3 py-2.5 border border-[#CFCAC0] bg-white text-xs text-[#5A6570] hover:text-[#1C242B] cursor-pointer"
                >
                  {locale === 'vi' ? 'Xóa' : 'Clear'}
                </button>
              </div>
            </div>
          </div>

          {feedback && (
            <div
              className={`px-4 py-2.5 text-sm border-l-2 ${
                feedback.ok
                  ? 'border-[#3D6B52] bg-[#EFF5F1] text-[#244332]'
                  : 'border-[#C83E2B] bg-[#FDF1EF] text-[#8F281A]'
              }`}
            >
              {feedback.text}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
