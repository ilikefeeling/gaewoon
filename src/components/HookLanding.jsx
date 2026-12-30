import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Lock, ChevronLeft, ChevronRight, Heart, ShieldCheck, Pause, Play, Volume2, VolumeX, Film, ExternalLink } from 'lucide-react';
import { SITUATION_CHIPS, getTodayIljin } from '../utils/luck_logic';
import InstallAppButton from './InstallAppButton';

const HookLanding = ({
    onPickSelfTheme,
    onPickForSomeone,
    onOpenStorage,
    onOpenLegal,
    savedTalismans = [],
    incomingGift,
    onOpenIncomingGift,
    onDismissGift,
}) => {
    const iljin = getTodayIljin();

    const cards = useMemo(() => {
        const subCopyMap = {
            ward: '여명의 빛 · 고요한 중심',
            wealth: '샴페인 모란 · 넉넉한 흐름',
            romance: '봄빛 매화 · 따뜻한 기운',
            exam: '일월 상승 · 바라는 결실',
            travel: '순풍 · 무탈한 여정',
        };
        const base = SITUATION_CHIPS.map((chip) => ({
            ...chip,
            isForSomeone: false,
            tabLabel: chip.shortLabel,
            subTitle: subCopyMap[chip.id] || chip.badge,
        }));
        base.push({
            id: 'for-someone',
            isForSomeone: true,
            isDarkCard: true,
            label: '소중한 사람',
            tabLabel: '소중한 사람',
            hanja: '贈',
            badge: '대리 · 선물',
            subTitle: '부부 · 아이 · 부모님 · 친구',
            cardGradient: 'linear-gradient(155deg, #C85568 0%, #A83E52 58%, #8C2D40 100%)',
            cardBorder: '#7A2536',
            cardInk: '#FFFFFF',
            cardSub: 'rgba(255, 250, 248, 0.86)',
            cardCtaBg: '#FFF7EE',
            cardCtaText: '#8C2D40',
            accentBg: 'bg-white/20 text-white',
            accentText: 'text-white',
        });
        return base;
    }, []);

    const [rotationStep, setRotationStep] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [manualPaused, setManualPaused] = useState(false);
    const [isReelMuted, setIsReelMuted] = useState(true);
    const [isReelPlaying, setIsReelPlaying] = useState(false);
    const touchStartX = useRef(null);
    const reelSectionRef = useRef(null);
    const reelVideoRef = useRef(null);

    // 2.3MB 릴스 영상은 뷰포트 진입 시에만 로드·재생 (초기 모바일 로딩 최적화 + 저모션 시 자동재생 차단)
    useEffect(() => {
        const video = reelVideoRef.current;
        if (!video || typeof IntersectionObserver === 'undefined') return undefined;
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !reduced) {
                    video.play().then(() => setIsReelPlaying(true)).catch(() => {});
                } else {
                    video.pause();
                    setIsReelPlaying(false);
                }
            },
            { rootMargin: '120px', threshold: 0.25 }
        );
        io.observe(video);
        return () => io.disconnect();
    }, []);

    const toggleReelPlay = () => {
        const video = reelVideoRef.current;
        if (!video) return;
        if (video.paused) {
            video.play().then(() => setIsReelPlaying(true)).catch(() => {});
        } else {
            video.pause();
            setIsReelPlaying(false);
        }
    };

    const total = cards.length;
    const activeIdx = ((rotationStep % total) + total) % total;
    const goNext = () => setRotationStep((prev) => prev + 1);
    const goPrev = () => setRotationStep((prev) => prev - 1);
    const goToIndex = (targetIdx) => {
        let diff = targetIdx - activeIdx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        if (diff !== 0) setRotationStep((prev) => prev + diff);
    };

    const toggleReelMute = () => {
        setIsReelMuted((prev) => {
            const next = !prev;
            if (reelVideoRef.current) {
                reelVideoRef.current.muted = next;
                if (!next && reelVideoRef.current.paused) {
                    reelVideoRef.current.play().catch(() => {});
                }
            }
            return next;
        });
    };

    const scrollToReel = () => {
        reelSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    // 3.8초 간격 단조 증가 회전 (0->1->2->...->6->7: 끝에서 튀는 현상 없이 360도 연속 회전!)
    useEffect(() => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        if (reduced || isPaused || manualPaused) return undefined;

        const timer = setInterval(() => {
            setRotationStep((prev) => prev + 1);
        }, 3800);
        return () => clearInterval(timer);
    }, [isPaused, manualPaused]);

    const handleCardSelect = (card, relOffset) => {
        if (relOffset !== 0) {
            const idx = cards.findIndex((c) => c.id === card.id);
            if (idx >= 0) goToIndex(idx);
            return;
        }
        if (card.isForSomeone) {
            onPickForSomeone();
        } else {
            onPickSelfTheme(card.id);
        }
    };

    const getCircularOffset = (index) => {
        let diff = index - activeIdx;
        if (diff > total / 2) diff -= total;
        if (diff < -total / 2) diff += total;
        return diff;
    };

    return (
        <div className="min-h-screen bg-hanji-bg hanji-texture text-hanji-ink flex flex-col safe-area-p overflow-x-hidden">
            {/* 초미니 헤더 */}
            <header className="max-w-5xl w-full mx-auto flex items-center justify-between py-2.5">
                <div className="flex items-center gap-2.5">
                    <img
                        src="/deok-symbol.png"
                        alt=""
                        aria-hidden="true"
                        width={32}
                        height={32}
                        className="w-8 h-8 rounded-lg shadow-hanji-card shrink-0"
                    />
                    <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                        <span className="font-serif font-bold text-lg tracking-tight text-hanji-ink">THE 덕</span>
                        <span className="font-serif text-xs font-bold text-hanji-celadon">The 德</span>
                        <span className="text-[11px] font-medium tracking-wide text-hanji-muted hidden sm:inline">· Thethek</span>
                    </div>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={scrollToReel}
                        className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-hanji-celadon-soft/80 border border-hanji-celadon/25 text-xs font-bold text-hanji-celadon hover:bg-hanji-celadon hover:text-white transition-colors whitespace-nowrap shrink-0"
                    >
                        <Film className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span><span className="hidden sm:inline">15초 </span>릴스</span>
                    </button>
                    <button
                        type="button"
                        onClick={onOpenStorage}
                        className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-hanji-surface border border-hanji-border text-xs font-semibold text-hanji-ink hover:border-hanji-celadon hover:text-hanji-celadon transition-colors shadow-hanji-card whitespace-nowrap shrink-0"
                    >
                        <Lock className="w-3.5 h-3.5 text-hanji-celadon shrink-0" aria-hidden="true" />
                        <span><span className="hidden sm:inline">비밀 </span>보관함</span>
                        <span className="px-1.5 py-0.5 rounded-full bg-hanji-celadon-soft text-hanji-celadon text-[11px] font-bold tabular-nums">
                            {savedTalismans.length}
                        </span>
                    </button>
                </div>
            </header>

            <main className="max-w-5xl w-full mx-auto flex-1 flex flex-col justify-center py-4 sm:py-8 space-y-6 sm:space-y-8">
                {/* 도착한 비밀 선물 봉투 배너 (?sealed=...) */}
                {incomingGift && (
                    <section className="rounded-[24px] bg-hanji-surface border-2 border-hanji-celadon/35 p-4 sm:p-5 shadow-hanji flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-slide-up">
                        <div className="flex items-center gap-3.5 min-w-0">
                            <div className="w-11 h-11 rounded-2xl bg-hanji-celadon-soft text-hanji-celadon flex items-center justify-center shrink-0">
                                <Heart className="w-5 h-5" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                                <div className="text-[11px] font-bold text-hanji-celadon">비공개 선물 도착</div>
                                <div className="font-serif font-bold text-base text-hanji-ink truncate">
                                    {incomingGift.recipientName
                                        ? `${incomingGift.recipientName} 님을 위해 간직된 마음이 도착했습니다`
                                        : '소중한 분이 당신을 위해 간직한 마음이 도착했습니다'}
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                            <button
                                type="button"
                                onClick={onOpenIncomingGift}
                                className="px-4 py-2.5 rounded-xl sunrise-cta text-white text-xs font-bold shadow-hanji-card"
                            >
                                나만 조용히 열어보기
                            </button>
                            <button
                                type="button"
                                onClick={onDismissGift}
                                className="px-3 py-2.5 rounded-xl bg-hanji-warm text-hanji-muted text-xs font-semibold"
                            >
                                닫기
                            </button>
                        </div>
                    </section>
                )}

                {/* 상단 2줄 시그니처 헤더 */}
                <section className="text-center space-y-2.5">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-hanji-surface/90 border border-hanji-border text-xs font-semibold text-hanji-muted shadow-hanji-card">
                        <span className="text-hanji-celadon font-bold">무료 맞춤 발행</span>
                        <span className="text-hanji-border">|</span>
                        <span className="tabular-nums">{iljin.dateLabel} · {iljin.nameKr}({iljin.hanja})</span>
                    </div>
                    <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-balance text-hanji-ink leading-[1.22]">
                        나만 조용히 품는 <span className="text-hanji-celadon">비밀 간직함</span>
                    </h1>
                    <p className="text-xs sm:text-sm text-hanji-muted font-medium">
                        남에게 보이지 않을 때 기운이 발효됩니다 · 마음에 닿는 주제를 선택하세요
                    </p>
                </section>

                {/* 단일 공간 3D 커버플로우 회전 스테이지 */}
                <section
                    aria-label="비밀 간직 회전 스테이지"
                    className="relative flex flex-col items-center space-y-6"
                    onPointerEnter={(e) => {
                        if (e.pointerType === 'mouse') setIsPaused(true);
                    }}
                    onPointerLeave={(e) => {
                        if (e.pointerType === 'mouse') setIsPaused(false);
                    }}
                    onFocus={(e) => {
                        if (e.target.matches?.(':focus-visible')) setIsPaused(true);
                    }}
                    onBlur={(e) => {
                        if (!e.currentTarget.contains(e.relatedTarget)) setIsPaused(false);
                    }}
                    onTouchStart={(e) => {
                        touchStartX.current = e.touches[0].clientX;
                    }}
                    onTouchEnd={(e) => {
                        if (touchStartX.current !== null) {
                            const dx = e.changedTouches[0].clientX - touchStartX.current;
                            if (dx > 40) goPrev();
                            else if (dx < -40) goNext();
                        }
                        touchStartX.current = null;
                    }}
                    onTouchCancel={() => {
                        touchStartX.current = null;
                    }}
                    onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft') goPrev();
                        if (e.key === 'ArrowRight') goNext();
                    }}
                >
                    {/* 중앙 햇살 후광 */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[320px] sm:w-[420px] h-[320px] sun-halo rounded-full pointer-events-none" aria-hidden="true" />

                    {/* 진짜 3D 원형 턴테이블 스테이지 (overflow-hidden은 바깥, preserve-3d는 안쪽 분리!) */}
                    <div className="carousel-stage relative w-full max-w-3xl h-[300px] sm:h-[336px] flex items-center justify-center overflow-hidden">
                        {/* 좌측 화살표 */}
                        <button
                            type="button"
                            onClick={goPrev}
                            aria-label="이전 주제 보기"
                            className="absolute left-0 sm:left-4 z-40 w-11 h-11 rounded-full bg-white/90 hover:bg-white border border-hanji-border shadow-hanji-card flex items-center justify-center text-hanji-ink hover:text-hanji-celadon transition-colors"
                        >
                            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>

                        {/* 6각형 3D 회전 턴테이블 (단일 rotateY로 60fps 연속 회전) */}
                        <div
                            className="carousel-turntable"
                            style={{
                                transform: `translateZ(calc(var(--orbit-r) * -1)) rotateY(${-rotationStep * (360 / total)}deg)`,
                            }}
                        >
                            {cards.map((card, idx) => {
                                const offset = getCircularOffset(idx);
                                const isCenter = offset === 0;
                                const isSide = Math.abs(offset) === 1;
                                const isVisible = isCenter || isSide;
                                const cardAngle = idx * (360 / total);

                                return (
                                    <button
                                        key={card.id}
                                        type="button"
                                        data-testid={`carousel-card-${card.id}`}
                                        aria-hidden={!isVisible}
                                        tabIndex={isVisible ? 0 : -1}
                                        onClick={() => handleCardSelect(card, offset)}
                                        style={{
                                            transform: `rotateY(${cardAngle}deg) translateZ(var(--orbit-r))`,
                                            opacity: isCenter ? 1 : isSide ? 0.85 : 0,
                                            background: card.cardGradient,
                                            borderColor: card.cardBorder,
                                        }}
                                        className={`carousel-orbit-card rounded-[28px] sm:rounded-[30px] p-5 sm:p-7 border-2 text-left flex flex-col justify-between ${
                                            isCenter
                                                ? 'shadow-[0_24px_48px_-14px_rgba(46,34,36,0.28)] cursor-pointer'
                                                : 'shadow-[0_12px_28px_-10px_rgba(46,34,36,0.16)] cursor-pointer'
                                        } ${!isVisible ? 'pointer-events-none' : ''}`}
                                    >
                                        <div className="flex items-center justify-between w-full">
                                            {card.isForSomeone ? (
                                                <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/20 text-white backdrop-blur-sm border border-white/30 flex items-center justify-center shadow-sm">
                                                    <Heart className="w-5 h-5" aria-hidden="true" />
                                                </span>
                                            ) : (
                                                <span
                                                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${card.accentBg} font-serif font-bold text-xl ${card.accentText} flex items-center justify-center shadow-sm`}
                                                >
                                                    {card.hanja}
                                                </span>
                                            )}
                                            <span
                                                className={`px-3 py-1 rounded-full text-[11px] font-bold whitespace-nowrap shadow-sm ${
                                                    card.isDarkCard
                                                        ? 'bg-white/20 border border-white/35 text-white'
                                                        : `${card.accentBg} ${card.accentText}`
                                                }`}
                                            >
                                                {card.badge}
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 py-2">
                                            <h2
                                                className="font-serif font-bold text-xl sm:text-[26px] leading-tight"
                                                style={{ color: card.cardInk }}
                                            >
                                                {card.label}
                                            </h2>
                                            <p
                                                className="text-xs sm:text-sm font-semibold"
                                                style={{ color: card.cardSub }}
                                            >
                                                {card.subTitle}
                                            </p>
                                        </div>

                                        <div
                                            style={{
                                                backgroundColor: card.cardCtaBg,
                                                color: card.cardCtaText || '#FFFFFF',
                                            }}
                                            className="w-full py-3 sm:py-3.5 px-4 rounded-2xl font-bold text-xs sm:text-sm flex items-center justify-between shadow-md"
                                        >
                                            <span>{card.isForSomeone ? '마음 담아 조용히 간직하기' : '만들고 조용히 간직하기'}</span>
                                            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* 우측 화살표 */}
                        <button
                            type="button"
                            onClick={goNext}
                            aria-label="다음 주제 보기"
                            className="absolute right-0 sm:right-4 z-40 w-11 h-11 rounded-full bg-white/90 hover:bg-white border border-hanji-border shadow-hanji-card flex items-center justify-center text-hanji-ink hover:text-hanji-celadon transition-colors"
                        >
                            <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* 하단 6종 미니 인디케이터 탭 + 일시정지 토글 */}
                    <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 px-2">
                        {cards.map((card, idx) => {
                            const active = idx === activeIdx;
                            return (
                                <button
                                    key={card.id}
                                    type="button"
                                    aria-pressed={active}
                                    onClick={() => goToIndex(idx)}
                                    className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-colors whitespace-nowrap ${
                                        active
                                            ? 'bg-hanji-celadon text-white border-hanji-celadon shadow-hanji-card'
                                            : 'bg-white/85 text-hanji-muted border-hanji-border hover:border-hanji-celadon/40 hover:text-hanji-ink'
                                    }`}
                                >
                                    {card.tabLabel}
                                </button>
                            );
                        })}
                        <button
                            type="button"
                            aria-pressed={manualPaused}
                            onClick={() => setManualPaused((p) => !p)}
                            aria-label={manualPaused ? '자동 순환 재생' : '자동 순환 일시정지'}
                            className="w-10 h-10 rounded-full bg-white/85 border border-hanji-border text-hanji-muted hover:text-hanji-celadon flex items-center justify-center transition-colors"
                        >
                            {manualPaused ? <Play className="w-3.5 h-3.5" aria-hidden="true" /> : <Pause className="w-3.5 h-3.5" aria-hidden="true" />}
                        </button>
                    </div>

                    {/* 앱으로 저장하기 (홈 화면 추가 · PWA) */}
                    <div className="pt-1 flex justify-center">
                        <InstallAppButton />
                    </div>
                </section>

                {/* 15초 브랜드 릴스 섹션 (여백을 해치지 않는 세로형 시네마 플레이어) */}
                <section
                    id="brand-reel"
                    ref={reelSectionRef}
                    aria-label="THE 덕 15초 브랜드 릴스"
                    className="pt-4 pb-2 flex flex-col items-center space-y-3"
                >
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-wide text-hanji-celadon">
                        <Film className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>THE 德 · 15초 브랜드 릴스</span>
                    </div>

                    <div className="relative w-[248px] sm:w-[276px] aspect-[9/16] rounded-[28px] overflow-hidden border-2 border-hanji-celadon/30 shadow-hanji-lg bg-[#130C0F]">
                        <video
                            ref={reelVideoRef}
                            src="/thethek-trailer.mp4"
                            poster="/thethek-trailer-poster.jpg"
                            muted={isReelMuted}
                            loop
                            playsInline
                            preload="none"
                            aria-label="THE 덕 15초 브랜드 릴스 영상"
                            onClick={toggleReelMute}
                            className="w-full h-full object-cover cursor-pointer"
                        />
                        <button
                            type="button"
                            onClick={toggleReelPlay}
                            aria-label={isReelPlaying ? '릴스 일시정지' : '릴스 재생'}
                            aria-pressed={!isReelPlaying}
                            className="absolute bottom-3.5 left-3.5 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-sm text-white flex items-center justify-center transition-colors"
                        >
                            {isReelPlaying ? <Pause className="w-3.5 h-3.5" aria-hidden="true" /> : <Play className="w-3.5 h-3.5" aria-hidden="true" />}
                        </button>
                        <button
                            type="button"
                            onClick={toggleReelMute}
                            aria-label={isReelMuted ? '릴스 소리 켜기' : '릴스 음소거'}
                            aria-pressed={!isReelMuted}
                            className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-sm text-white text-[11px] font-semibold transition-colors"
                        >
                            {isReelMuted ? (
                                <>
                                    <VolumeX className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>소리 켜기</span>
                                </>
                            ) : (
                                <>
                                    <Volume2 className="w-3.5 h-3.5" aria-hidden="true" />
                                    <span>BGM 재생 중</span>
                                </>
                            )}
                        </button>
                    </div>

                    <a
                        href="https://www.instagram.com/ilike22333/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/85 border border-hanji-border text-xs font-semibold text-hanji-muted hover:text-hanji-celadon hover:border-hanji-celadon/40 transition-colors shadow-hanji-card"
                    >
                        <span>THE 덕 공식 Instagram 릴스 보기</span>
                        <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                </section>

                {/* 하단 1줄 안심 문구 + 초미니 법적 고지 링크 */}
                <footer className="space-y-1 text-center">
                    <p className="flex items-center justify-center gap-1.5 text-xs text-hanji-muted">
                        <ShieldCheck className="w-3.5 h-3.5 text-hanji-celadon shrink-0" aria-hidden="true" />
                        <span>사주 판독·체험 무료 · 맞춤 부적 무료 발행 및 보관 시 카카오 1초 로그인</span>
                    </p>
                    {onOpenLegal && (
                        <div className="flex items-center justify-center gap-1.5 text-[11px] text-hanji-muted">
                            <button type="button" onClick={() => onOpenLegal('terms')} className="py-1.5 px-1 hover:text-hanji-celadon transition-colors">
                                이용약관
                            </button>
                            <span aria-hidden="true">·</span>
                            <button type="button" onClick={() => onOpenLegal('privacy')} className="py-1.5 px-1 font-semibold hover:text-hanji-celadon transition-colors">
                                개인정보처리방침
                            </button>
                            <span aria-hidden="true">·</span>
                            <button type="button" onClick={() => onOpenLegal('business')} className="py-1.5 px-1 hover:text-hanji-celadon transition-colors">
                                사업자 정보
                            </button>
                        </div>
                    )}
                </footer>
            </main>
        </div>
    );
};

export default HookLanding;
