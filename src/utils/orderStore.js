// 실물 부적 ₩50,000 무통장입금(현금) 등기 주문 & 입금 계좌 설정 스토어
// 보안 원칙: 일반 사용자 localStorage에는 최소 표시 정보(주문번호·상태·금액·등기번호)만 보관 (전화번호·주소·현금영수증 PII 저장 금지)

import { collection, doc, getDoc, getDocs, setDoc, updateDoc } from 'firebase/firestore';
import { firestore } from '../firebase';

const USER_ORDER_SUMMARY_KEY = 'gaewoon_user_order_summaries_v1';
const ADMIN_LOCAL_CACHE_KEY = 'gaewoon_admin_orders_dev_v1';
const BANK_CONFIG_KEY = 'gaewoon_bank_config_v1';

export const DEFAULT_BANK_CONFIG = {
    bankName: import.meta.env.VITE_BANK_NAME || '',
    accountNumber: import.meta.env.VITE_BANK_ACCOUNT || '',
    accountHolder: import.meta.env.VITE_BANK_HOLDER || 'THE 덕 (Thethek)',
    price: 50000,
};

export const ORDER_STATUS_META = {
    pending_deposit: { label: '입금 대기', badgeClass: 'bg-amber-100 text-amber-800', adminClass: 'bg-amber-500/20 text-amber-300 border-amber-500/40' },
    paid_crafting: { label: '입금 확인 · 제작 중', badgeClass: 'bg-rose-100 text-rose-800', adminClass: 'bg-blue-500/20 text-blue-300 border-blue-500/40' },
    shipped: { label: '등기 발송 완료', badgeClass: 'bg-emerald-100 text-emerald-800', adminClass: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' },
    cancelled: { label: '주문 취소', badgeClass: 'bg-gray-100 text-gray-500', adminClass: 'bg-gray-600/30 text-gray-400 border-gray-600' },
};

const toPublicSummary = (order) => ({
    id: order.id,
    status: order.status,
    amount: order.amount,
    headline: order.headline,
    depositorName: order.depositorName,
    trackingNumber: order.trackingNumber || '',
    createdAt: order.createdAt,
});

export const getBankConfig = () => {
    try {
        const stored = localStorage.getItem(BANK_CONFIG_KEY);
        if (stored) return { ...DEFAULT_BANK_CONFIG, ...JSON.parse(stored) };
    } catch {
        // Ignore
    }
    return DEFAULT_BANK_CONFIG;
};

export const saveBankConfig = async (config) => {
    const clean = {
        bankName: (config.bankName || '').trim(),
        accountNumber: (config.accountNumber || '').trim(),
        accountHolder: (config.accountHolder || 'THE 덕 (Thethek)').trim(),
        price: Number(config.price) || 50000,
        updatedAt: new Date().toISOString(),
    };
    try {
        localStorage.setItem(BANK_CONFIG_KEY, JSON.stringify(clean));
    } catch {
        // Ignore
    }
    window.dispatchEvent(new Event('bankConfigUpdated'));

    try {
        await setDoc(doc(firestore, 'settings', 'bank_account'), clean, { merge: true });
    } catch {
        // Non-blocking in local dev
    }
    return clean;
};

export const syncBankConfigFromCloud = async () => {
    try {
        const snap = await getDoc(doc(firestore, 'settings', 'bank_account'));
        if (snap.exists()) {
            const merged = { ...DEFAULT_BANK_CONFIG, ...snap.data() };
            try {
                localStorage.setItem(BANK_CONFIG_KEY, JSON.stringify(merged));
            } catch {
                // Ignore
            }
            window.dispatchEvent(new Event('bankConfigUpdated'));
            return merged;
        }
    } catch {
        // Ignore
    }
    return getBankConfig();
};

export const generateOrderNumber = (date = new Date()) => {
    const yy = String(date.getFullYear()).slice(-2);
    const mm = String(date.getMonth() + 1).padStart(2, '0');
    const dd = String(date.getDate()).padStart(2, '0');
    const rand = String(Math.floor(1000 + Math.random() * 9000));
    return `ORD-${yy}${mm}${dd}-${rand}`;
};

// 일반 사용자용: 비식별 주문 요약만 조회 (타인 PII 및 민감정보 없음)
export const getLocalOrders = () => {
    try {
        const raw = localStorage.getItem(USER_ORDER_SUMMARY_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const getDevAdminCache = () => {
    if (!import.meta.env.DEV) return [];
    try {
        const raw = sessionStorage.getItem(ADMIN_LOCAL_CACHE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const createPhysicalOrder = async (payload) => {
    if (!payload.privacyAgreed || !payload.refundPolicyAgreed) {
        throw new Error('개인정보 수집·이용 및 맞춤 제작 청약철회 기준에 모두 동의해 주세요.');
    }
    const bank = getBankConfig();
    const nowIso = new Date().toISOString();
    const order = {
        id: generateOrderNumber(),
        status: 'pending_deposit',
        amount: bank.price || 50000,
        paymentMethod: 'bank_transfer',
        talismanSerial: payload.talismanSerial || '',
        situationId: payload.situationId || 'ward',
        headline: payload.headline || '여명 평온 부적',
        keyword: payload.keyword || '',
        recipientName: payload.recipientName || '',
        sajuSummary: payload.sajuSummary || '',
        receiver: (payload.receiver || '').trim(),
        depositorName: (payload.depositorName || payload.receiver || '').trim(),
        phone: (payload.phone || '').trim(),
        address: (payload.address || '').trim(),
        cashReceiptType: payload.cashReceiptType || 'none',
        cashReceiptValue: (payload.cashReceiptValue || '').trim(),
        privacyAgreed: true,
        privacyAgreedAt: nowIso,
        refundPolicyAgreed: true,
        refundPolicyAgreedAt: nowIso,
        trackingNumber: '',
        createdAt: nowIso,
        updatedAt: nowIso,
    };

    // Firestore 저장 (프로덕션에서는 실패 시 에러 전파, 로컬 DEV에서는 세션 캐시 폴백)
    try {
        await setDoc(doc(firestore, 'physical_orders', order.id), order);
    } catch (err) {
        if (!import.meta.env.DEV) {
            throw new Error('주문 접수 중 네트워크 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
        }
        try {
            const devList = [order, ...getDevAdminCache()];
            sessionStorage.setItem(ADMIN_LOCAL_CACHE_KEY, JSON.stringify(devList));
        } catch {
            // Ignore
        }
    }

    // 사용자 기기에는 비식별 요약 정보만 저장 (전화번호·주소·현금영수증 제외)
    try {
        const summaries = [toPublicSummary(order), ...getLocalOrders()];
        localStorage.setItem(USER_ORDER_SUMMARY_KEY, JSON.stringify(summaries.slice(0, 20)));
    } catch {
        // Ignore quota
    }
    window.dispatchEvent(new Event('ordersUpdated'));
    return order;
};

// 관리자 전용: Firestore에서 직접 조회 (절대 일반 사용자 localStorage에 덮어쓰지 않음)
export const listAllOrders = async () => {
    const map = new Map();
    getDevAdminCache().forEach((o) => map.set(o.id, o));
    try {
        const snap = await getDocs(collection(firestore, 'physical_orders'));
        snap.forEach((d) => {
            const data = d.data();
            map.set(d.id, { ...data, id: d.id });
        });
    } catch {
        // Non-blocking fallback in local dev
    }
    return Array.from(map.values()).sort(
        (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
};

export const updatePhysicalOrder = async (orderId, patch) => {
    const nextPatch = { ...patch, updatedAt: new Date().toISOString() };

    try {
        await updateDoc(doc(firestore, 'physical_orders', orderId), nextPatch);
    } catch (err) {
        if (!import.meta.env.DEV) {
            throw new Error('주문 상태 업데이트에 실패했습니다.');
        }
    }

    if (import.meta.env.DEV) {
        const devUpdated = getDevAdminCache().map((o) => (o.id === orderId ? { ...o, ...nextPatch } : o));
        try {
            sessionStorage.setItem(ADMIN_LOCAL_CACHE_KEY, JSON.stringify(devUpdated));
        } catch {
            // Ignore
        }
    }

    // 동일 기기 사용자 요약 상태도 동기화 (비식별 필드만)
    try {
        const summaries = getLocalOrders().map((o) =>
            o.id === orderId
                ? { ...o, status: nextPatch.status || o.status, trackingNumber: nextPatch.trackingNumber ?? o.trackingNumber }
                : o
        );
        localStorage.setItem(USER_ORDER_SUMMARY_KEY, JSON.stringify(summaries));
    } catch {
        // Ignore
    }

    window.dispatchEvent(new Event('ordersUpdated'));
    return listAllOrders();
};

// CSV 수식 인젝션(Formula Injection) 방지 포함 엑셀 내보내기
export const exportOrdersToCsv = (orders = []) => {
    const headers = [
        '주문번호', '주문일시', '상태', '금액(원)', '부적종류', '사주/다짐',
        '입금자명', '받는분', '연락처', '배송지주소', '현금영수증', '등기번호'
    ];
    const escapeCell = (v) => {
        let s = String(v ?? '');
        if (/^[=+\-@\t\r]/.test(s)) {
            s = `'${s}`;
        }
        return `"${s.replace(/"/g, '""')}"`;
    };
    const rows = orders.map((o) => [
        o.id,
        new Date(o.createdAt).toLocaleString('ko-KR'),
        ORDER_STATUS_META[o.status]?.label || o.status,
        o.amount,
        o.headline,
        `${o.sajuSummary || ''} ${o.keyword ? `#${o.keyword}` : ''}`.trim(),
        o.depositorName,
        o.receiver,
        o.phone,
        o.address,
        o.cashReceiptType === 'none' ? '미신청' : `${o.cashReceiptType === 'income' ? '소득공제' : '지출증빙'}:${o.cashReceiptValue}`,
        o.trackingNumber || '',
    ].map(escapeCell).join(','));

    const csvContent = '\uFEFF' + [headers.map(escapeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `thethek-orders-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
};
