import React, { useState, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import HookLanding from './components/HookLanding';
import { trackEvent } from './utils/seoAnalytics';
import {
    SITUATION_CHIPS,
    RECIPIENT_PROFILES,
    calculateSajuProfile,
    generateSerialNumber,
    generateDeterministicSerial,
    pickSituationMission,
    buildTalismanFingerprint,
    computeDesignCode,
    getTodayIljin,
    getTomorrowIljin,
} from './utils/luck_logic';

// 비-랜딩 화면 및 모달 지연 로딩 (초기 첫 화면에서 Firebase/Capacitor 0 KB 로드)
const SajuInputStep = lazy(() => import('./components/SajuInputStep'));
const ChargeRitual = lazy(() => import('./components/QuickRitualFlow').then((m) => ({ default: m.ChargeRitual })));
const TalismanReveal = lazy(() => import('./components/QuickRitualFlow').then((m) => ({ default: m.TalismanReveal })));
const OwnershipAuthModal = lazy(() => import('./components/OwnershipAuthModal'));
const StorageView = lazy(() => import('./components/StorageView'));
const LegalModal = lazy(() => import('./components/LegalModal'));

let kakaoSdkPromise = null;
const loadKakaoSdk = () => {
    if (typeof window === 'undefined') return Promise.resolve(false);
    if (window.Kakao) return Promise.resolve(true);
    if (kakaoSdkPromise) return kakaoSdkPromise;
    kakaoSdkPromise = new Promise((resolve) => {
        const script = document.createElement('script');
        script.src = 'https://developers.kakao.com/sdk/js/kakao.min.js';
        script.async = true;
        script.onload = () => resolve(Boolean(window.Kakao));
        script.onerror = () => {
            kakaoSdkPromise = null;
            resolve(false);
        };
        document.head.appendChild(script);
    });
    return kakaoSdkPromise;
};

const PENDING_OWNERSHIP_KEY = 'gaewoon_pending_talisman';

function UserApp() {
    const [view, setView] = useState('hook');
    const [targetMode, setTargetMode] = useState('self');
    const [recipientRole, setRecipientRole] = useState('partner');
    const [selectedSituation, setSelectedSituation] = useState('ward');
    const [keyword, setKeyword] = useState('');
    const [sajuForm, setSajuForm] = useState({
        name: '',
        gender: 'female',
        calendarType: 'solar',
        birthYear: 1993,
        birthMonth: 5,
        birthDay: 15,
        birthHourId: 'unknown',
    });
    const [activeSajuProfile, setActiveSajuProfile] = useState(null);
    const [activeTalisman, setActiveTalisman] = useState(null);
    const [incomingGift, setIncomingGift] = useState(null);

    const [isLoggedIn, setIsLoggedIn] = useState(() => localStorage.getItem('gaewoon_logged_in') === 'true');
    const [dailyAlertAgreed, setDailyAlertAgreed] = useState(() => localStorage.getItem('gaewoon_daily_alert_agreed') === 'true');
    const [savedTalismans, setSavedTalismans] = useState([]);
    const [ownershipModal, setOwnershipModal] = useState({ show: false, mode: 'issue', imageData: null, situationId: null });
    const [pendingSajuForm, setPendingSajuForm] = useState(null);
    const [legalModal, setLegalModal] = useState({ open: false, tab: 'terms' });
    const [toast, setToast] = useState(null);
    const toastTimerRef = useRef(null);
    const authInFlightRef = useRef(false);

    const openLegal = useCallback((tab = 'terms') => {
        setLegalModal({ open: true, tab });
    }, []);

    const showToast = useCallback((message) => {
        setToast(message);
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
        toastTimerRef.current = setTimeout(() => {
            setToast(null);
        }, 3200);
    }, []);

    useEffect(() => () => {
        if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    }, []);

    useEffect(() => {
        try {
            const loaded = JSON.parse(localStorage.getItem('gaewoon_talismans') || '[]');
            setSavedTalismans(Array.isArray(loaded) ? loaded : []);
        } catch {
            setSavedTalismans([]);
        }

        const params = new URLSearchParams(window.location.search);
        const sealedTheme = params.get('sealed');
        if (sealedTheme) {
            const validChip = SITUATION_CHIPS.find((c) => c.id === sealedTheme) || SITUATION_CHIPS[0];
            setIncomingGift({
                situationId: validChip.id,
                recipientName: params.get('to') || '',
                keyword: params.get('vow') || '',
            });
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem('gaewoon_talismans', JSON.stringify(savedTalismans));
        } catch {
            showToast('기기 저장 공간이 부족합니다. 오래된 항목을 정리해 주세요.');
        }
    }, [savedTalismans, showToast]);

    const handlePickSelfTheme = (themeId) => {
        setTargetMode('self');
        setSelectedSituation(themeId);
        setView('saju');
    };

    const handlePickForSomeone = () => {
        setTargetMode('other');
        const prof = RECIPIENT_PROFILES.find((r) => r.id === recipientRole) || RECIPIENT_PROFILES[0];
        setSelectedSituation(prof.suggestedTheme);
        setView('saju');
    };

    const handleSajuSubmit = (submittedForm) => {
        setSajuForm(submittedForm);
        const todayIljin = getTodayIljin();
        const tomorrowIljin = getTomorrowIljin();
        const fingerprint = buildTalismanFingerprint({
            situationId: selectedSituation,
            sajuForm: submittedForm,
            targetMode,
            iljin: todayIljin,
        });
        const existing = savedTalismans.find((item) => item.fingerprint && item.fingerprint === fingerprint);
        if (existing) {
            showToast(`오늘 ${todayIljin.nameKr}(${todayIljin.hanja})에 이미 간직 중인 부적이 있습니다. 내일 ${tomorrowIljin.nameKr}(00:00)에 새로 발행해 보세요.`);
            trackEvent('save_talisman', {
            situation_id: ownedItem.situationId,
            is_received_gift: Boolean(ownedItem.isReceivedGift),
        });
        setView('storage');
            return;
        }
        // 무료 발행 직전 카카오 1초 로그인 게이트 (미로그인 시 회원 기록 및 일일 안내 동의 확보)
        if (!isLoggedIn) {
            setPendingSajuForm(submittedForm);
            setOwnershipModal({ show: true, mode: 'issue', imageData: null, situationId: selectedSituation });
            if (import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY) {
                loadKakaoSdk();
            }
            return;
        }
        const profile = calculateSajuProfile(submittedForm);
        setActiveSajuProfile(profile);
        setView('charge');
    };

    const handleChargeComplete = () => {
        const todayIljin = getTodayIljin();
        const tomorrowIljin = getTomorrowIljin();
        const mission = pickSituationMission(selectedSituation, keyword || activeSajuProfile?.name || '');
        const chip = SITUATION_CHIPS.find((c) => c.id === selectedSituation) || SITUATION_CHIPS[0];
        const prof = RECIPIENT_PROFILES.find((r) => r.id === recipientRole) || RECIPIENT_PROFILES[0];
        const isForOther = targetMode === 'other';
        const finalRecipient = isForOther ? (activeSajuProfile?.name || prof.defaultName) : '';
        const fingerprint = buildTalismanFingerprint({
            situationId: selectedSituation,
            sajuForm,
            targetMode,
            iljin: todayIljin,
        });
        const serial = generateDeterministicSerial(fingerprint);
        const designCode = computeDesignCode({
            situationId: selectedSituation,
            sajuProfile: activeSajuProfile,
            isForOther,
            iljin: todayIljin,
        });

        setActiveTalisman({
            id: Date.now().toString(),
            situationId: selectedSituation,
            headline: chip.headline,
            keyword: keyword.trim(),
            recipientName: finalRecipient,
            recipientRole: isForOther ? recipientRole : null,
            isReceivedGift: false,
            sajuProfile: activeSajuProfile,
            issuedIljin: todayIljin,
            nextIljin: tomorrowIljin,
            fingerprint,
            designCode,
            serial,
            mission,
            peekDays: 1,
            lastPeekDate: new Date().toDateString(),
            createdAt: Date.now(),
        });
        trackEvent('generate_talisman', {
            situation_id: selectedSituation,
            target_mode: targetMode,
            iljin: todayIljin.nameKr,
        });
        setView('reveal');
    };

    // 도착한 비밀 선물 열람 (수신자 플래그 isReceivedGift: true -> 버튼 맥락 정확히 분기)
    const handleOpenIncomingGift = () => {
        if (!incomingGift) return;
        const chip = SITUATION_CHIPS.find((c) => c.id === incomingGift.situationId) || SITUATION_CHIPS[0];
        const mission = pickSituationMission(incomingGift.situationId, incomingGift.keyword);
        setActiveTalisman({
            id: Date.now().toString(),
            situationId: incomingGift.situationId,
            headline: chip.headline,
            keyword: incomingGift.keyword,
            recipientName: incomingGift.recipientName,
            isReceivedGift: true,
            fingerprint: `gift|${incomingGift.situationId}|${(incomingGift.recipientName || '').trim()}|${(incomingGift.keyword || '').trim()}`,
            serial: generateSerialNumber(),
            mission,
            peekDays: 1,
            lastPeekDate: new Date().toDateString(),
            createdAt: Date.now(),
        });
        setIncomingGift(null);
        setView('reveal');
    };

    const commitOwnership = useCallback((talismanObj, imageData) => {
        if (!talismanObj || !imageData) return;

        const ownedItem = {
            ...talismanObj,
            imageData,
            isPermanent: true,
        };

        let nextCount = 0;
        setSavedTalismans((prev) => {
            // 2안: 동일 지문 중복 저장 최종 차단
            if (ownedItem.fingerprint && prev.some((i) => i.fingerprint === ownedItem.fingerprint)) {
                nextCount = prev.length;
                return prev;
            }
            const nextList = [ownedItem, ...prev.filter((i) => i.id !== ownedItem.id)];
            nextCount = nextList.length;
            return nextList;
        });

        // Firestore 회원 활동 통계 비동기 동기화 (state 업데이터 외부에서 실행)
        (async () => {
            try {
                const [{ auth, firestore }, { doc, setDoc }] = await Promise.all([
                    import('./firebase'),
                    import('firebase/firestore'),
                ]);
                if (auth.currentUser) {
                    await setDoc(
                        doc(firestore, 'users', auth.currentUser.uid),
                        {
                            talismanCount: nextCount || 1,
                            mainGoal: ownedItem.situationId || 'ward',
                            lastIssuedIljin: ownedItem.issuedIljin?.nameKr || getTodayIljin().nameKr,
                            lastIssuedAt: new Date(),
                            lastLogin: new Date(),
                        },
                        { merge: true }
                    );
                }
            } catch {
                // Non-critical sync skip
            }
        })();
        sessionStorage.removeItem(PENDING_OWNERSHIP_KEY);

        showToast(
            ownedItem.recipientName && !ownedItem.isReceivedGift
                ? `${ownedItem.recipientName} 님의 마음을 내 비밀 보관함에 대신 품어두었습니다.`
                : '내 비밀 보관함에 고이 간직되었습니다.'
        );
        trackEvent('save_talisman', {
            situation_id: ownedItem.situationId,
            is_received_gift: Boolean(ownedItem.isReceivedGift),
        });
        setView('storage');
    }, [showToast]);

    const handleRequestOwnership = (imageData) => {
        if (!activeTalisman) return;
        if (isLoggedIn) {
            commitOwnership(activeTalisman, imageData);
            return;
        }
        try {
            sessionStorage.setItem(PENDING_OWNERSHIP_KEY, JSON.stringify({ talisman: activeTalisman, imageData }));
        } catch {
            // Ignore
        }
        setOwnershipModal({ show: true, mode: 'save', imageData, situationId: activeTalisman.situationId });
        if (import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY) {
            loadKakaoSdk();
        }
    };

    const handleKakaoOwnershipLogin = async (alertAgreed = false) => {
        if (authInFlightRef.current) return;
        authInFlightRef.current = true;
        const modalMode = ownershipModal.mode || 'save';
        const pendingImage = ownershipModal.imageData;

        const completeAuth = async () => {
            authInFlightRef.current = false;
            setIsLoggedIn(true);
            setDailyAlertAgreed(Boolean(alertAgreed));
            trackEvent('login', { method: 'kakao', daily_alert_agreed: Boolean(alertAgreed) });
            localStorage.setItem('gaewoon_logged_in', 'true');
            localStorage.setItem('gaewoon_daily_alert_agreed', alertAgreed ? 'true' : 'false');
            setOwnershipModal({ show: false, mode: 'issue', imageData: null, situationId: null });
            if (alertAgreed) {
                try {
                    const { scheduleLuckyTimeNotification } = await import('./utils/notification');
                    await scheduleLuckyTimeNotification().catch(() => {});
                } catch {
                    // Non-critical notification skip
                }
            }
            if (modalMode === 'issue' && pendingSajuForm) {
                const profile = calculateSajuProfile(pendingSajuForm);
                setPendingSajuForm(null);
                setActiveSajuProfile(profile);
                setView('charge');
            } else {
                commitOwnership(activeTalisman, pendingImage);
            }
        };

        const kakaoKey = import.meta.env.VITE_KAKAO_JAVASCRIPT_KEY;
        if (kakaoKey) {
            const loaded = await loadKakaoSdk();
            if (loaded && window.Kakao && !window.Kakao.isInitialized()) {
                window.Kakao.init(kakaoKey);
            }
        }

        if (!kakaoKey || !window.Kakao || !window.Kakao.isInitialized()) {
            if (import.meta.env.DEV) {
                await completeAuth();
            } else {
                authInFlightRef.current = false;
                showToast('카카오 로그인을 준비 중입니다. 잠시 후 다시 시도해 주세요.');
            }
            return;
        }

        window.Kakao.Auth.login({
            success: () => {
                window.Kakao.API.request({
                    url: '/v2/user/me',
                    success: async (res) => {
                        try {
                            const kakaoId = res.id;
                            const nickname = res.properties?.nickname || 'Guest';
                            const kakaoEmail = res.kakao_account?.email || '';
                            const todayIljin = getTodayIljin();
                            const [{ auth, firestore, signInAnonymously }, { doc, getDoc, setDoc }] = await Promise.all([
                                import('./firebase'),
                                import('firebase/firestore'),
                            ]);
                            const { user } = await signInAnonymously(auth);
                            (async () => {
                                try {
                                    const userRef = doc(firestore, 'users', user.uid);
                                    const snap = await getDoc(userRef);
                                    const basePayload = {
                                        kakaoId,
                                        nickname,
                                        ...(kakaoEmail ? { email: kakaoEmail } : {}),
                                        firebaseUid: user.uid,
                                        dailyAlertAgreed: Boolean(alertAgreed),
                                        ...(alertAgreed
                                            ? { dailyAlertAgreedAt: new Date() }
                                            : { dailyAlertRevokedAt: new Date() }),
                                        mainGoal: selectedSituation || 'ward',
                                        lastIssuedIljin: todayIljin.nameKr,
                                        talismanCount: savedTalismans.length,
                                        lastLogin: new Date(),
                                    };
                                    if (!snap.exists()) {
                                        await setDoc(userRef, {
                                            ...basePayload,
                                            createdAt: new Date(),
                                            tier: 'free',
                                            status: 'Active',
                                        });
                                    } else {
                                        await setDoc(userRef, basePayload, { merge: true });
                                    }
                                } catch {
                                    // Non-critical sync failure
                                }
                            })();
                            await completeAuth();
                        } catch {
                            authInFlightRef.current = false;
                            showToast('로그인 처리 중 문제가 발생했습니다. 다시 시도해 주세요.');
                        }
                    },
                    fail: () => {
                        authInFlightRef.current = false;
                        showToast('카카오 정보를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
                    },
                });
            },
            fail: () => {
                authInFlightRef.current = false;
                showToast('로그인이 취소되었습니다. 비로그인 상태로 계속 이용하실 수 있습니다.');
            },
        });
    };

    const handleToggleDailyAlert = async () => {
        const next = !dailyAlertAgreed;
        setDailyAlertAgreed(next);
        localStorage.setItem('gaewoon_daily_alert_agreed', next ? 'true' : 'false');
        try {
            const [{ auth, firestore }, { doc, setDoc }] = await Promise.all([
                import('./firebase'),
                import('firebase/firestore'),
            ]);
            if (auth.currentUser) {
                await setDoc(
                    doc(firestore, 'users', auth.currentUser.uid),
                    {
                        dailyAlertAgreed: next,
                        ...(next ? { dailyAlertAgreedAt: new Date() } : { dailyAlertRevokedAt: new Date() }),
                    },
                    { merge: true }
                );
            }
        } catch {
            // Non-critical sync skip
        }
        showToast(next ? '매일 아침 일진 개운 안내 수신을 켰습니다.' : '일일 개운 안내 수신을 해제했습니다.');
    };

    const handleLogout = async () => {
        try {
            if (window.Kakao?.Auth?.getAccessToken?.()) {
                window.Kakao.Auth.logout(() => {});
            }
            const { auth } = await import('./firebase');
            if (auth.currentUser) {
                await auth.signOut().catch(() => {});
            }
        } catch {
            // Non-critical sign-out skip
        }
        setIsLoggedIn(false);
        localStorage.removeItem('gaewoon_logged_in');
        showToast('로그아웃되었습니다.');
    };

    const handleWithdrawAccount = async () => {
        try {
            if (window.Kakao?.Auth?.getAccessToken?.()) {
                await new Promise((resolve) => {
                    window.Kakao.API.request({
                        url: '/v1/user/unlink',
                        success: () => resolve(),
                        fail: () => resolve(),
                    });
                });
            }
            const [{ auth, firestore }, { doc, deleteDoc }] = await Promise.all([
                import('./firebase'),
                import('firebase/firestore'),
            ]);
            if (auth.currentUser) {
                await deleteDoc(doc(firestore, 'users', auth.currentUser.uid)).catch(() => {});
                await auth.signOut().catch(() => {});
            }
        } catch {
            // Non-critical cleanup
        }
        setIsLoggedIn(false);
        setDailyAlertAgreed(false);
        setSavedTalismans([]);
        localStorage.removeItem('gaewoon_logged_in');
        localStorage.removeItem('gaewoon_daily_alert_agreed');
        localStorage.removeItem('gaewoon_talismans');
        sessionStorage.removeItem(PENDING_OWNERSHIP_KEY);
        showToast('보관함 탈퇴 및 기기 내 정보가 모두 삭제되었습니다.');
        setView('hook');
    };

    const handleRecordPeek = (id) => {
        const today = new Date().toDateString();
        setSavedTalismans((prev) =>
            prev.map((item) => {
                if (item.id !== id) return item;
                if (item.lastPeekDate === today) return item;
                return {
                    ...item,
                    peekDays: (item.peekDays || 1) + 1,
                    lastPeekDate: today,
                };
            })
        );
    };

    const handleDelete = (id) => {
        setSavedTalismans((prev) => prev.filter((t) => t.id !== id));
        showToast('조용히 비웠습니다.');
    };

    return (
        <div className="relative min-h-screen bg-hanji-bg">
            {view === 'hook' && (
                <HookLanding
                    onPickSelfTheme={handlePickSelfTheme}
                    onPickForSomeone={handlePickForSomeone}
                    onOpenStorage={() => setView('storage')}
                    onOpenLegal={openLegal}
                    savedTalismans={savedTalismans}
                    incomingGift={incomingGift}
                    onOpenIncomingGift={handleOpenIncomingGift}
                    onDismissGift={() => setIncomingGift(null)}
                />
            )}

            <Suspense fallback={<div className="min-h-screen bg-hanji-bg" />}>
                {view === 'saju' && (
                    <SajuInputStep
                        situationId={selectedSituation}
                        setSituationId={setSelectedSituation}
                        isForOther={targetMode === 'other'}
                        recipientRole={recipientRole}
                        setRecipientRole={setRecipientRole}
                        keyword={keyword}
                        setKeyword={setKeyword}
                        sajuForm={sajuForm}
                        setSajuForm={setSajuForm}
                        savedTalismans={savedTalismans}
                        onOpenStorage={() => setView('storage')}
                        onSwitchToOther={() => {
                            setTargetMode('other');
                            setKeyword('');
                            setSajuForm((prev) => ({ ...prev, name: '' }));
                        }}
                        onBack={() => setView('hook')}
                        onSubmit={handleSajuSubmit}
                    />
                )}

                {view === 'charge' && (
                    <ChargeRitual
                        situationId={selectedSituation}
                        sajuProfile={activeSajuProfile}
                        onComplete={handleChargeComplete}
                        onCancel={() => setView('saju')}
                    />
                )}

                {view === 'reveal' && activeTalisman && (
                    <TalismanReveal
                        talisman={activeTalisman}
                        isLoggedIn={isLoggedIn}
                        onRequestOwnership={handleRequestOwnership}
                        onReroll={() => setView('saju')}
                        onBackHome={() => setView('hook')}
                        onStartReplyGift={() => {
                            setTargetMode('other');
                            setKeyword('');
                            setSajuForm((prev) => ({ ...prev, name: '' }));
                            setView('saju');
                        }}
                        onShowToast={showToast}
                    />
                )}

                {view === 'storage' && (
                    <StorageView
                        savedTalismans={savedTalismans}
                        isLoggedIn={isLoggedIn}
                        dailyAlertAgreed={dailyAlertAgreed}
                        onToggleDailyAlert={handleToggleDailyAlert}
                        onBack={() => setView('hook')}
                        onStartNew={() => setView('hook')}
                        onDelete={handleDelete}
                        onRecordPeek={handleRecordPeek}
                        onLogout={handleLogout}
                        onWithdrawAccount={handleWithdrawAccount}
                        onOpenLegal={openLegal}
                    />
                )}

                {ownershipModal.show && (ownershipModal.mode === 'issue' || activeTalisman) && (
                    <OwnershipAuthModal
                        talisman={activeTalisman}
                        situationId={ownershipModal.situationId || selectedSituation}
                        mode={ownershipModal.mode}
                        onKakaoLogin={handleKakaoOwnershipLogin}
                        onOpenLegal={openLegal}
                        onClose={() => {
                            setPendingSajuForm(null);
                            setOwnershipModal({ show: false, mode: 'issue', imageData: null, situationId: null });
                        }}
                    />
                )}

                {legalModal.open && (
                    <LegalModal
                        open={legalModal.open}
                        initialTab={legalModal.tab}
                        onClose={() => setLegalModal((prev) => ({ ...prev, open: false }))}
                    />
                )}
            </Suspense>

            {toast && (
                <div
                    role="status"
                    aria-live="polite"
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] px-4 py-3 rounded-2xl bg-hanji-ink text-hanji-bg text-xs sm:text-sm font-semibold shadow-hanji-lg animate-slide-up"
                >
                    {toast}
                </div>
            )}
        </div>
    );
}

export default UserApp;
