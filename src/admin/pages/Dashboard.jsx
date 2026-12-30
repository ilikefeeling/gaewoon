import React, { useMemo, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { collection, getDocs } from 'firebase/firestore';
import { Clock, Package, CheckCircle2, Users, ArrowRight, Landmark } from 'lucide-react';
import { firestore } from '../../firebase';
import { SITUATION_CHIPS } from '../../utils/luck_logic';
import { listAllOrders, getBankConfig, ORDER_STATUS_META } from '../../utils/orderStore';

const KpiCard = ({ title, value, sub, Icon, accent }) => (
    <div className="bg-[#171B24] p-5 rounded-2xl border border-gray-800 space-y-3">
        <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-400">{title}</span>
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${accent}`}>
                <Icon className="w-4 h-4" aria-hidden="true" />
            </div>
        </div>
        <div className="text-2xl font-extrabold text-white tabular-nums">{value}</div>
        <div className="text-xs text-gray-400 tabular-nums">{sub}</div>
    </div>
);

const AdminDashboard = () => {
    const [orders, setOrders] = useState([]);
    const [userCount, setUserCount] = useState(0);
    const [bank, setBank] = useState(getBankConfig);

    const loadAll = async () => {
        const list = await listAllOrders();
        setOrders(list);
        setBank(getBankConfig());
        try {
            const usersSnap = await getDocs(collection(firestore, 'users'));
            setUserCount(usersSnap.size);
        } catch {
            // Non-blocking
        }
    };

    useEffect(() => {
        loadAll();
        window.addEventListener('ordersUpdated', loadAll);
        window.addEventListener('bankConfigUpdated', loadAll);
        return () => {
            window.removeEventListener('ordersUpdated', loadAll);
            window.removeEventListener('bankConfigUpdated', loadAll);
        };
    }, []);

    const metrics = useMemo(() => {
        const pending = orders.filter((o) => o.status === 'pending_deposit');
        const crafting = orders.filter((o) => o.status === 'paid_crafting');
        const shipped = orders.filter((o) => o.status === 'shipped');
        const confirmedRevenue = [...crafting, ...shipped].reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
        const pendingRevenue = pending.reduce((sum, o) => sum + (Number(o.amount) || 0), 0);
        return { pending, crafting, shipped, confirmedRevenue, pendingRevenue };
    }, [orders]);

    const themeStats = useMemo(() => {
        return SITUATION_CHIPS.map((chip) => ({
            ...chip,
            count: orders.filter((o) => o.situationId === chip.id).length,
        }));
    }, [orders]);

    const urgentOrders = useMemo(
        () => orders.filter((o) => o.status === 'pending_deposit' || o.status === 'paid_crafting').slice(0, 6),
        [orders]
    );

    const hasBank = Boolean(bank.bankName && bank.accountNumber);

    return (
        <div className="space-y-6 max-w-6xl">
            <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-white">THE 덕 (Thethek) 운영 대시보드</h2>
                    <p className="text-sm text-gray-400 mt-1">실물 부적 밀봉 등기(₩50,000 무통장) 실시간 운영 현황</p>
                </div>
                <Link
                    to="/admin/payments"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold transition-colors shrink-0"
                >
                    <span>주문 · 입금 · 계좌 관리</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
            </header>

            {/* 입금 계좌 미설정 알림 배너 */}
            {!hasBank && (
                <div className="rounded-2xl bg-amber-500/10 border border-amber-500/35 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                        <Landmark className="w-5 h-5 text-amber-400 shrink-0" aria-hidden="true" />
                        <div className="text-xs sm:text-sm text-amber-100">
                            <strong>입금 계좌가 아직 미정(미설정) 상태입니다.</strong> 계좌 확정 시 <span className="underline">실물 등기 · 입금 관리</span>에서 바로 등록할 수 있습니다.
                        </div>
                    </div>
                    <Link
                        to="/admin/payments"
                        className="px-3.5 py-2 rounded-xl bg-amber-400 text-gray-900 text-xs font-extrabold shrink-0 text-center"
                    >
                        계좌 설정하기
                    </Link>
                </div>
            )}

            {/* 4대 실전 원화 KPI */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard
                    title="입금 확인 대기"
                    value={`${metrics.pending.length}건`}
                    sub={`예정 금액 ₩${metrics.pendingRevenue.toLocaleString('ko-KR')}`}
                    Icon={Clock}
                    accent="bg-amber-500/15 text-amber-400"
                />
                <KpiCard
                    title="제작 · 등기 발송 대기"
                    value={`${metrics.crafting.length}건`}
                    sub="입금 확인 완료 · 등기번호 미입력"
                    Icon={Package}
                    accent="bg-blue-500/15 text-blue-400"
                />
                <KpiCard
                    title="확정 매출 (입금완료+발송)"
                    value={`₩${metrics.confirmedRevenue.toLocaleString('ko-KR')}`}
                    sub={`발송 완료 ${metrics.shipped.length}건`}
                    Icon={CheckCircle2}
                    accent="bg-emerald-500/15 text-emerald-400"
                />
                <KpiCard
                    title="누적 주문 / 회원"
                    value={`${orders.length}건 / ${userCount}명`}
                    sub={`단가 ₩${(bank.price || 50000).toLocaleString('ko-KR')} (무통장)`}
                    Icon={Users}
                    accent="bg-rose-500/15 text-rose-400"
                />
            </div>

            {/* 주제별 실물 부적 주문 분포 */}
            <section className="bg-[#171B24] p-6 rounded-2xl border border-gray-800 space-y-4">
                <h3 className="text-base font-bold text-white">5대 부적 주제별 실물 주문 현황</h3>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                    {themeStats.map((t) => (
                        <div key={t.id} className="bg-[#11141B] p-4 rounded-xl border border-gray-800 text-center space-y-1.5">
                            <div className="font-serif text-xl font-bold text-rose-300">{t.hanja}</div>
                            <div className="text-xs font-semibold text-gray-300">{t.label}</div>
                            <div className="text-lg font-extrabold text-white tabular-nums">{t.count}건</div>
                        </div>
                    ))}
                </div>
            </section>

            {/* 오늘 처리할 긴급 주문 리스트 */}
            <section className="bg-[#171B24] p-6 rounded-2xl border border-gray-800 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="text-base font-bold text-white">처리 대기 주문 (입금 확인 · 발송 대기)</h3>
                    <Link to="/admin/payments" className="text-xs font-bold text-rose-400 hover:underline">
                        전체 관리 보기 →
                    </Link>
                </div>

                {urgentOrders.length === 0 ? (
                    <div className="py-10 text-center text-sm text-gray-500 border border-dashed border-gray-800 rounded-xl">
                        현재 대기 중인 실물 등기 주문이 없습니다.
                    </div>
                ) : (
                    <div className="divide-y divide-gray-800">
                        {urgentOrders.map((ord) => {
                            const st = ORDER_STATUS_META[ord.status] || ORDER_STATUS_META.pending_deposit;
                            return (
                                <div key={ord.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                    <div className="space-y-0.5 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs font-mono font-bold text-white">{ord.id}</span>
                                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${st.adminClass}`}>
                                                {st.label}
                                            </span>
                                        </div>
                                        <div className="text-xs text-gray-400 truncate">
                                            {ord.headline} · 입금자 <strong className="text-gray-200">{ord.depositorName}</strong> · 받는분 {ord.receiver} ({ord.phone})
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3 shrink-0">
                                        <span className="text-sm font-bold text-white tabular-nums">
                                            ₩{Number(ord.amount || 50000).toLocaleString('ko-KR')}
                                        </span>
                                        <Link
                                            to="/admin/payments"
                                            className="px-3 py-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-xs font-bold text-white"
                                        >
                                            처리
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
};

export default AdminDashboard;
