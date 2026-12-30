import React, { useState, useEffect, useMemo } from 'react';
import { collection, doc, getDocs, orderBy, query, updateDoc } from 'firebase/firestore';
import { Bell, Download } from 'lucide-react';
import { firestore } from '../../firebase';
import { SITUATION_CHIPS, getActiveWishTree } from '../../utils/luck_logic';

const formatTs = (val) => {
    const d = val?.toDate ? val.toDate() : val?.seconds ? new Date(val.seconds * 1000) : val ? new Date(val) : null;
    return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString('ko-KR') : '-';
};

const formatDateTime = (val) => {
    const d = val?.toDate ? val.toDate() : val?.seconds ? new Date(val.seconds * 1000) : val ? new Date(val) : null;
    return d && !Number.isNaN(d.getTime()) ? d.toISOString().slice(0, 16).replace('T', ' ') : '-';
};

const resolveGoalDisplay = (mainGoal, wishTree) => {
    const chip = SITUATION_CHIPS.find((c) => c.id === mainGoal);
    if (chip) {
        return { icon: chip.hanja, label: chip.label, color: 'text-rose-300' };
    }
    const legacy = wishTree?.[mainGoal] || wishTree?.wealth;
    if (legacy) {
        return { icon: legacy.icon, label: legacy.label.split('(')[0].trim(), color: legacy.color };
    }
    return { icon: '德', label: mainGoal || '마음의 평온', color: 'text-gray-300' };
};

