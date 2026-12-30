import React, { useEffect, useState } from 'react';
import { Smartphone, X, Share, PlusSquare, CheckCircle2, ExternalLink } from 'lucide-react';

const detectEnv = () => {
    if (typeof window === 'undefined') return { isStandalone: false, isIOS: false, isInApp: false };
    const ua = navigator.userAgent || '';
    const isStandalone =
        window.matchMedia?.('(display-mode: standalone)').matches ||
        window.navigator.standalone === true;
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isInApp = /KAKAOTALK|Instagram|NAVER|FBAN|FBAV|Line/i.test(ua);
    return { isStandalone, isIOS, isInApp };
};

export const InstallAppButton = ({ className = '' }) => {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [showGuide, setShowGuide] = useState(false);
    const [installed, setInstalled] = useState(false);
    const [env, setEnv] = useState(detectEnv);

    useEffect(() => {
        setEnv(detectEnv());

        const onBeforeInstall = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
        };
        const onAppInstalled = () => {
            setInstalled(true);
            setDeferredPrompt(null);
            setShowGuide(false);
        };

        window.addEventListener('beforeinstallprompt', onBeforeInstall);
        window.addEventListener('appinstalled', onAppInstalled);
        return () => {
            window.removeEventListener('beforeinstallprompt', onBeforeInstall);
            window.removeEventListener('appinstalled', onAppInstalled);
        };
    }, []);

    useEffect(() => {
        if (!showGuide) return undefined;
        const onEsc = (e) => {
            if (e.key === 'Escape') setShowGuide(false);
        };
        window.addEventListener('keydown', onEsc);
        return () => window.removeEventListener('keydown', onEsc);
    }, [showGuide]);

    // 이미 홈 화면 앱(standalone)으로 실행 중이면 숨김
    if (env.isStandalone || installed) return null;

    const handleClick = async () => {
        if (deferredPrompt) {
            try {
                deferredPrompt.prompt();
                const choice = await deferredPrompt.userChoice;
                if (choice?.outcome === 'accepted') {
                    setInstalled(true);
                }
                setDeferredPrompt(null);
                return;
            } catch {
                // Fallback to manual guide modal
            }
        }
        setShowGuide(true);
    };

    return (
        <>
            <button
                type="button"
                onClick={handleClick}
                data-testid="install-app-btn"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-hanji-surface border border-hanji-celadon/35 text-xs font-bold text-hanji-celadon hover:bg-hanji-celadon hover:text-white transition-colors shadow-hanji-card ${className}`}
            >
                <Smartphone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>앱으로 저장하기</span>
            </button>

            {showGuide && (
                <div
                    className="fixed inset-0 z-50 bg-hanji-ink/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
                    style={{ overscrollBehavior: 'contain' }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="install-guide-title"
                    onClick={(e) => {
                        if (e.target === e.currentTarget) setShowGuide(false);
                    }}
                >
                    <div
                        className="w-full max-w-sm bg-hanji-surface rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] border border-hanji-border shadow-hanji-lg animate-slide-up space-y-5 relative text-left"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setShowGuide(false)}
                            aria-label="앱 저장 안내 닫기"
                            className="absolute top-4 right-4 p-2 rounded-full text-hanji-muted hover:bg-hanji-warm hover:text-hanji-ink transition-colors"
                        >
                            <X className="w-5 h-5" aria-hidden="true" />
                        </button>

                        <div className="flex items-center gap-3.5 pr-6">
                            <img
                                src="/deok-symbol.png"
                                alt=""
                                aria-hidden="true"
                                width={48}
                                height={48}
                                className="w-12 h-12 rounded-2xl shadow-hanji-card shrink-0"
                            />
                            <div>
                                <div className="text-[11px] font-bold text-hanji-celadon">THE 덕 · The 德</div>
                                <h3 id="install-guide-title" className="font-serif text-lg font-bold text-hanji-ink leading-snug">
                                    홈 화면에 앱으로 저장하기
                                </h3>
                            </div>
                        </div>

                        {env.isInApp ? (
                            <div className="rounded-2xl bg-hanji-warm/80 border border-hanji-border p-4 space-y-2.5 text-xs text-hanji-ink leading-relaxed">
                                <p className="font-bold text-hanji-celadon flex items-center gap-1.5">
                                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                                    카카오톡·인스타 인앱 브라우저 안내
                                </p>
                                <p>
                                    1. 화면 우측 하단(또는 상단) <strong>⋯ 메뉴</strong>를 눌러 주세요.<br />
                                    2. <strong>‘다른 브라우저로 열기 (Safari / Chrome)’</strong>를 선택해 주세요.<br />
                                    3. 열린 브라우저에서 다시 <strong>‘앱으로 저장하기’</strong>를 누르면 홈 화면에 예서체 <strong>德</strong> 아이콘이 바로 저장됩니다.
                                </p>
                            </div>
                        ) : env.isIOS ? (
                            <ol className="rounded-2xl bg-hanji-warm/75 border border-hanji-border p-4 space-y-3 text-xs text-hanji-ink leading-relaxed">
                                <li className="flex items-start gap-2.5">
                                    <Share className="w-4 h-4 text-hanji-celadon shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>Safari 하단 가운데의 <strong>공유 버튼(□↑)</strong>을 눌러 주세요.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <PlusSquare className="w-4 h-4 text-hanji-celadon shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>메뉴를 살짝 올려 <strong>‘홈 화면에 추가’</strong>를 선택해 주세요.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-hanji-celadon shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>우측 상단 <strong>‘추가’</strong>를 누르면 아이폰 홈 화면에 <strong>THE 덕(德)</strong> 앱 아이콘이 생성됩니다.</span>
                                </li>
                            </ol>
                        ) : (
                            <ol className="rounded-2xl bg-hanji-warm/75 border border-hanji-border p-4 space-y-3 text-xs text-hanji-ink leading-relaxed">
                                <li className="flex items-start gap-2.5">
                                    <Smartphone className="w-4 h-4 text-hanji-celadon shrink-0 mt-0.5" aria-hidden="true" />
                                    <span>브라우저 우측 상단 <strong>메뉴(⋮)</strong> 또는 주소창의 <strong>앱 설치 아이콘</strong>을 눌러 주세요.</span>
                                </li>
                                <li className="flex items-start gap-2.5">
                                    <CheckCircle2 className="w-4 h-4 text-hanji-celadon shrink-0 mt-0.5" aria-hidden="true" />
                                    <span><strong>‘앱 설치’</strong> 또는 <strong>‘홈 화면에 추가’</strong>를 누르면 바로 앱처럼 실행됩니다.</span>
                                </li>
                            </ol>
                        )}

                        <button
                            type="button"
                            onClick={() => setShowGuide(false)}
                            className="w-full py-3 rounded-2xl sunrise-cta text-white text-xs font-bold shadow-hanji-card"
                        >
                            확인했어요
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default InstallAppButton;

