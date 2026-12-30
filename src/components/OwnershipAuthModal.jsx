import React, { useEffect } from 'react';
import { X, ShieldCheck, Lock } from 'lucide-react';
import { SITUATION_CHIPS } from '../utils/luck_logic';

// 부적을 내 비밀 보관함에 영구 봉인(소유)할 때만 뜨는 모달
const OwnershipAuthModal = ({ talisman, onKakaoLogin, onOpenLegal, onClose }) => {
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const chip = SITUATION_CHIPS.find((c) => c.id === talisman?.situationId) || SITUATION_CHIPS[0];

    return (
        <div
            className="fixed inset-0 z-50 bg-hanji-ink/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
            style={{ overscrollBehavior: 'contain' }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ownership-modal-title"
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose();
            }}
        >
            <div className="w-full max-w-md bg-hanji-surface rounded-t-3xl sm:rounded-3xl p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-hanji-lg border border-hanji-border animate-slide-up space-y-5 relative">
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="비밀 보관함 로그인 창 닫기"
                    className="absolute top-4 right-4 p-2 rounded-full text-hanji-muted hover:bg-hanji-warm hover:text-hanji-ink transition-colors"
                >
                    <X className="w-5 h-5" aria-hidden="true" />
                </button>

                {/* 봉인된 봉투 아이콘 + 제목 (썸네일 노출 대신 봉인 상태 유지!) */}
                <div className="flex items-center gap-4 pt-1">
                    <div className="w-16 h-24 rounded-2xl bg-hanji-warm border border-hanji-border flex flex-col items-center justify-center shrink-0 shadow-hanji-card">
                        <div className="w-9 h-9 rounded-lg bg-hanji-cinnabar text-hanji-bg font-serif font-bold text-base flex items-center justify-center">
                            {chip.hanja}
                        </div>
                        <span className="text-[10px] font-serif text-hanji-muted mt-1.5">간직</span>
                    </div>

                    <div className="space-y-1.5 min-w-0 pr-6">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-hanji-celadon-soft text-hanji-celadon text-[11px] font-bold">
                            <Lock className="w-3 h-3" aria-hidden="true" />
                            100% 비공개 보관
                        </span>
                        <h3 id="ownership-modal-title" className="font-serif text-lg font-bold text-hanji-ink leading-snug">
                            [{chip.headline}]을<br />내 비밀 보관함에 간직할까요?
                        </h3>
                        <p className="text-xs text-hanji-muted leading-relaxed">
                            카카오 1초 로그인으로 내 비밀 보관함에 안전하게 보관하고, 매일 조용히 꾹 눌러 기운을 발효시켜 보세요.
                        </p>
                    </div>
                </div>

                {/* 비공개 약속 */}
                <ul className="rounded-2xl bg-hanji-bg border border-hanji-border p-3.5 space-y-2 text-xs font-medium text-hanji-ink">
                    <li className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-hanji-celadon shrink-0" aria-hidden="true" />
                        <span>남에게 절대 노출되지 않는 꾹 눌러 엿보기(Hold-to-Peek) 보관</span>
                    </li>
                    <li className="flex items-center gap-2">
                        <ShieldCheck className="w-4 h-4 text-hanji-celadon shrink-0" aria-hidden="true" />
                        <span>매일 1회 조용히 확인할수록 7일 숙성·발효 게이지 누적</span>
                    </li>
                </ul>

                {/* 공식 카카오 버튼 */}
                <div className="space-y-2.5">
                    <button
                        type="button"
                        onClick={onKakaoLogin}
                        className="w-full py-4 px-5 rounded-2xl bg-[#FEE500] hover:bg-[#F5DC00] text-[#191919] font-bold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-hanji-card transition-transform active:scale-[0.98]"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                            <path d="M12 3C6.477 3 2 6.463 2 10.733c0 2.752 1.842 5.164 4.622 6.512-.202.755-.733 2.734-.84 3.162-.131.525.192.518.405.377.167-.111 2.66-1.808 3.741-2.54.671.096 1.364.147 2.072.147 5.523 0 10-3.463 10-7.658C22 6.463 17.523 3 12 3z" />
                        </svg>
                        <span>카카오 1초 로그인으로 비밀 보관하기</span>
                    </button>
                    <p className="text-[11px] text-center text-hanji-muted leading-relaxed">
                        로그인 시{' '}
                        <button type="button" onClick={() => onOpenLegal?.('terms')} className="underline hover:text-hanji-celadon">
                            이용약관
                        </button>{' '}
                        및{' '}
                        <button type="button" onClick={() => onOpenLegal?.('privacy')} className="underline font-semibold hover:text-hanji-celadon">
                            개인정보처리방침
                        </button>
                        (카카오 회원번호·닉네임 수집, 탈퇴 시 파기)에 동의합니다.
                    </p>
                    <button
                        type="button"
                        onClick={onClose}
                        className="w-full py-2.5 text-xs font-semibold text-hanji-muted hover:text-hanji-ink transition-colors"
                    >
                        나중에 보관할게요
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OwnershipAuthModal;