const UsersPage = () => {
    const [wishTree, setWishTree] = useState(getActiveWishTree());
    const [users, setUsers] = useState([]);
    const [alertFilter, setAlertFilter] = useState('all'); // 'all' | 'agreed'

    useEffect(() => {
        const handleUpdate = () => setWishTree(getActiveWishTree());
        window.addEventListener('wishTreeUpdated', handleUpdate);
        return () => window.removeEventListener('wishTreeUpdated', handleUpdate);
    }, []);

    const WISH_TREE = wishTree;

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const q = query(collection(firestore, 'users'), orderBy('createdAt', 'desc'));
                const querySnapshot = await getDocs(q);
                const loadedUsers = [];
                querySnapshot.forEach((snapshotDoc) => {
                    const data = snapshotDoc.data();
                    loadedUsers.push({
                        id: snapshotDoc.id,
                        name: data.nickname || 'Anonymous',
                        kakaoId: data.kakaoId ? String(data.kakaoId) : '-',
                        email: data.email || (data.kakaoId ? `kakao:${data.kakaoId}` : 'Unknown'),
                        joined: formatTs(data.createdAt),
                        lastLogin: formatTs(data.lastLogin),
                        lastIssuedIljin: data.lastIssuedIljin || '-',
                        dailyAlertAgreed: Boolean(data.dailyAlertAgreed),
                        dailyAlertAgreedAt: formatDateTime(data.dailyAlertAgreedAt),
                        talismans: Number(data.talismanCount || 0),
                        status: data.status || 'Active',
                        mainGoal: data.mainGoal || 'ward',
                    });
                });
                setUsers(loadedUsers);
            } catch (e) {
                console.error('Error fetching users:', e);
            }
        };
        fetchUsers();
    }, []);

    const filteredUsers = useMemo(() => {
        if (alertFilter === 'agreed') return users.filter((u) => u.dailyAlertAgreed && u.status !== 'Banned');
        return users;
    }, [users, alertFilter]);

    const agreedCount = useMemo(
        () => users.filter((u) => u.dailyAlertAgreed && u.status !== 'Banned').length,
        [users]
    );

    const handleDownloadCsv = () => {
        const ok = window.confirm(
            '개인정보(이메일·카카오ID)가 포함된 파일입니다. 일일 개운 안내 발송 목적 외 사용·보관을 금지합니다. 다운로드하시겠습니까?'
        );
        if (!ok) return;

        const targets = users.filter((u) => u.dailyAlertAgreed && u.status !== 'Banned');
        const headers = ['UID', '닉네임', '카카오ID', '이메일', '주관심사', '최근발행일진', '보관수', '수신동의일시', '가입일', '최근로그인'];
        const rows = targets.map((u) => [
            u.id,
            u.name,
            u.kakaoId,
            u.email,
            resolveGoalDisplay(u.mainGoal, WISH_TREE).label,
            u.lastIssuedIljin,
            u.talismans,
            u.dailyAlertAgreedAt,
            u.joined,
            u.lastLogin,
        ]);
        const escapeCell = (v) => {
            let s = String(v ?? '');
            if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
            return `"${s.replace(/"/g, '""')}"`;
        };
        const csv = '\uFEFF' + [headers, ...rows].map((r) => r.map(escapeCell).join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `thethek-daily-alert-users-${new Date().toISOString().slice(0, 10)}.csv`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
    };

    const handleBan = async (id) => {
        const target = users.find((u) => u.id === id);
        if (!target) return;
        const nextStatus = target.status === 'Banned' ? 'Active' : 'Banned';
        if (nextStatus === 'Banned' && !window.confirm(`'${target.name}' 회원을 정지(Banned) 처리하시겠습니까?`)) {
            return;
        }
        setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: nextStatus } : u)));
        try {
            await updateDoc(doc(firestore, 'users', id), { status: nextStatus });
        } catch (e) {
            console.warn('Firestore user status update failed, rolling back:', e?.message);
            setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status: target.status } : u)));
        }
    };

    return (
        <div>
            <header className="mb-6 flex flex-wrap justify-between items-end gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-white">회원 관리 · 일일 안내 대상</h2>
                    <p className="text-gray-400 mt-1.5 text-sm">
                        전체 회원 {users.length}명 · 일일 일진 안내 동의 {agreedCount}명
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        aria-pressed={alertFilter === 'agreed'}
                        onClick={() => setAlertFilter((prev) => (prev === 'all' ? 'agreed' : 'all'))}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors inline-flex items-center gap-1.5 ${
                            alertFilter === 'agreed'
                                ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                                : 'bg-gray-800 text-gray-300 border-gray-700 hover:bg-gray-700'
                        }`}
                    >
                        <Bell className="w-3.5 h-3.5" aria-hidden="true" />
                        {alertFilter === 'agreed' ? '일일 안내 동의자만 보는 중' : '일일 안내 동의자 필터'}
                    </button>
                    <button
                        type="button"
                        onClick={handleDownloadCsv}
                        disabled={agreedCount === 0}
                        className="px-4 py-2 rounded-xl bg-rose-500 hover:bg-rose-600 disabled:opacity-40 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
                    >
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        일일 안내 대상 CSV ({agreedCount})
                    </button>
                </div>
            </header>

            <div className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-gray-700/50 text-gray-400 text-xs uppercase">
                                <th className="px-5 py-4">회원</th>
                                <th className="px-5 py-4">주 관심사</th>
                                <th className="px-5 py-4">일일 안내</th>
                                <th className="px-5 py-4">최근 발행 일진</th>
                                <th className="px-5 py-4">가입 / 최근접속</th>
                                <th className="px-5 py-4 text-center">보관</th>
                                <th className="px-5 py-4">상태</th>
                                <th className="px-5 py-4 text-right">관리</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-700">
                            {filteredUsers.length === 0 ? (
                                <tr>
                                    <td colSpan={8} className="px-6 py-10 text-center text-sm text-gray-400">
                                        등록된 회원이 아직 없거나 Firestore 관리자 권한 설정이 필요합니다.
                                    </td>
                                </tr>
                            ) : filteredUsers.map((user) => {
                                const goal = resolveGoalDisplay(user.mainGoal, WISH_TREE);
                                const initialChar = (user.name || '?').trim().charAt(0) || '?';
                                return (
                                    <tr key={user.id} className="hover:bg-gray-700/30 transition-colors">
                                        <td className="px-5 py-4">
                                            <div className="flex items-center">
                                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-xs text-white font-bold mr-3">
                                                    {initialChar}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white text-sm">{user.name}</div>
                                                    <div className="text-xs text-gray-400">{user.email}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className={`flex items-center text-sm font-bold ${goal.color}`}>
                                                <span className="mr-1.5 text-base font-serif">{goal.icon}</span>
                                                {goal.label}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`px-2 py-1 rounded text-xs font-bold ${
                                                    user.dailyAlertAgreed
                                                        ? 'bg-emerald-900/50 text-emerald-300'
                                                        : 'bg-gray-700 text-gray-400'
                                                }`}
                                            >
                                                {user.dailyAlertAgreed ? '동의' : '미동의'}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-gray-300 text-xs">{user.lastIssuedIljin}</td>
                                        <td className="px-5 py-4 text-gray-300 text-xs">
                                            <div>{user.joined}</div>
                                            <div className="text-gray-400">최근 {user.lastLogin}</div>
                                        </td>
                                        <td className="px-5 py-4 text-center text-gray-300 text-sm tabular-nums">{user.talismans}</td>
                                        <td className="px-5 py-4">
                                            <span
                                                className={`px-2 py-1 rounded text-xs font-bold ${
                                                    user.status === 'Active'
                                                        ? 'bg-green-900/50 text-green-400'
                                                        : user.status === 'Inactive'
                                                            ? 'bg-gray-700 text-gray-400'
                                                            : 'bg-red-900/50 text-red-400'
                                                }`}
                                            >
                                                {user.status}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => handleBan(user.id)}
                                                className="text-gray-400 hover:text-white text-xs underline"
                                            >
                                                {user.status === 'Banned' ? '복구' : '정지'}
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default UsersPage;
