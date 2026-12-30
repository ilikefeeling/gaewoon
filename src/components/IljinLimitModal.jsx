import React, { useEffect, useState } from 'react';
import { X, Lock, Sparkles, Clock, Heart, ChevronRight } from 'lucide-react';
import { SITUATION_CHIPS } from '../utils/luck_logic';

const getTimeUntilMidnight = () => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diffSec = Math.max(0, Math.floor((midnight.getTime() - now.getTime()) / 1000));
    const hh = String(Math.floor(diffSec / 3600)).padStart(2, '0');
    const mm = String(Math.floor((diffSec % 3600) / 60)).padStart(2, '0');
    const ss = String(diffSec % 60).padStart(2, '0');
    return `${hh}:${mm}:${ss}`;
};

// 일진(하루 1장) 희소성 & 내일 재방문 후킹 팝업 모달
const IljinLimitModal = ({
    open,
    existingTalisman,
    situationId,
    isForOther,
    todayIljin,
    tomorrowIljin,
    onOpenStorage,
    onPickOtherTheme,
    onSwitchToOther,
    onClose,
}) => {
    const [countdown, setCountdown] = useState(getTimeUntilMidnight);

    useEffect(() => {
        if (!open) return undefined;
        setCountdown(getTimeUntilMidnight());
        const timer = setInterval(() => setCountdown(getTimeUntilMidnight()), 1000);
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => {
            clearInterval(timer);
            window.removeEventListener('keydown', handleEsc);
        };
    }, [open, onClose]);

    if (!open || !existingTalisman) return null;

    const currentChip = SITUATION_CHIPS.find((c) => c.id === situationId) || SITUATION_CHIPS[0];
    const otherChips = SITUATION_CHIPS.filter((c) => c.id !== situationId);

    return (
        <div
            className="fixed inset-0 z-50 bg-hanji-ink/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
            style={{ overscrollBehavior: 'contain' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="iljin-limit-modal-title"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="w-full max-w-md max-h-[92vh] overflow-y-auto custom-scroll bg-hanji-surface rounded-t-[30px] sm:rounded-[30px] p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-hanji-lg border border-hanji-border animate-slide-up space-y-5 relative">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="일진 안내 모달 닫기"
                    className="absolute top-4 right-4 p-2 rounded-full text-hanji-muted hover:bg-hanji-warm hover:text-hanji-ink transition-colors"
                >
                    <X className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* 상단 희소성 각인 헤더 */}
                <div className="flex items-start gap-3.5 pt-1 pr-7">
                    <div
                        className="w-14 h-20 rounded-2xl border flex flex-col items-center justify-center shrink-0 shadow-hanji-card"
                        style={{ background: currentChip.cardGradient, borderColor: currentChip.cardBorder }}
                    >
                        <span className="font-serif font-bold text-xl" style={{ color: currentChip.cardInk }}>
                            {currentChip.hanja}
                        </span>
                        <span className="text-[10px] font-bold mt-1" style={{ color: currentChip.cardSub }}>
                            각인 완료
                        </span>
                    </div>

                    <div className="space-y-1.5 min-w-0">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-hanji-celadon-soft text-hanji-celadon text-[11px] font-bold">
                            <Sparkles className="w-3 h-3" aria-hidden="true" />
                            1일 1고유 도안 · 중복 불가
                        </span>
                        <h3 id="iljin-limit-modal-title" className="font-serif text-lg sm:text-xl font-bold text-hanji-ink leading-snug break-keep">
                            오늘 {todayIljin.nameKr}({todayIljin.hanja})의 기운이<br />이미 당신만의 번호로 각인되었습니다
                        </h3>
                        <p className="text-[11px] font-bold text-hanji-celadon tabular-nums">
                            [{currentChip.headline}] · {existingTalisman.serial}
                        </p>
                    </div>
                </div>

                {/* 핵심 철학 + 내일 새 일진 카운트다운 후킹 카드 */}
                <div className="rounded-2xl bg-gradient-to-br from-[#FFF7F6] via-[#FDF2F3] to-[#F9E7EA] border border-hanji-celadon/25 p-4 space-y-3">
                    <p className="text-xs text-hanji-ink/90 leading-relaxed break-keep">
                        같은 날 같은 기운을 중복 발행하지 않을 때, <strong>144만 종 중 단 하나의 고유 효능</strong>이 온전히 지켜집니다.
                        자정이 지나 <strong>내일 {tomorrowIljin.nameKr}({tomorrowIljin.hanja})</strong>이 열리면, 오늘과는 전혀 다른 새 기운의 부적을 받으실 수 있습니다.
                    </p>

                    <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/85 border border-hanji-celadon/20">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-hanji-ink">
                            <Clock className="w-3.5 h-3.5 text-hanji-celadon shrink-0" aria-hidden="true" />
                            <span>내일 {tomorrowIljin.nameKr} 열림까지</span>
                        </div>
                        <span
                            data-testid="iljin-countdown"
                            className="font-mono text-sm font-bold text-hanji-celadon tracking-wider tabular-nums"
                        >
                            {countdown}
                        </span>
                    </div>
                </div>

                {/* 1차 CTA: 보관함에서 오늘 부적 확인 */}
                <button
                    type="button"
                    data-testid="iljin-modal-go-storage"
                    onClick={() => {
                        onClose();
                        onOpenStorage();
                    }}
                    className="w-full py-3.5 px-5 rounded-2xl sunrise-cta text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-hanji-card transition-transform active:scale-[0.98]"
                >
                    <Lock className="w-4 h-4" aria-hidden="true" />
                    <span>내 비밀 보관함에서 오늘 부적 확인하기</span>
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {/* 2차 후킹 전환: 지금 바로 받을 수 있는 다른 기운 + 소중한 사람 선물 */}
                <div className="pt-1 border-t border-hanji-border/70 space-y-2.5">
                    <p className="text-[11px] font-bold text-hanji-muted">
                        기다리지 않고 지금 바로 열 수 있는 다른 기운
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                        {otherChips.map((chip) => (
                            <button
                                key={chip.id}
                                type="button"
                                onClick={() => {
                                    onPickOtherTheme?.(chip.id);
                                    onClose();
                                }}
                                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-hanji-bg hover:bg-hanji-warm border border-hanji-border text-xs font-bold text-hanji-ink transition-colors"
                            >
                                <span className="flex items-center gap-1.5">
                                    <span className="font-serif text-hanji-celadon">{chip.hanja}</span>
                                    <span>{chip.label}</span>
                                </span>
                                <ChevronRight className="w-3.5 h-3.5 text-hanji-muted" aria-hidden="true" />
                            </button>
                        ))}
                    </div>

                    {!isForOther && onSwitchToOther && (
                        <button
                            type="button"
                            onClick={() => {
                                onSwitchToOther();
                                onClose();
                            }}
                            className="w-full py-2.5 px-4 rounded-xl bg-hanji-celadon-soft/70 hover:bg-hanji-celadon-soft border border-hanji-celadon/25 text-xs font-bold text-hanji-celadon flex items-center justify-center gap-1.5 transition-colors"
                        >
                            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>소중한 사람(부부·아이·부모님·친구) 부적 만들어주기</span>
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default IljinLimitModal;
