import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Lock, Eye, ShieldCheck, RefreshCw, Check, Fingerprint, Send, Mail, X, Copy } from 'lucide-react';
import { SITUATION_CHIPS, getTodayIljin, getFermentationStage } from '../utils/luck_logic';
import { renderTalismanToCanvas } from '../utils/talismanEngine';
import { getBankConfig, syncBankConfigFromCloud, createPhysicalOrder } from '../utils/orderStore';
import { trackEvent } from '../utils/seoAnalytics';
import { Bridge } from '../utils/bridge';

export const ChargeRitual = ({ situationId, sajuProfile, onComplete, onCancel }) => {
    const [progress, setProgress] = useState(0);
    const [isHolding, setIsHolding] = useState(false);
    const timerRef = useRef(null);
    const completeTimerRef = useRef(null);
    const completedRef = useRef(false);

    const chip = SITUATION_CHIPS.find((c) => c.id === situationId) || SITUATION_CHIPS[0];
    const iljin = getTodayIljin();

    const finishCharge = () => {
        if (completedRef.current) return;
        completedRef.current = true;
        clearInterval(timerRef.current);
        setProgress(100);
        Bridge.vibrate(80);
        completeTimerRef.current = setTimeout(() => onComplete(), 300);
    };

    const startHold = () => {
        if (completedRef.current) return;
        setIsHolding(true);
        Bridge.vibrate(25);
        clearInterval(timerRef.current);
        timerRef.current = setInterval(() => {
            setProgress((prev) => {
                const next = prev + 4;
                if (next >= 100) {
                    finishCharge();
                    return 100;
                }
                return next;
            });
        }, 65);
    };

    const stopHold = () => {
        if (completedRef.current) return;
        setIsHolding(false);
        clearInterval(timerRef.current);
    };

    useEffect(() => () => {
        clearInterval(timerRef.current);
        clearTimeout(completeTimerRef.current);
    }, []);

    const statusCopy = progress < 35
        ? sajuProfile
            ? `${sajuProfile.name} 님(${sajuProfile.genderLabel} · ${sajuProfile.dayPillarKr}) 사주 판독 중…`
            : `${iljin.nameKr}(${iljin.hanja})의 고요한 기운을 모으고 있습니다…`
        : progress < 80
            ? sajuProfile
                ? `부족한 ${sajuProfile.missingElement} 기운을 채워 비밀 봉투에 담는 중입니다…`
                : '외부 시선을 차단하고 비밀 봉투에 담는 중입니다…'
            : '비밀 간직이 곧 완성됩니다.';

    return (
        <div className="min-h-screen bg-hanji-bg hanji-texture text-hanji-ink flex flex-col safe-area-p">
            <header className="max-w-md w-full mx-auto flex items-center justify-between py-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-hanji-muted hover:text-hanji-ink transition-colors px-2 py-1.5 rounded-lg"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>돌아가기</span>
                </button>
                <span className="text-xs font-serif font-bold text-hanji-celadon px-3 py-1 rounded-full bg-hanji-surface border border-hanji-border">
                    {chip.label}
                </span>
            </header>

            <main className="flex-1 max-w-md w-full mx-auto flex flex-col items-center justify-center text-center space-y-8 py-6 animate-fade-in">
                <div className="space-y-2">
                    <div className="text-xs font-bold text-hanji-celadon">PRIVATE KEEPING · 조용한 간직 의식</div>
                    <h2 className="font-serif text-2xl sm:text-3xl font-bold text-hanji-ink text-balance leading-snug">
                        잠시 숨을 고르고<br />버튼을 꾹 눌러 간직하세요
                    </h2>
                    <p className="text-sm text-hanji-muted" role="status" aria-live="polite">
                        {statusCopy}
                    </p>
                </div>

                {/* 원형 딥 청자 봉인 버튼 */}
                <div className="relative w-48 h-48 flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 120 120" aria-hidden="true">
                        <circle cx="60" cy="60" r="52" fill="none" stroke="#F1E2DD" strokeWidth="6" />
                        <circle
                            cx="60"
                            cy="60"
                            r="52"
                            fill="none"
                            stroke="#C85A6B"
                            strokeWidth="6"
                            strokeLinecap="round"
                            strokeDasharray={326.7}
                            strokeDashoffset={326.7 - (326.7 * progress) / 100}
                            className="transition-[stroke-dashoffset] duration-75"
                        />
                    </svg>

                    <button
                        type="button"
                        onContextMenu={(e) => e.preventDefault()}
                        onPointerDown={startHold}
                        onPointerUp={stopHold}
                        onPointerLeave={stopHold}
                        onPointerCancel={stopHold}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                finishCharge();
                            }
                        }}
                        className={`w-36 h-36 rounded-full flex flex-col items-center justify-center gap-1.5 select-none shadow-hanji-lg transition-transform ${
                            isHolding ? 'scale-95 bg-hanji-cinnabar text-hanji-bg' : 'bg-hanji-celadon text-hanji-bg hover:bg-hanji-celadon-dark'
                        }`}
                    >
                        <Fingerprint className="w-9 h-9 text-hanji-brass" aria-hidden="true" />
                        <span className="text-sm font-bold tabular-nums">{progress}%</span>
                        <span className="text-[11px] opacity-85">{isHolding ? '담는 중…' : '꾹 누르기'}</span>
                    </button>
                </div>

                <button
                    type="button"
                    onClick={finishCharge}
                    className="text-xs font-semibold text-hanji-muted underline underline-offset-4 hover:text-hanji-celadon transition-colors"
                >
                    바로 간직 마치기
                </button>
            </main>
        </div>
    );
};

