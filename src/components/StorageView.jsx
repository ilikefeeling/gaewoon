import React, { useState, useEffect } from 'react';
import { ArrowLeft, Lock, Eye, Trash2, Plus, X, Mail, ExternalLink } from 'lucide-react';
import { SITUATION_CHIPS, getFermentationStage, getTomorrowIljin } from '../utils/luck_logic';
import { getLocalOrders, ORDER_STATUS_META } from '../utils/orderStore';
import { Bridge } from '../utils/bridge';

const resolveChip = (item) => {
    if (item.situationId) {
        const found = SITUATION_CHIPS.find((c) => c.id === item.situationId);
        if (found) return found;
    }
    return SITUATION_CHIPS[0];
};

const StorageView = ({
    savedTalismans,
    isLoggedIn,
    dailyAlertAgreed = false,
    onToggleDailyAlert,
    onBack,
    onStartNew,
    onDelete,
    onRecordPeek,
    onLogout,
    onWithdrawAccount,
    onOpenLegal,
}) => {
    const [confirmDeleteId, setConfirmDeleteId] = useState(null);
    const [confirmWithdraw, setConfirmWithdraw] = useState(false);
    const [activePeekItem, setActivePeekItem] = useState(null);
    const [isHoldingPeek, setIsHoldingPeek] = useState(false);
    const [physicalOrders, setPhysicalOrders] = useState(getLocalOrders);
    const tomorrowIljin = getTomorrowIljin();

    useEffect(() => {
        const refresh = () => setPhysicalOrders(getLocalOrders());
        window.addEventListener('ordersUpdated', refresh);
        return () => window.removeEventListener('ordersUpdated', refresh);
    }, []);

    useEffect(() => {
        if (!activePeekItem) return undefined;
        const onEsc = (e) => {
            if (e.key === 'Escape') setActivePeekItem(null);
        };
        window.addEventListener('keydown', onEsc);
        return () => window.removeEventListener('keydown', onEsc);
    }, [activePeekItem]);

    const openPeekModal = (item) => {
        setActivePeekItem(item);
        setIsHoldingPeek(false);
    };

    const startHoldInModal = () => {
        setIsHoldingPeek(true);
        Bridge.vibrate(20);
        if (activePeekItem && onRecordPeek) {
            onRecordPeek(activePeekItem.id);
        }
    };

    const stopHoldInModal = () => {
        setIsHoldingPeek(false);
    };

    return (
        <div className="min-h-screen bg-hanji-bg hanji-texture text-hanji-ink safe-area-p pb-16">
            <header className="max-w-3xl mx-auto flex items-center justify-between py-3 mb-6">
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-hanji-muted hover:text-hanji-ink transition-colors px-2 py-1.5 rounded-lg"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>홈으로</span>
                </button>
                <button
                    type="button"
                    onClick={onStartNew}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-hanji-celadon text-white text-xs font-bold hover:bg-hanji-celadon-dark transition-colors"
                >
                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>새로 간직하기</span>
                </button>
            </header>

            <main className="max-w-3xl mx-auto space-y-6 animate-fade-in">
                <section className="rounded-[26px] bg-hanji-surface border border-hanji-border p-6 shadow-hanji-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div className="text-xs font-bold text-hanji-celadon mb-1">PRIVATE VAULT · 나만의 비밀 보관함</div>
                        <h1 className="font-serif text-2xl font-bold text-hanji-ink">품고 있는 비밀 부적</h1>
                    </div>
                    <div className="space-y-1.5 sm:text-right">
                        <p className="text-xs text-hanji-muted">
                            평소엔 모두 간직되어 있으며, 나 혼자 꾹 누를 때만 조용히 열립니다.
                        </p>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-hanji-celadon-soft/80 border border-hanji-celadon/25 text-[11px] font-bold text-hanji-celadon tabular-nums">
                            <span>다음 새 부적 개방 · 내일 {tomorrowIljin.nameKr}({tomorrowIljin.hanja} · 00:00)</span>
                        </div>
                    </div>
                </section>

                {savedTalismans.length === 0 ? (
                    <div className="rounded-[26px] bg-hanji-surface border border-hanji-border p-12 text-center space-y-4 shadow-hanji-card">
                        <div className="w-14 h-14 mx-auto rounded-2xl bg-hanji-warm border border-hanji-border text-hanji-celadon flex items-center justify-center">
                            <Lock className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div className="space-y-1">
                            <h2 className="font-serif text-lg font-bold text-hanji-ink">아직 간직해 둔 부적이 없습니다</h2>
                            <p className="text-sm text-hanji-muted">남에게 보이지 않는 나만의 첫 마음을 조용히 간직해 보세요.</p>
                        </div>
                        <button
                            type="button"
                            onClick={onStartNew}
                            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl sunrise-cta text-white text-sm font-bold transition-colors shadow-hanji-card"
                        >
                            <Lock className="w-4 h-4 text-[#FFF3C4]" aria-hidden="true" />
                            <span>첫 부적 만들고 간직하기</span>
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {savedTalismans.map((item) => {
                            const chip = resolveChip(item);
                            const title = item.headline || chip.headline;
                            const ferm = getFermentationStage(item.peekDays || 1);
                            const isConfirming = confirmDeleteId === item.id;

                            return (
                                <article
                                    key={item.id}
                                    className="rounded-[24px] bg-hanji-surface border border-hanji-border p-5 shadow-hanji-card flex flex-col justify-between space-y-4"
                                >
                                    <div className="flex items-start gap-4">
                                        {/* 간직된 비밀 봉투 미니 썸네일 (부적 본문 비노출!) */}
                                        <div className="w-16 h-24 rounded-xl bg-hanji-warm border border-hanji-border flex flex-col items-center justify-center shrink-0">
                                            <span className="w-8 h-8 rounded-lg bg-hanji-cinnabar text-hanji-bg font-serif font-bold text-sm flex items-center justify-center">
                                                {chip.hanja}
                                            </span>
                                            <span className="text-[10px] font-serif text-hanji-muted mt-1.5">간직</span>
                                        </div>

                                        <div className="flex-1 min-w-0 space-y-1.5">
                                            <div className="flex items-center justify-between gap-2">
                                                <span className="px-2 py-0.5 rounded-full bg-hanji-brass-soft text-hanji-ink text-[11px] font-bold">
                                                    발효 {ferm.day}일차
                                                </span>
                                                <span className="text-[11px] text-hanji-muted tabular-nums">
                                                    {new Intl.DateTimeFormat('ko-KR').format(new Date(item.createdAt))}
                                                </span>
                                            </div>
                                            <h3 className="font-serif font-bold text-base text-hanji-ink truncate">
                                                {item.recipientName ? `${item.recipientName} · ` : ''}{title}
                                            </h3>
                                            <div className="w-full h-1.5 rounded-full bg-hanji-warm overflow-hidden">
                                                <div
                                                    className="h-full rounded-full bg-hanji-celadon"
                                                    style={{ width: `${ferm.percent}%` }}
                                                />
                                            </div>
                                            <p className="text-[11px] text-hanji-muted">{ferm.label} · 비공개 유지 중</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2 pt-1">
                                        <button
                                            type="button"
                                            onClick={() => openPeekModal(item)}
                                            className="flex-1 py-2.5 px-3 rounded-xl bg-hanji-celadon hover:bg-hanji-celadon-dark text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                                        >
                                            <Eye className="w-3.5 h-3.5 text-hanji-brass" aria-hidden="true" />
                                            <span>나만 조용히 확인하기</span>
                                        </button>

                                        {isConfirming ? (
                                            <div className="flex items-center gap-1">
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        onDelete(item.id);
                                                        setConfirmDeleteId(null);
                                                    }}
                                                    className="px-2.5 py-2.5 rounded-xl bg-hanji-cinnabar text-white text-xs font-bold"
                                                >
                                                    조용히 비우기
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => setConfirmDeleteId(null)}
                                                    className="px-2.5 py-2.5 rounded-xl bg-hanji-bg text-hanji-muted text-xs font-semibold"
                                                >
                                                    취소
                                                </button>
                                            </div>
                                        ) : (
                                            <button
                                                type="button"
                                                aria-label={`${title} 정리`}
                                                onClick={() => setConfirmDeleteId(item.id)}
                                                className="p-2.5 rounded-xl bg-hanji-bg text-hanji-muted hover:text-hanji-cinnabar transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" aria-hidden="true" />
                                            </button>
                                        )}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}

                {/* 실물 등기 주문·배송 현황 (주문 내역이 있을 때만 조용히 표시) */}
                {physicalOrders.length > 0 && (
                    <section className="rounded-[26px] bg-hanji-surface border border-hanji-border p-5 sm:p-6 shadow-hanji-card space-y-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <Mail className="w-4 h-4 text-hanji-celadon" aria-hidden="true" />
                                <h2 className="font-serif text-lg font-bold text-hanji-ink">실물 등기 주문 현황</h2>
                            </div>
                            <span className="text-xs font-bold text-hanji-muted tabular-nums">{physicalOrders.length}건</span>
                        </div>

                        <div className="space-y-3">
                            {physicalOrders.map((ord) => {
                                const st = ORDER_STATUS_META[ord.status] || ORDER_STATUS_META.pending_deposit;
                                return (
                                    <div key={ord.id} className="rounded-2xl bg-hanji-bg border border-hanji-border p-4 space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold text-hanji-ink tabular-nums">{ord.id}</span>
                                            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${st.badgeClass}`}>
                                                {st.label}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between text-xs text-hanji-muted">
                                            <span>{ord.headline} · 입금자 {ord.depositorName}</span>
                                            <span className="font-bold text-hanji-ink tabular-nums">
                                                {new Intl.NumberFormat('ko-KR').format(ord.amount)}원
                                            </span>
                                        </div>
                                        {ord.trackingNumber && (
                                            <a
                                                href={`https://service.epost.go.kr/trace.RetrieveDomRigiTraceList.comm?sid1=${encodeURIComponent(ord.trackingNumber)}`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-xs font-bold text-hanji-celadon hover:underline pt-1 tabular-nums"
                                            >
                                                <span>우체국 등기번호: {ord.trackingNumber}</span>
                                                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                        <p className="text-[11px] text-hanji-muted pt-1">
                            취소·환불 및 배송 문의는{' '}
                            <button type="button" onClick={() => onOpenLegal?.('business')} className="underline hover:text-hanji-celadon font-semibold">
                                사업자 · 환불 안내
                            </button>
                            에서 확인하실 수 있습니다.
                        </p>
                    </section>
                )}

                {/* 로그인 상태일 때만 노출되는 초미니 일일 안내 수신 설정 · 로그아웃 · 탈퇴 경로 */}
                {isLoggedIn && (
                    <div className="pt-2 pb-4 flex flex-wrap items-center justify-center gap-2 text-[11px] text-hanji-muted">
                        {onToggleDailyAlert && (
                            <>
                                <button
                                    type="button"
                                    aria-pressed={dailyAlertAgreed}
                                    onClick={onToggleDailyAlert}
                                    className="py-1.5 px-1.5 hover:text-hanji-celadon transition-colors font-semibold"
                                >
                                    일일 개운 안내: {dailyAlertAgreed ? '수신 중 (해제)' : '꺼짐 (켜기)'}
                                </button>
                                <span aria-hidden="true">·</span>
                            </>
                        )}
                        <button type="button" onClick={onLogout} className="py-1.5 px-1.5 hover:text-hanji-ink transition-colors">
                            로그아웃
                        </button>
                        <span aria-hidden="true">·</span>
                        {confirmWithdraw ? (
                            <span className="inline-flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setConfirmWithdraw(false);
                                        onWithdrawAccount?.();
                                    }}
                                    className="py-1.5 px-1 font-bold text-hanji-cinnabar underline"
                                >
                                    보관함 정보 영구 삭제 확인
                                </button>
                                <button type="button" onClick={() => setConfirmWithdraw(false)} className="py-1.5 px-1 hover:text-hanji-ink">
                                    취소
                                </button>
                            </span>
                        ) : (
                            <button
                                type="button"
                                onClick={() => setConfirmWithdraw(true)}
                                className="py-1.5 px-1.5 hover:text-hanji-cinnabar transition-colors"
                            >
                                보관함 탈퇴
                            </button>
                        )}
                    </div>
                )}
            </main>

            {/* 나만 꾹 눌러 확인하는 비밀 열람 모달 */}
            {activePeekItem && (
                <div
                    className="fixed inset-0 z-50 bg-hanji-ink/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
                    style={{ overscrollBehavior: 'contain' }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="peek-modal-title"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setActivePeekItem(null);
                    }}
                >
                    <div className="w-full max-w-sm bg-hanji-surface rounded-[28px] p-6 border border-hanji-border shadow-hanji-lg flex flex-col items-center space-y-4 relative">
                        <button
                            type="button"
                            onClick={() => setActivePeekItem(null)}
                            aria-label="비밀 열람 닫기"
                            className="absolute top-4 right-4 p-2 rounded-full text-hanji-muted hover:bg-hanji-warm"
                        >
                            <X className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <div className="text-center space-y-0.5 pt-1">
                            <div className="text-[11px] font-bold text-hanji-celadon">HOLD TO PEEK · 나만 확인</div>
                            <h3 id="peek-modal-title" className="font-serif font-bold text-lg text-hanji-ink">
                                {activePeekItem.headline || resolveChip(activePeekItem).headline}
                            </h3>
                        </div>

                        <div
                            role="button"
                            tabIndex={0}
                            aria-label="간직된 부적, 꾹 누르고 있으면 나만 확인할 수 있습니다"
                            onContextMenu={(e) => e.preventDefault()}
                            onPointerDown={startHoldInModal}
                            onPointerUp={stopHoldInModal}
                            onPointerLeave={stopHoldInModal}
                            onPointerCancel={stopHoldInModal}
                            onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    if (isHoldingPeek) stopHoldInModal();
                                    else startHoldInModal();
                                }
                            }}
                            className="relative w-[220px] aspect-[2/3] rounded-[20px] overflow-hidden border border-hanji-border bg-hanji-warm select-none cursor-pointer shadow-hanji"
                        >
                            <img
                                src={activePeekItem.imageData}
                                alt={activePeekItem.headline || '비밀 부적'}
                                width={220}
                                height={330}
                                className={`w-full h-full object-cover transition-[opacity,transform,filter] duration-300 ${
                                    isHoldingPeek ? 'opacity-100 blur-0 scale-100' : 'opacity-10 blur-md scale-105'
                                }`}
                            />
                            <div
                                className={`absolute inset-0 flex flex-col items-center justify-center p-5 text-center transition-opacity duration-200 ${
                                    isHoldingPeek ? 'opacity-0 pointer-events-none' : 'opacity-100 bg-hanji-warm/95'
                                }`}
                            >
                                <div className="w-14 h-14 rounded-2xl bg-hanji-cinnabar text-hanji-bg font-serif font-bold text-xl flex items-center justify-center mb-3">
                                    {resolveChip(activePeekItem).hanja}
                                </div>
                                <div className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-hanji-celadon text-white text-xs font-bold">
                                    <Eye className="w-3.5 h-3.5 text-hanji-brass" aria-hidden="true" />
                                    <span>꾹 눌러 확인하기</span>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-hanji-muted text-center">
                            {isHoldingPeek ? '손을 떼면 즉시 다시 안전하게 닫힙니다' : '남에게 보이지 않을 때 기운이 온전히 발효됩니다'}
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default StorageView;
