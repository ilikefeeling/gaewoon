import React, { useMemo, useState, useEffect } from 'react';
import { Landmark, Download, CheckCircle2, Truck, XCircle, Save } from 'lucide-react';
import { getActiveWishTree, saveWishTree, resetWishTree } from '../../utils/luck_logic';
import {
    getBankConfig,
    saveBankConfig,
    syncBankConfigFromCloud,
    listAllOrders,
    updatePhysicalOrder,
    exportOrdersToCsv,
    ORDER_STATUS_META,
} from '../../utils/orderStore';

export const PaymentsPage = () => {
    const [orders, setOrders] = useState([]);
    const [filterStatus, setFilterStatus] = useState('all');
    const [trackingDrafts, setTrackingDrafts] = useState({});
    const [trackingErrors, setTrackingErrors] = useState({});
    const [bankForm, setBankForm] = useState(getBankConfig);
    const [bankSavedMsg, setBankSavedMsg] = useState('');

    const loadOrders = async () => {
        const list = await listAllOrders();
        setOrders(list);
    };

    useEffect(() => {
        loadOrders();
        syncBankConfigFromCloud().then(setBankForm);
        window.addEventListener('ordersUpdated', loadOrders);
        return () => window.removeEventListener('ordersUpdated', loadOrders);
    }, []);

    const filteredOrders = useMemo(() => {
        if (filterStatus === 'all') return orders;
        return orders.filter((o) => o.status === filterStatus);
    }, [orders, filterStatus]);

    const handleSaveBank = async (e) => {
        e.preventDefault();
        await saveBankConfig(bankForm);
        setBankSavedMsg('입금 계좌 설정이 저장되어 사용자 화면에 즉시 반영되었습니다.');
        setTimeout(() => setBankSavedMsg(''), 3000);
    };

    const handleConfirmDeposit = async (orderId) => {
        const updated = await updatePhysicalOrder(orderId, { status: 'paid_crafting' });
        setOrders(updated);
    };

    const handleMarkShipped = async (orderId) => {
        const tracking = (trackingDrafts[orderId] || '').trim();
        if (!tracking) {
            setTrackingErrors((p) => ({ ...p, [orderId]: '우체국 등기번호 13자리를 입력해 주세요.' }));
            return;
        }
        setTrackingErrors((p) => ({ ...p, [orderId]: '' }));
        const updated = await updatePhysicalOrder(orderId, {
            status: 'shipped',
            trackingNumber: tracking,
        });
        setOrders(updated);
    };

    const handleCancelOrder = async (orderId) => {
        const updated = await updatePhysicalOrder(orderId, { status: 'cancelled' });
        setOrders(updated);
    };

    return (
        <div className="space-y-8 max-w-6xl">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">실물 등기 · 입금 관리</h2>
                    <p className="text-sm text-gray-400 mt-1">현금 무통장입금 확인, 우체국 등기번호 입력, 입금 계좌 설정</p>
                </div>
                <button
                    type="button"
                    onClick={() => exportOrdersToCsv(filteredOrders)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 border border-gray-700 text-xs font-bold text-white shrink-0"
                >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>CSV 엑셀 내보내기</span>
                </button>
            </header>

            {/* 입금 계좌번호 실시간 설정 패널 (미정 -> 확정 시 즉시 입력 가능) */}
            <form
                onSubmit={handleSaveBank}
                className="bg-[#171B24] p-6 rounded-2xl border border-gray-800 space-y-4"
            >
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Landmark className="w-5 h-5 text-rose-400" aria-hidden="true" />
                        <h3 className="text-base font-bold text-white">현금 무통장 입금 계좌 설정</h3>
                    </div>
                    <span className="text-xs text-gray-400">비워두면 사용자 화면에 ‘입금 계좌 준비 중’으로 표시됩니다</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                    <div>
                        <label htmlFor="bank-name" className="block text-xs text-gray-400 mb-1">은행명</label>
                        <input
                            id="bank-name"
                            type="text"
                            value={bankForm.bankName}
                            onChange={(e) => setBankForm((p) => ({ ...p, bankName: e.target.value }))}
                            placeholder="예: 카카오뱅크, 국민은행"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#11141B] border border-gray-700 text-sm text-white focus:border-rose-400 outline-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="bank-account" className="block text-xs text-gray-400 mb-1">계좌번호</label>
                        <input
                            id="bank-account"
                            type="text"
                            value={bankForm.accountNumber}
                            onChange={(e) => setBankForm((p) => ({ ...p, accountNumber: e.target.value }))}
                            placeholder="예: 3333-00-0000000"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#11141B] border border-gray-700 text-sm text-white focus:border-rose-400 outline-none tabular-nums"
                        />
                    </div>
                    <div>
                        <label htmlFor="bank-holder" className="block text-xs text-gray-400 mb-1">예금주</label>
                        <input
                            id="bank-holder"
                            type="text"
                            value={bankForm.accountHolder}
                            onChange={(e) => setBankForm((p) => ({ ...p, accountHolder: e.target.value }))}
                            placeholder="예: THE 덕 (Thethek)"
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#11141B] border border-gray-700 text-sm text-white focus:border-rose-400 outline-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="bank-price" className="block text-xs text-gray-400 mb-1">실물 등기 금액 (원)</label>
                        <input
                            id="bank-price"
                            type="number"
                            min={1000}
                            step={1000}
                            value={bankForm.price}
                            onChange={(e) => setBankForm((p) => ({ ...p, price: Number(e.target.value) }))}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-[#11141B] border border-gray-700 text-sm text-white focus:border-rose-400 outline-none tabular-nums"
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-emerald-400 font-semibold">{bankSavedMsg}</span>
                    <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                        <Save className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>계좌 · 금액 저장</span>
                    </button>
                </div>
            </form>

            {/* 상태 필터 탭 */}
            <div className="flex flex-wrap gap-2">
                {[
                    { id: 'all', label: `전체 (${orders.length})` },
                    { id: 'pending_deposit', label: `입금 대기 (${orders.filter((o) => o.status === 'pending_deposit').length})` },
                    { id: 'paid_crafting', label: `제작 · 발송 대기 (${orders.filter((o) => o.status === 'paid_crafting').length})` },
                    { id: 'shipped', label: `발송 완료 (${orders.filter((o) => o.status === 'shipped').length})` },
                    { id: 'cancelled', label: `취소 (${orders.filter((o) => o.status === 'cancelled').length})` },
                ].map((tab) => (
                    <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFilterStatus(tab.id)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors ${
                            filterStatus === tab.id
                                ? 'bg-rose-500 text-white border-rose-500'
                                : 'bg-[#171B24] text-gray-400 border-gray-800 hover:text-white'
                        }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* 주문 목록 */}
            {filteredOrders.length === 0 ? (
                <div className="p-12 text-center border border-dashed border-gray-800 rounded-2xl text-gray-500 text-sm">
                    해당 상태의 실물 등기 주문이 없습니다.
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredOrders.map((ord) => {
                        const st = ORDER_STATUS_META[ord.status] || ORDER_STATUS_META.pending_deposit;
                        return (
                            <article key={ord.id} className="bg-[#171B24] border border-gray-800 rounded-2xl p-5 space-y-4">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-800">
                                    <div className="flex items-center gap-2.5">
                                        <span className="font-mono text-sm font-bold text-white">{ord.id}</span>
                                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${st.adminClass}`}>
                                            {st.label}
                                        </span>
                                        <span className="text-xs text-gray-500 tabular-nums">
                                            {new Date(ord.createdAt).toLocaleString('ko-KR')}
                                        </span>
                                    </div>
                                    <span className="text-base font-extrabold text-white tabular-nums">
                                        ₩{Number(ord.amount || 50000).toLocaleString('ko-KR')}
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                                    <div className="space-y-1">
                                        <div className="text-gray-500 font-bold">부적 · 사주 각인 정보</div>
                                        <div className="text-white font-bold">{ord.headline}</div>
                                        {ord.sajuSummary && <div className="text-rose-300">{ord.sajuSummary}</div>}
                                        {ord.keyword && <div className="text-gray-300">다짐: “{ord.keyword}”</div>}
                                    </div>

                                    <div className="space-y-1">
                                        <div className="text-gray-500 font-bold">입금 · 현금영수증</div>
                                        <div className="text-white">입금자명: <strong>{ord.depositorName}</strong></div>
                                        <div className="text-gray-300">
                                            현금영수증: {ord.cashReceiptType === 'none'
                                                ? '미신청'
                                                : `${ord.cashReceiptType === 'income' ? '소득공제' : '지출증빙'} (${ord.cashReceiptValue})`}
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="text-gray-500 font-bold">무지 밀봉 등기 배송지</div>
                                        <div className="text-white">{ord.receiver} · {ord.phone}</div>
                                        <div className="text-gray-300">{ord.address}</div>
                                    </div>
                                </div>

                                {/* 상태별 운영 처리 바 */}
                                <div className="pt-3 border-t border-gray-800 flex flex-wrap items-center justify-between gap-3">
                                    {ord.status === 'pending_deposit' && (
                                        <div className="flex items-center gap-2">
                                            <button
                                                type="button"
                                                data-testid={`confirm-deposit-${ord.id}`}
                                                onClick={() => handleConfirmDeposit(ord.id)}
                                                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>입금 확인 (제작 시작)</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleCancelOrder(ord.id)}
                                                className="px-3 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-gray-300 text-xs font-semibold inline-flex items-center gap-1"
                                            >
                                                <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                                <span>취소</span>
                                            </button>
                                        </div>
                                    )}

                                    {ord.status === 'paid_crafting' && (
                                        <div className="space-y-1.5 w-full sm:w-auto">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <input
                                                    type="text"
                                                    data-testid={`tracking-input-${ord.id}`}
                                                    value={trackingDrafts[ord.id] || ''}
                                                    onChange={(e) => {
                                                        setTrackingDrafts((p) => ({ ...p, [ord.id]: e.target.value }));
                                                        setTrackingErrors((p) => ({ ...p, [ord.id]: '' }));
                                                    }}
                                                    placeholder="우체국 등기번호 13자리 입력"
                                                    className="px-3.5 py-2 rounded-xl bg-[#11141B] border border-gray-700 text-xs text-white focus:border-emerald-400 outline-none tabular-nums min-w-[220px]"
                                                />
                                                <button
                                                    type="button"
                                                    data-testid={`ship-order-${ord.id}`}
                                                    onClick={() => handleMarkShipped(ord.id)}
                                                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold inline-flex items-center gap-1.5"
                                                >
                                                    <Truck className="w-3.5 h-3.5" aria-hidden="true" />
                                                    <span>등기 발송 완료</span>
                                                </button>
                                            </div>
                                            {trackingErrors[ord.id] && (
                                                <p className="text-xs text-rose-400" role="alert">{trackingErrors[ord.id]}</p>
                                            )}
                                        </div>
                                    )}

                                    {ord.status === 'shipped' && (
                                        <div className="text-xs text-emerald-400 font-bold tabular-nums">
                                            우체국 등기번호 발송 완료: {ord.trackingNumber}
                                        </div>
                                    )}

                                    {ord.status === 'cancelled' && (
                                        <div className="text-xs text-gray-500">취소 처리된 주문입니다.</div>
                                    )}
                                </div>
                            </article>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export const ContentPage = () => {
    const [wishTree, setWishTree] = useState(getActiveWishTree());
    const [confirmReset, setConfirmReset] = useState(false);

    useEffect(() => {
        const handleUpdate = () => setWishTree(getActiveWishTree());
        window.addEventListener('wishTreeUpdated', handleUpdate);
        return () => window.removeEventListener('wishTreeUpdated', handleUpdate);
    }, []);

    const handleReset = () => {
        resetWishTree();
        setWishTree(getActiveWishTree());
        setConfirmReset(false);
    };

    const categories = useMemo(() => (wishTree ? Object.values(wishTree) : []), [wishTree]);

    return (
        <div className="space-y-6 max-w-5xl">
            <div className="flex items-center justify-between">
                <h2 className="text-2xl font-extrabold text-white">콘텐츠 설정</h2>
                {confirmReset ? (
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleReset}
                            className="text-xs bg-red-600 hover:bg-red-500 text-white px-3 py-1.5 rounded-lg font-bold"
                        >
                            초기화 확인
                        </button>
                        <button
                            type="button"
                            onClick={() => setConfirmReset(false)}
                            className="text-xs bg-gray-800 text-gray-300 px-3 py-1.5 rounded-lg"
                        >
                            취소
                        </button>
                    </div>
                ) : (
                    <button
                        type="button"
                        onClick={() => setConfirmReset(true)}
                        className="text-xs bg-red-900/40 hover:bg-red-900 text-red-200 px-3 py-1.5 rounded-lg border border-red-800"
                    >
                        기본값 초기화
                    </button>
                )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {categories.map((cat) => (
                    <div key={cat.id} className="bg-[#171B24] p-5 rounded-2xl border border-gray-800 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="font-bold text-white">{cat.label}</span>
                            <span className="text-xs bg-emerald-500/15 text-emerald-400 px-2 py-0.5 rounded-full">Active</span>
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                            {(cat.items || []).map((item) => (
                                <span key={item.id} className="text-xs text-gray-300 bg-[#11141B] px-2.5 py-1 rounded-lg border border-gray-800">
                                    {item.label}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