export const TalismanReveal = ({
    talisman,
    isLoggedIn,
    onRequestOwnership,
    onReroll,
    onBackHome,
    onStartReplyGift,
    onShowToast,
}) => {
    const canvasRef = useRef(null);
    const [dataUrl, setDataUrl] = useState('');
    const [isPeeking, setIsPeeking] = useState(false);
    const [hasPeekedOnce, setHasPeekedOnce] = useState(false);
    const [showMailModal, setShowMailModal] = useState(false);
    const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
    const [orderError, setOrderError] = useState('');
    const [bankConfig, setBankConfig] = useState(getBankConfig);
    const [completedOrder, setCompletedOrder] = useState(null);
    const [mailForm, setMailForm] = useState({
        receiver: talisman.recipientName || talisman.sajuProfile?.name || '',
        depositorName: talisman.sajuProfile?.name || talisman.recipientName || '',
        phone: '',
        address: '',
        cashReceiptType: 'none',
        cashReceiptValue: '',
    });
    const [privacyAgreed, setPrivacyAgreed] = useState(false);
    const [refundAgreed, setRefundAgreed] = useState(false);
    const [openConsentDetail, setOpenConsentDetail] = useState(null);

    useEffect(() => {
        syncBankConfigFromCloud().then(setBankConfig);
        const onBankUpdate = () => setBankConfig(getBankConfig());
        window.addEventListener('bankConfigUpdated', onBankUpdate);
        return () => window.removeEventListener('bankConfigUpdated', onBankUpdate);
    }, []);

    const closeMailModal = () => {
        setShowMailModal(false);
        setCompletedOrder(null);
        setPrivacyAgreed(false);
        setRefundAgreed(false);
        setOpenConsentDetail(null);
        setOrderError('');
    };

    useEffect(() => {
        if (!showMailModal) return undefined;
        const onEsc = (e) => {
            if (e.key === 'Escape') closeMailModal();
        };
        window.addEventListener('keydown', onEsc);
        return () => window.removeEventListener('keydown', onEsc);
    }, [showMailModal]);

    const hasBankAccount = Boolean(bankConfig.bankName && bankConfig.accountNumber);

    const handleCopyBankAccount = async () => {
        if (!hasBankAccount || !navigator.clipboard) return;
        await navigator.clipboard.writeText(`${bankConfig.bankName} ${bankConfig.accountNumber} (${bankConfig.accountHolder})`);
        if (onShowToast) onShowToast('입금 계좌번호가 복사되었습니다.');
    };

    const chip = SITUATION_CHIPS.find((c) => c.id === talisman.situationId) || SITUATION_CHIPS[0];
    const iljin = getTodayIljin();
    const ferm = getFermentationStage(talisman.peekDays || 1);
    const isReceivedGift = Boolean(talisman.isReceivedGift);
    const isForOther = Boolean(talisman.recipientName) && !isReceivedGift;

    useEffect(() => {
        const url = renderTalismanToCanvas(canvasRef.current, {
            situationId: talisman.situationId,
            keyword: talisman.keyword,
            recipientName: talisman.recipientName || '',
            sajuProfile: talisman.sajuProfile || null,
            serial: talisman.serial,
            isForOther,
            designCode: talisman.designCode || null,
        });
        if (url) setDataUrl(url);
    }, [talisman, isForOther]);

    const handleSendSealedGift = async () => {
        const params = new URLSearchParams({
            sealed: talisman.situationId,
            to: talisman.recipientName || '',
            vow: talisman.keyword || '',
        });
        const url = `${window.location.origin}/?${params.toString()}`;
        const shareText = `[THE 덕 · Thethek] ${talisman.recipientName ? `${talisman.recipientName} 님을 위해` : '당신을 위해'} 조용히 간직한 마음이 도착했습니다.\n남에게 보이지 않게 혼자 꾹 눌러 확인해 보세요.\n${url}`;
        try {
            if (navigator.share) {
                await navigator.share({ title: 'THE 덕 (Thethek) — 비밀 간직 선물', text: shareText, url });
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(shareText);
                if (onShowToast) onShowToast('비밀 선물 링크가 복사되었습니다. 카톡으로 조용히 전해 보세요.');
            }
        } catch {
            // Cancelled
        }
    };

    const startPeek = () => {
        setIsPeeking(true);
        setHasPeekedOnce(true);
        Bridge.vibrate(20);
    };

    const stopPeek = () => {
        setIsPeeking(false);
    };

    return (
        <div className="min-h-screen bg-hanji-bg hanji-texture text-hanji-ink safe-area-p pb-16">
            <header className="max-w-3xl mx-auto flex items-center justify-between py-3 mb-4">
                <button
                    type="button"
                    onClick={onBackHome}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-hanji-muted hover:text-hanji-ink transition-colors px-2 py-1.5 rounded-lg"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>홈으로</span>
                </button>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-hanji-celadon-soft text-hanji-celadon text-xs font-bold">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    <span>순수 비공개 간직됨</span>
                </span>
            </header>

            <main className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-7 items-start animate-slide-up">
                {/* 좌측: 기본 봉인 상태 → 꾹 눌러 나만 확인하기 (손 떼면 즉시 재봉인) */}
                <div className="md:col-span-5 flex flex-col items-center space-y-4">
                    <div
                        role="button"
                        tabIndex={0}
                        aria-label="간직된 내 부적, 꾹 누르고 있으면 나만 확인할 수 있고 손을 떼면 즉시 다시 닫힙니다"
                        onContextMenu={(e) => e.preventDefault()}
                        onPointerDown={startPeek}
                        onPointerUp={stopPeek}
                        onPointerLeave={stopPeek}
                        onPointerCancel={stopPeek}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                setIsPeeking((v) => !v);
                                setHasPeekedOnce(true);
                            }
                        }}
                        className="relative w-[240px] sm:w-[260px] aspect-[2/3] rounded-[24px] overflow-hidden border border-hanji-border shadow-hanji-lg select-none cursor-pointer bg-hanji-warm"
                    >
                        <canvas
                            ref={canvasRef}
                            className={`w-full h-full object-cover block transition-[opacity,transform,filter] duration-300 ${
                                isPeeking ? 'opacity-100 scale-100 blur-0' : 'opacity-15 scale-[1.03] blur-md'
                            }`}
                        />

                        {/* 기본 비공개 커버 */}
                        <div
                            className={`absolute inset-0 flex flex-col items-center justify-between p-6 transition-opacity duration-200 ${
                                isPeeking ? 'opacity-0 pointer-events-none' : 'opacity-100'
                            }`}
                            style={{
                                background: 'linear-gradient(165deg, rgba(255,253,252,0.97) 0%, rgba(253,240,242,0.96) 55%, rgba(250,226,230,0.97) 100%)',
                            }}
                        >
                            <div className="w-full flex items-center justify-between text-[11px] font-serif text-hanji-muted">
                                <span>간직 완료</span>
                                <span className="tabular-nums">{talisman.serial}</span>
                            </div>

                            <div className="flex flex-col items-center space-y-3">
                                <div className="w-16 h-16 rounded-2xl bg-hanji-cinnabar text-hanji-bg flex flex-col items-center justify-center shadow-hanji border border-hanji-brass/40">
                                    <span className="font-serif font-bold text-2xl leading-none">{chip.hanja}</span>
                                    <span className="text-[9px] tracking-widest mt-1 opacity-85">비공개</span>
                                </div>
                                <div className="text-center">
                                    {isForOther && (
                                        <div className="text-xs font-bold text-hanji-celadon mb-0.5">
                                            {talisman.recipientName} 님을 위한
                                        </div>
                                    )}
                                    <div className="font-serif font-bold text-base text-hanji-ink">{chip.headline}</div>
                                    <div className="text-xs text-hanji-muted mt-1">남에게 노출되지 않습니다</div>
                                </div>
                            </div>

                            <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-hanji-celadon text-white text-xs font-bold shadow-hanji-card">
                                <Eye className="w-3.5 h-3.5 text-hanji-brass" aria-hidden="true" />
                                <span>꾹 눌러 나만 확인하기</span>
                            </div>
                        </div>
                    </div>

                    <p className="text-xs text-hanji-muted font-medium text-center">
                        {isPeeking
                            ? '손을 떼면 0.3초 만에 다시 안전하게 닫힙니다'
                            : hasPeekedOnce
                                ? '안전하게 다시 닫혔습니다'
                                : '위 봉투를 꾹 누르고 있는 동안에만 나만 확인할 수 있습니다'}
                    </p>
                </div>

                {/* 우측: 비공개 발효 게이지 + 심적 안정 문구 + 비밀 보관함 영구 봉인 CTA */}
                <div className="md:col-span-7 space-y-5">
                    {/* 발효(숙성) 상태 카드 */}
                    <div className="rounded-[24px] bg-hanji-surface border border-hanji-border p-6 shadow-hanji-card space-y-4">
                        <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-1 rounded-full bg-hanji-brass-soft text-hanji-ink text-xs font-bold">
                                발효 {ferm.day}일차 · {ferm.label}
                            </span>
                            <span className="text-xs font-medium text-hanji-muted tabular-nums">
                                {iljin.dateLabel} · {iljin.nameKr}({iljin.hanja})
                            </span>
                        </div>

                        <div className="w-full h-1.5 rounded-full bg-hanji-warm overflow-hidden">
                            <div
                                className="h-full rounded-full bg-hanji-celadon transition-[width] duration-500"
                                style={{ width: `${ferm.percent}%` }}
                            />
                        </div>

                        <div>
                            <h2 className="font-serif text-xl sm:text-2xl font-bold text-hanji-ink">{talisman.mission.title}</h2>
                            <p className="text-sm text-hanji-muted mt-1.5 leading-relaxed">“{talisman.mission.reasoning}”</p>
                        </div>

                        <div className="space-y-2.5 pt-1">
                            {talisman.sajuProfile && (
                                <div className="p-3.5 rounded-2xl bg-hanji-celadon-soft/75 border border-hanji-celadon/20 space-y-1">
                                    <div className="flex items-center justify-between text-[11px] font-bold text-hanji-celadon">
                                        <span>
                                            {talisman.sajuProfile.name} 님 ({talisman.sajuProfile.genderLabel} · {talisman.sajuProfile.dayPillarKr})
                                        </span>
                                        <span>{talisman.sajuProfile.missingElement} 보완</span>
                                    </div>
                                    {talisman.designCode && (
                                        <div className="text-[11px] font-semibold text-hanji-muted tabular-nums">
                                            144만 가지 사주·일진 조합 중 <strong className="text-hanji-ink">{talisman.designCode.label}</strong> ·{' '}
                                            {talisman.issuedIljin ? `오늘 ${talisman.issuedIljin.nameKr}(${talisman.issuedIljin.hanja}) 한정 1장` : '오늘 일진 한정 1장'}
                                        </div>
                                    )}
                                    <p className="text-xs font-medium text-hanji-ink leading-relaxed">
                                        {talisman.sajuProfile.missingAdvice}
                                        {talisman.nextIljin && (
                                            <span className="block text-[11px] text-hanji-celadon font-semibold mt-1">
                                                내일 새 일진 {talisman.nextIljin.nameKr}({talisman.nextIljin.hanja} · 00:00)에 새로운 기운의 부적이 열립니다.
                                            </span>
                                        )}
                                    </p>
                                </div>
                            )}
                            <div className="p-3.5 rounded-2xl bg-hanji-bg border border-hanji-border">
                                <div className="text-[11px] font-bold text-hanji-celadon mb-1">오늘의 고요한 실천</div>
                                <p className="text-sm font-medium text-hanji-ink leading-snug">{talisman.mission.doing}</p>
                            </div>
                            <div className="p-3.5 rounded-2xl bg-hanji-bg border border-hanji-border">
                                <div className="text-[11px] font-bold text-hanji-cinnabar mb-1">마음속 다짐</div>
                                <p className="text-sm font-medium text-hanji-ink leading-snug">{talisman.mission.telling}</p>
                            </div>
                        </div>
                    </div>

                    {/* 소유(비밀 보관함 영구 봉인) 전환 영역 — 로그인은 오직 여기서만 */}
                    <div className="rounded-[24px] bg-hanji-surface border border-hanji-border p-5 shadow-hanji-card space-y-3">
                        <button
                            type="button"
                            onClick={() => onRequestOwnership(dataUrl)}
                            className="w-full py-4 px-5 rounded-2xl sunrise-cta text-white font-bold text-base flex items-center justify-center gap-2 shadow-hanji-lg transition-transform active:scale-[0.98]"
                        >
                            {isLoggedIn ? (
                                <>
                                    <Check className="w-5 h-5 text-[#FFF3C4]" aria-hidden="true" />
                                    <span>{isForOther ? '내가 대신 비밀함에 품어주기' : '내 비밀 보관함에 간직하기'}</span>
                                </>
                            ) : (
                                <>
                                    <Lock className="w-4 h-4 text-[#FFF3C4]" aria-hidden="true" />
                                    <span>{isForOther ? '내가 대신 비밀함에 품어주기' : '내 비밀 보관함에 영구 간직하기'}</span>
                                </>
                            )}
                        </button>

                        {isForOther && (
                            <button
                                type="button"
                                onClick={handleSendSealedGift}
                                className="w-full py-3.5 px-5 rounded-2xl bg-hanji-celadon-soft hover:bg-hanji-warm text-hanji-celadon font-bold text-sm flex items-center justify-center gap-2 border border-hanji-celadon/20 transition-colors"
                            >
                                <Send className="w-4 h-4" aria-hidden="true" />
                                <span>비공개 봉투 그대로 카톡·링크 선물 보내기 (무료)</span>
                            </button>
                        )}

                        {isReceivedGift && onStartReplyGift && (
                            <button
                                type="button"
                                onClick={onStartReplyGift}
                                className="w-full py-3.5 px-5 rounded-2xl bg-hanji-celadon-soft hover:bg-hanji-warm text-hanji-celadon font-bold text-sm flex items-center justify-center gap-2 border border-hanji-celadon/20 transition-colors"
                            >
                                <Send className="w-4 h-4" aria-hidden="true" />
                                <span>나도 소중한 분께 답례 마음 보내기</span>
                            </button>
                        )}

                        {!isLoggedIn && (
                            <p className="text-[11px] text-center text-hanji-muted flex items-center justify-center gap-1">
                                <ShieldCheck className="w-3.5 h-3.5 text-hanji-celadon shrink-0" aria-hidden="true" />
                                외부 공유 없이 나만 보관 · 소유할 때만 카카오 1초 로그인
                            </p>
                        )}

                        <button
                            type="button"
                            onClick={onReroll}
                            className="w-full py-2.5 rounded-xl bg-hanji-bg hover:bg-hanji-warm text-hanji-muted hover:text-hanji-ink text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                        >
                            <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>다른 주제·다짐으로 다시 만들기</span>
                        </button>
                    </div>

                    {/* 실물 부적 밀봉 등기 발송 — 전면에 튀지 않게 슬쩍 안내하는 1줄 */}
                    <button
                        type="button"
                        data-testid="physical-mail-trigger"
                        onClick={() => setShowMailModal(true)}
                        className="w-full rounded-2xl bg-hanji-warm/55 hover:bg-hanji-warm border border-hanji-border/90 px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors"
                    >
                        <div className="flex items-center gap-2.5 min-w-0">
                            <Mail className="w-4 h-4 text-hanji-brass shrink-0" aria-hidden="true" />
                            <span className="text-xs text-hanji-muted truncate">
                                실물 부적을 지갑 속에 품고 싶으신가요?
                            </span>
                        </div>
                        <span className="text-xs font-bold text-hanji-celadon shrink-0">밀봉 등기 안내 ›</span>
                    </button>
                </div>
            </main>

            {/* 실물 부적 ₩50,000 무통장(현금) 밀봉 등기 신청 모달 */}
            {showMailModal && (
                <div
                    className="fixed inset-0 z-50 bg-hanji-ink/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
                    style={{ overscrollBehavior: 'contain' }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="mail-modal-title"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) closeMailModal();
                    }}
                >
                    <div className="w-full max-w-md max-h-[90vh] overflow-y-auto custom-scroll bg-hanji-surface rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] border border-hanji-border shadow-hanji-lg animate-slide-up space-y-4 relative">
                        <button
                            type="button"
                            onClick={closeMailModal}
                            aria-label="밀봉 등기 안내 닫기"
                            className="absolute top-4 right-4 p-2 rounded-full text-hanji-muted hover:bg-hanji-warm"
                        >
                            <X className="w-5 h-5" aria-hidden="true" />
                        </button>

                        {completedOrder ? (
                            <div className="space-y-4 pt-1">
                                <div className="space-y-1.5 pr-6">
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-hanji-celadon-soft text-hanji-celadon text-[11px] font-bold">
                                        <Check className="w-3 h-3" aria-hidden="true" />
                                        주문 접수 완료 · 입금 대기
                                    </span>
                                    <h3 id="mail-modal-title" className="font-serif text-xl font-bold text-hanji-ink">
                                        밀봉 등기 주문이 접수되었습니다
                                    </h3>
                                    <p className="text-xs text-hanji-muted tabular-nums">
                                        주문번호 <strong className="text-hanji-ink">{completedOrder.id}</strong>
                                    </p>
                                </div>

                                <div className="rounded-2xl bg-hanji-warm/80 border border-hanji-border p-4 space-y-2.5 text-xs">
                                    <div className="flex items-center justify-between">
                                        <span className="text-hanji-muted font-semibold">입금 금액 (등기비 포함)</span>
                                        <span className="text-base font-extrabold text-hanji-celadon tabular-nums">
                                            {new Intl.NumberFormat('ko-KR').format(completedOrder.amount)}원
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-hanji-muted font-semibold">입금자명</span>
                                        <span className="font-bold text-hanji-ink">{completedOrder.depositorName}</span>
                                    </div>
                                    <div className="pt-2 border-t border-hanji-border">
                                        <div className="text-[11px] font-bold text-hanji-muted mb-1">현금 무통장입금 계좌</div>
                                        {hasBankAccount ? (
                                            <div className="flex items-center justify-between gap-2">
                                                <div className="font-bold text-hanji-ink tabular-nums">
                                                    {bankConfig.bankName} {bankConfig.accountNumber} ({bankConfig.accountHolder})
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleCopyBankAccount}
                                                    className="px-2.5 py-1 rounded-lg bg-white border border-hanji-border text-[11px] font-bold text-hanji-celadon inline-flex items-center gap-1 shrink-0"
                                                >
                                                    <Copy className="w-3 h-3" aria-hidden="true" />
                                                    복사
                                                </button>
                                            </div>
                                        ) : (
                                            <p className="text-xs font-semibold text-hanji-celadon">
                                                입금 계좌 확정 후 기재하신 연락처로 개별 안내해 드립니다.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <p className="text-[11px] text-hanji-muted leading-relaxed">
                                    주문번호를 캡처해 두시면 안심됩니다. 입금 확인 후 영업일 1~2일 내 우체국 무지 밀봉 등기로 발송되며, 발송 시 기재하신 연락처와 <strong>비밀 보관함</strong>에서 등기번호를 확인하실 수 있습니다.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowMailModal(false);
                                        setCompletedOrder(null);
                                    }}
                                    className="w-full py-3.5 rounded-2xl sunrise-cta text-white text-sm font-bold"
                                >
                                    확인했습니다
                                </button>
                            </div>
                        ) : (
                            <form
                                onSubmit={async (e) => {
                                    e.preventDefault();
                                    if (isSubmittingOrder) return;
                                    if (!privacyAgreed || !refundAgreed) {
                                        setOrderError('개인정보 수집·이용 및 맞춤 제작 청약철회 기준에 모두 동의해 주세요.');
                                        return;
                                    }
                                    setIsSubmittingOrder(true);
                                    setOrderError('');
                                    try {
                                        const sajuSummary = talisman.sajuProfile
                                            ? `${talisman.sajuProfile.name}(${talisman.sajuProfile.genderLabel}·${talisman.sajuProfile.dayPillarKr}·${talisman.sajuProfile.missingElement}보완)`
                                            : '';
                                        const order = await createPhysicalOrder({
                                            talismanSerial: talisman.serial,
                                            situationId: talisman.situationId,
                                            headline: chip.headline,
                                            keyword: talisman.keyword,
                                            recipientName: talisman.recipientName,
                                            sajuSummary,
                                            privacyAgreed: true,
                                            refundPolicyAgreed: true,
                                            ...mailForm,
                                        });
                                        setCompletedOrder(order);
                                        trackEvent('purchase_request', {
                                            currency: 'KRW',
                                            value: order.amount || 50000,
                                            situation_id: talisman.situationId,
                                        });
                                        if (onShowToast) onShowToast(`주문번호 ${order.id} 접수 완료!`);
                                    } catch (err) {
                                        setOrderError(err?.message || '주문 접수에 실패했습니다. 잠시 후 다시 시도해 주세요.');
                                    } finally {
                                        setIsSubmittingOrder(false);
                                    }
                                }}
                                className="space-y-4"
                            >
                                <div className="space-y-1.5 pr-6">
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-hanji-brass-soft text-hanji-ink text-[11px] font-bold">
                                        <Mail className="w-3 h-3 text-hanji-brass" aria-hidden="true" />
                                        무지 밀봉 등기 · 현금 무통장 전용
                                    </span>
                                    <h3 id="mail-modal-title" className="font-serif text-lg font-bold text-hanji-ink">
                                        [{chip.headline}] 실물 밀봉 등기
                                    </h3>
                                    <p className="text-xs text-hanji-muted leading-relaxed">
                                        지갑·파우치에 쏙 들어가는 <strong>명함 크기(5.5×8.5cm) 실물 제작품</strong>을 내용물 표기 없는 무지 밀봉 등기로 발송합니다.
                                    </p>
                                    <p className="text-[11px] text-hanji-celadon font-semibold">
                                        입금 확인 후 영업일 1~2일 내 발송 · 제작 전 100% 취소·환불 가능
                                    </p>
                                </div>

                                {/* 결제 금액 & 현금 계좌번호 안내 박스 */}
                                <div className="rounded-2xl bg-hanji-warm/75 border border-hanji-border p-3.5 space-y-2">
                                    <div className="flex items-baseline justify-between">
                                        <span className="text-xs font-bold text-hanji-muted">결제 금액 (등기비 포함)</span>
                                        <span className="text-lg font-extrabold text-hanji-celadon tabular-nums">
                                            {new Intl.NumberFormat('ko-KR').format(bankConfig.price || 50000)}원
                                        </span>
                                    </div>
                                    <div className="pt-2 border-t border-hanji-border/80 flex items-center justify-between gap-2 text-xs">
                                        {hasBankAccount ? (
                                            <>
                                                <div className="min-w-0">
                                                    <div className="text-[10px] font-bold text-hanji-muted">현금 입금 계좌 (무통장 전용)</div>
                                                    <div className="font-bold text-hanji-ink truncate tabular-nums">
                                                        {bankConfig.bankName} {bankConfig.accountNumber} ({bankConfig.accountHolder})
                                                    </div>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={handleCopyBankAccount}
                                                    className="px-2.5 py-1.5 rounded-lg bg-white border border-hanji-border text-[11px] font-bold text-hanji-celadon inline-flex items-center gap-1 shrink-0"
                                                >
                                                    <Copy className="w-3 h-3" aria-hidden="true" />
                                                    복사
                                                </button>
                                            </>
                                        ) : (
                                            <div className="text-xs text-hanji-muted">
                                                <span className="font-bold text-hanji-celadon">입금 계좌 준비 중</span> · 주문 접수 시 확정 계좌를 안내해 드립니다. (현금 무통장 전용)
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-2.5">
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div>
                                            <label htmlFor="mail-receiver" className="block text-[11px] font-bold text-hanji-muted mb-1">받는 분 성함</label>
                                            <input
                                                id="mail-receiver"
                                                type="text"
                                                autoComplete="name"
                                                required
                                                value={mailForm.receiver}
                                                onChange={(e) => setMailForm((p) => ({ ...p, receiver: e.target.value }))}
                                                placeholder="성함"
                                                className="w-full px-3 py-2.5 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-medium focus:border-hanji-celadon focus:bg-white"
                                            />
                                        </div>
                                        <div>
                                            <label htmlFor="mail-depositor" className="block text-[11px] font-bold text-hanji-muted mb-1">입금자명</label>
                                            <input
                                                id="mail-depositor"
                                                type="text"
                                                autoComplete="name"
                                                required
                                                value={mailForm.depositorName}
                                                onChange={(e) => setMailForm((p) => ({ ...p, depositorName: e.target.value }))}
                                                placeholder="입금자 성함"
                                                className="w-full px-3 py-2.5 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-medium focus:border-hanji-celadon focus:bg-white"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label htmlFor="mail-phone" className="block text-[11px] font-bold text-hanji-muted mb-1">연락처</label>
                                        <input
                                            id="mail-phone"
                                            type="tel"
                                            inputMode="tel"
                                            autoComplete="tel"
                                            required
                                            value={mailForm.phone}
                                            onChange={(e) => setMailForm((p) => ({ ...p, phone: e.target.value }))}
                                            placeholder="010-0000-0000"
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-medium focus:border-hanji-celadon focus:bg-white"
                                        />
                                    </div>

                                    <div>
                                        <label htmlFor="mail-address" className="block text-[11px] font-bold text-hanji-muted mb-1">등기 받으실 주소</label>
                                        <input
                                            id="mail-address"
                                            type="text"
                                            autoComplete="street-address"
                                            required
                                            value={mailForm.address}
                                            onChange={(e) => setMailForm((p) => ({ ...p, address: e.target.value }))}
                                            placeholder="도로명 주소 및 상세 주소"
                                            className="w-full px-3.5 py-2.5 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-medium focus:border-hanji-celadon focus:bg-white"
                                        />
                                    </div>

                                    {/* 현금영수증 신청 (현금입금 필수 부가기능) */}
                                    <div className="space-y-1.5 pt-0.5">
                                        <span className="block text-[11px] font-bold text-hanji-muted">현금영수증</span>
                                        <div className="grid grid-cols-3 gap-1.5">
                                            {[
                                                { id: 'none', label: '미신청' },
                                                { id: 'income', label: '소득공제' },
                                                { id: 'expense', label: '지출증빙' },
                                            ].map((opt) => (
                                                <button
                                                    key={opt.id}
                                                    type="button"
                                                    aria-pressed={mailForm.cashReceiptType === opt.id}
                                                    onClick={() => setMailForm((p) => ({ ...p, cashReceiptType: opt.id }))}
                                                    className={`py-2 rounded-xl text-xs font-bold border transition-colors ${
                                                        mailForm.cashReceiptType === opt.id
                                                            ? 'bg-hanji-celadon text-white border-hanji-celadon'
                                                            : 'bg-hanji-bg text-hanji-muted border-hanji-border'
                                                    }`}
                                                >
                                                    {opt.label}
                                                </button>
                                            ))}
                                        </div>
                                        {mailForm.cashReceiptType !== 'none' && (
                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                aria-label={mailForm.cashReceiptType === 'income' ? '현금영수증 소득공제 휴대폰 번호' : '현금영수증 지출증빙 사업자등록번호'}
                                                required
                                                value={mailForm.cashReceiptValue}
                                                onChange={(e) => setMailForm((p) => ({ ...p, cashReceiptValue: e.target.value }))}
                                                placeholder={mailForm.cashReceiptType === 'income' ? '휴대폰 번호 입력' : '사업자등록번호 입력'}
                                                className="w-full px-3.5 py-2 rounded-xl bg-hanji-bg border border-hanji-border text-xs font-medium focus:border-hanji-celadon focus:bg-white"
                                            />
                                        )}
                                    </div>
                                    {/* 법정 필수 동의 2종 (개인정보보호법 + 전자상거래법 맞춤제작 청약철회) */}
                                    <div className="rounded-xl bg-hanji-bg border border-hanji-border p-3 space-y-2">
                                        <div>
                                            <div className="flex items-center justify-between gap-2">
                                                <label className="flex items-center gap-2 text-xs font-semibold text-hanji-ink cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={privacyAgreed}
                                                        onChange={(e) => setPrivacyAgreed(e.target.checked)}
                                                        className="w-4 h-4 accent-[#C85A6B] rounded"
                                                    />
                                                    <span>[필수] 개인정보 수집·이용 동의</span>
                                                </label>
                                                <button
                                                    type="button"
                                                    onClick={() => setOpenConsentDetail((p) => (p === 'privacy' ? null : 'privacy'))}
                                                    className="text-[11px] text-hanji-muted underline shrink-0"
                                                >
                                                    {openConsentDetail === 'privacy' ? '접기' : '보기'}
                                                </button>
                                            </div>
                                            {openConsentDetail === 'privacy' && (
                                                <p className="mt-1.5 pl-6 text-[11px] text-hanji-muted leading-relaxed">
                                                    수집 항목: 받는 분 성명, 입금자명, 연락처, 배송지 주소, 사주 요약, [선택] 현금영수증 번호 · 목적: 맞춤 실물 제작, 입금 확인, 우체국 등기 배송 및 CS · 보유기간: 전자상거래법 계약·결제 기록 5년 후 파기 (동의 거부 시 주문 불가).
                                                </p>
                                            )}
                                        </div>

                                        <div className="pt-1.5 border-t border-hanji-border/70">
                                            <div className="flex items-center justify-between gap-2">
                                                <label className="flex items-center gap-2 text-xs font-semibold text-hanji-ink cursor-pointer">
                                                    <input
                                                        type="checkbox"
                                                        checked={refundAgreed}
                                                        onChange={(e) => setRefundAgreed(e.target.checked)}
                                                        className="w-4 h-4 accent-[#C85A6B] rounded"
                                                    />
                                                    <span>[필수] 맞춤 제작 청약철회(환불) 기준 동의</span>
                                                </label>
                                                <button
                                                    type="button"
                                                    onClick={() => setOpenConsentDetail((p) => (p === 'refund' ? null : 'refund'))}
                                                    className="text-[11px] text-hanji-muted underline shrink-0"
                                                >
                                                    {openConsentDetail === 'refund' ? '접기' : '보기'}
                                                </button>
                                            </div>
                                            {openConsentDetail === 'refund' && (
                                                <p className="mt-1.5 pl-6 text-[11px] text-hanji-muted leading-relaxed">
                                                    입금 전·제작 개시 전 100% 취소·환불 가능. 사주 맞춤 개별 제작 특성상 제작 개시 후 단순 변심 환불은 제한됩니다(전자상거래법 제17조 제2항). 파손·오배송 시 수령 후 7일 이내 100% 교환·환불, 주문 후 7일 미입금 시 자동 취소.
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                {orderError && (
                                    <p className="text-xs font-semibold text-hanji-cinnabar" role="alert">
                                        {orderError}
                                    </p>
                                )}

                                <div className="space-y-2 pt-1">
                                    <button
                                        type="submit"
                                        disabled={isSubmittingOrder || !privacyAgreed || !refundAgreed}
                                        data-testid="submit-physical-order-btn"
                                        className="w-full py-3.5 px-5 rounded-2xl sunrise-cta text-white text-sm font-bold disabled:opacity-50 shadow-hanji-card transition-transform active:scale-[0.98]"
                                    >
                                        {isSubmittingOrder
                                            ? '주문 접수 중…'
                                            : `${new Intl.NumberFormat('ko-KR').format(bankConfig.price || 50000)}원 무통장 등기 주문하기`}
                                    </button>
                                    <p className="text-[11px] text-center text-hanji-muted">
                                        부적·운세 문구 없이 일반 무지 봉투로 발송 · 구매안전(에스크로) 안내 제공 예정
                                    </p>
                                </div>
                            </form>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
