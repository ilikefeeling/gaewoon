import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText, Building2 } from 'lucide-react';

const BIZ_INFO = {
    name: import.meta.env.VITE_BIZ_NAME || 'THE 덕 (Thethek)',
    ceo: import.meta.env.VITE_BIZ_CEO || '확인 예정 (출시 전 등록)',
    regNo: import.meta.env.VITE_BIZ_REG_NO || '사업자등록번호 준비 중',
    mailOrderNo: import.meta.env.VITE_BIZ_MAIL_ORDER_NO || '통신판매업 신고번호 준비 중',
    address: import.meta.env.VITE_BIZ_ADDRESS || '사업장 주소 등록 예정',
    email: import.meta.env.VITE_BIZ_EMAIL || '고객문의 이메일 등록 예정',
    phone: import.meta.env.VITE_BIZ_PHONE || '고객센터 연락처 등록 예정',
};

const TABS = [
    { id: 'terms', label: '이용약관', icon: FileText },
    { id: 'privacy', label: '개인정보처리방침', icon: ShieldCheck },
    { id: 'business', label: '사업자 · 환불 안내', icon: Building2 },
];

export const LegalModal = ({ open, initialTab = 'terms', onClose }) => {
    const [activeTab, setActiveTab] = React.useState(initialTab);

    useEffect(() => {
        if (open) setActiveTab(initialTab);
    }, [open, initialTab]);

    useEffect(() => {
        if (!open) return;
        const onKeyDown = (e) => {
            if (e.key === 'Escape') onClose?.();
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-50 bg-hanji-ink/50 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4 animate-fade-in"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
            aria-label="이용약관 및 개인정보처리방침"
        >
            <div
                className="w-full max-w-lg rounded-t-[28px] sm:rounded-[28px] bg-hanji-surface border border-hanji-border shadow-hanji-lg overflow-hidden max-h-[85vh] flex flex-col"
                style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="px-5 pt-5 pb-3 border-b border-hanji-border flex items-center justify-between">
                    <span className="font-serif font-bold text-base text-hanji-ink">THE 덕 (Thethek) 법적 고지 · 안내</span>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="닫기"
                        className="w-8 h-8 rounded-full bg-hanji-warm hover:bg-hanji-border/60 flex items-center justify-center text-hanji-muted transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="px-5 pt-3 flex items-center gap-1.5 border-b border-hanji-border pb-3">
                    {TABS.map((t) => {
                        const Icon = t.icon;
                        const active = activeTab === t.id;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                aria-pressed={active}
                                onClick={() => setActiveTab(t.id)}
                                className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-xl text-xs font-bold transition-colors ${
                                    active
                                        ? 'bg-hanji-celadon text-white'
                                        : 'bg-hanji-warm text-hanji-muted hover:text-hanji-ink'
                                }`}
                            >
                                <Icon className="w-3.5 h-3.5 shrink-0" />
                                <span>{t.label}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Body */}
                <div className="p-5 overflow-y-auto custom-scroll text-xs leading-relaxed text-hanji-ink/90 space-y-4">
                    {activeTab === 'terms' && (
                        <div className="space-y-3">
                            <h3 className="font-serif font-bold text-sm text-hanji-ink">THE 덕 (Thethek) 서비스 이용약관</h3>
                            <p>
                                <strong>제1조 (목적)</strong> 본 약관은 THE 덕(Thethek, 이하 “서비스”)이 제공하는 디지털 맞춤 부적 제작·비공개 보관함 및 선택적 실물 등기 제작 서비스의 이용 조건과 절차를 규정합니다.
                            </p>
                            <p>
                                <strong>제2조 (서비스 성격)</strong> 본 서비스의 만세력 판독 및 부적 콘텐츠는 전통 문화 기반의 심적 안정과 자기 위안을 돕기 위한 라이프스타일 서비스이며, 의학적·법률적·재무적 효력을 보장하지 않습니다.
                            </p>
                            <p>
                                <strong>제3조 (무료 및 유료 서비스)</strong> 디지털 부적 제작·확인·비밀 보관함 이용은 무료입니다. 실물 밀봉 등기 발송(50,000원, 등기비 포함)은 이용자가 별도로 신청·결제하는 선택 유료 서비스입니다.
                            </p>
                            <p>
                                <strong>제4조 (청약철회 및 환불)</strong> 입금 전 또는 맞춤 제작 개시 전에는 100% 취소·환불이 가능합니다. 단, 이용자의 사주·성명에 맞춰 개별 제작되는 재화 특성상 제작이 개시된 이후에는 「전자상거래 등에서의 소비자보호에 관한 법률」 제17조 제2항에 따라 단순 변심에 의한 청약철회가 제한됩니다. 상품 파손·오배송 시 수령일로부터 7일 이내 100% 교환 또는 환불해 드립니다.
                            </p>
                            <p>
                                <strong>제5조 (미입금 자동 취소)</strong> 무통장 입금 주문 접수 후 7일 이내 입금이 확인되지 않을 경우 주문은 자동 취소될 수 있습니다.
                            </p>
                        </div>
                    )}

                    {activeTab === 'privacy' && (
                        <div className="space-y-3">
                            <h3 className="font-serif font-bold text-sm text-hanji-ink">개인정보처리방침</h3>
                            <p>
                                THE 덕(Thethek)은 「개인정보 보호법」을 준수하며 이용자의 개인정보를 최소한으로 수집·보관합니다.
                            </p>
                            <div className="p-3 rounded-xl bg-hanji-warm/70 border border-hanji-border space-y-1.5">
                                <p><strong>1. 수집 항목 및 이용 목적</strong></p>
                                <p>• <strong>무료 디지털 제작</strong>: 입력한 사주·성명 정보는 이용자 기기(브라우저) 내에서만 제작에 사용되며, 별도 서버에 저장되지 않습니다.</p>
                                <p>• <strong>카카오 1초 로그인(무료 발행 · 비밀 보관함)</strong>: [필수] 카카오 회원번호, 닉네임, 이용 기록(관심 주제·최근 발행 일진·보관 수) — 회원 식별·보관함 유지·일진 중복 발행 방지 / [선택] 이메일(카카오 제공 동의 시), 일일 개운 안내 수신 동의 여부·일시 — 매일 아침 일진 개운 안내 발송.</p>
                                <p>• <strong>실물 밀봉 등기 주문(선택)</strong>: 받는 분 성명, 입금자명, 연락처, 배송지 주소, 제작용 사주 요약, [선택] 현금영수증 발급 번호 — 맞춤 실물 제작, 입금 확인, 우체국 등기 배송, 현금영수증 발급 및 고객 응대.</p>
                            </div>
                            <p>
                                <strong>2. 보유 및 이용 기간</strong><br />
                                • 카카오 로그인 정보: 회원 탈퇴(보관함 탈퇴) 시 지체 없이 파기.<br />
                                • 실물 등기 주문 정보: 「전자상거래법」에 따라 계약·대금결제 및 재화 공급 기록 <strong>5년</strong>, 소비자 불만·분쟁처리 기록 <strong>3년</strong> 보관 후 파기.
                            </p>
                            <p>
                                <strong>3. 제3자 제공 및 위탁</strong><br />
                                실물 등기 배송을 위해 우체국(우정사업본부)에 수령인 성명·연락처·주소가 전달될 수 있으며, 법령에 근거한 경우 외에는 외부에 제공하지 않습니다.
                            </p>
                            <p>
                                <strong>4. 이용자의 권리</strong><br />
                                이용자는 언제든지 비밀 보관함 하단의 ‘로그아웃 · 보관함 탈퇴’ 또는 고객문의를 통해 개인정보 열람·정정·삭제를 요청할 수 있습니다.
                            </p>
                            <p>
                                <strong>5. 개인정보 보호책임자 및 문의처</strong><br />
                                {BIZ_INFO.name} 개인정보 보호담당자 ({BIZ_INFO.email} / {BIZ_INFO.phone})<br />
                                <span className="text-hanji-muted">시행일자: 2026년 12월 30일</span>
                            </p>
                        </div>
                    )}

                    {activeTab === 'business' && (
                        <div className="space-y-3">
                            <h3 className="font-serif font-bold text-sm text-hanji-ink">사업자 정보 · 환불 및 배송 안내</h3>
                            <div className="p-3.5 rounded-xl bg-hanji-warm/70 border border-hanji-border space-y-1.5">
                                <p><span className="text-hanji-muted">상호명:</span> <strong>{BIZ_INFO.name}</strong></p>
                                <p><span className="text-hanji-muted">대표자:</span> {BIZ_INFO.ceo}</p>
                                <p><span className="text-hanji-muted">사업자등록번호:</span> {BIZ_INFO.regNo}</p>
                                <p><span className="text-hanji-muted">통신판매업 신고번호:</span> {BIZ_INFO.mailOrderNo}</p>
                                <p><span className="text-hanji-muted">사업장 주소:</span> {BIZ_INFO.address}</p>
                                <p><span className="text-hanji-muted">고객문의:</span> {BIZ_INFO.email} / {BIZ_INFO.phone}</p>
                            </div>
                            <div className="p-3.5 rounded-xl bg-white border border-hanji-border space-y-1.5">
                                <p className="font-bold text-hanji-ink">실물 밀봉 등기 배송 · 환불 기준</p>
                                <p>• 규격: 지갑·파우치용 명함 크기(5.5×8.5cm) 맞춤 실물 제작품 + 무지 밀봉 봉투</p>
                                <p>• 배송: 입금 확인 후 영업일 1~2일 내 우체국 등기 발송 (등기비 포함 50,000원)</p>
                                <p>• 취소/환불: 입금 전·제작 개시 전 100% 취소·환불 가능 / 맞춤 제작 개시 후 단순 변심 환불 제한 / 파손·오배송 시 수령 후 7일 이내 100% 교환·환불</p>
                                <p>• 구매안전서비스(에스크로): 무통장 입금 계좌 확정 시 은행/PG 구매안전서비스 안내가 함께 게시됩니다.</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LegalModal;

