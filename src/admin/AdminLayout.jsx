import React, { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { signInAnonymously, onAuthStateChanged } from 'firebase/auth';
import { LayoutDashboard, Users, PackageCheck, FileText, Lock, LogOut } from 'lucide-react';
import { auth } from '../firebase';

const ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || '2026';
const ADMIN_AUTH_KEY = 'gaewoon_admin_unlocked';

const AdminLayout = () => {
    const location = useLocation();
    const navigate = useNavigate();

    const [user, setUser] = useState(null);
    const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(ADMIN_AUTH_KEY) === 'true');
    const [pinInput, setPinInput] = useState('');
    const [pinError, setPinError] = useState('');

    useEffect(() => {
        const unsubscribeAuth = onAuthStateChanged(auth, async (currentUser) => {
            if (currentUser) {
                setUser(currentUser);
            } else {
                try {
                    await signInAnonymously(auth);
                } catch (error) {
                    console.error('AdminLayout: Auth Error', error);
                }
            }
        });
        return () => unsubscribeAuth();
    }, []);

    const handleUnlock = (e) => {
        e.preventDefault();
        if (pinInput.trim() === ADMIN_PIN) {
            sessionStorage.setItem(ADMIN_AUTH_KEY, 'true');
            setUnlocked(true);
            setPinError('');
        } else {
            setPinError('관리자 PIN이 일치하지 않습니다.');
        }
    };

    const handleLock = () => {
        sessionStorage.removeItem(ADMIN_AUTH_KEY);
        setUnlocked(false);
        setPinInput('');
    };

    if (!unlocked) {
        return (
            <div className="min-h-screen bg-[#11141B] text-gray-100 flex items-center justify-center p-6">
                <form
                    onSubmit={handleUnlock}
                    className="w-full max-w-sm bg-[#191E29] border border-gray-700/80 rounded-2xl p-7 space-y-5 shadow-2xl"
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-500/15 text-rose-400 flex items-center justify-center">
                            <Lock className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold text-white">더 덕 (Thethek) 관리자 인증</h1>
                            <p className="text-xs text-gray-400">고객 주소·사주 보호를 위해 잠겨 있습니다</p>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="admin-pin" className="block text-xs font-semibold text-gray-300">
                            관리자 PIN 입력
                        </label>
                        <input
                            id="admin-pin"
                            type="password"
                            inputMode="numeric"
                            value={pinInput}
                            onChange={(e) => setPinInput(e.target.value)}
                            placeholder="PIN 번호 입력"
                            className="w-full px-4 py-3 rounded-xl bg-[#11141B] border border-gray-700 text-white text-sm tracking-widest focus:border-rose-400 outline-none"
                        />
                        {pinError && <p className="text-xs text-rose-400">{pinError}</p>}
                    </div>

                    <button
                        type="submit"
                        data-testid="admin-unlock-btn"
                        className="w-full py-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white font-bold text-sm transition-colors"
                    >
                        관리자 대시보드 열기
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="w-full py-2 text-xs text-gray-400 hover:text-white transition-colors"
                    >
                        ← 서비스 홈으로 돌아가기
                    </button>
                </form>
            </div>
        );
    }

    const menuItems = [
        { path: '/admin', label: '운영 대시보드', Icon: LayoutDashboard },
        { path: '/admin/payments', label: '실물 등기 · 입금 관리', Icon: PackageCheck },
        { path: '/admin/users', label: '회원 관리', Icon: Users },
        { path: '/admin/content', label: '콘텐츠 설정', Icon: FileText },
    ];

    return (
        <div className="flex min-h-screen bg-[#11141B] text-gray-200 font-sans">
            <aside className="w-64 bg-[#171B24] border-r border-gray-800 flex flex-col shrink-0">
                <div className="p-6 border-b border-gray-800 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-rose-500 text-white font-serif font-bold flex items-center justify-center text-sm">
                        印
                    </div>
                    <div>
                        <h1 className="text-base font-bold text-white leading-none">더 덕 ADMIN</h1>
                        <p className="text-[11px] text-gray-400 mt-1">실물 등기 · 운영 센터</p>
                    </div>
                </div>

                <nav className="flex-1 p-4 space-y-1.5">
                    {menuItems.map(({ path, label, Icon }) => {
                        const active = location.pathname === path;
                        return (
                            <Link
                                key={path}
                                to={path}
                                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                                    active
                                        ? 'bg-rose-500 text-white'
                                        : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                                }`}
                            >
                                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                                <span>{label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-gray-800 space-y-2">
                    <button
                        type="button"
                        onClick={handleLock}
                        className="w-full py-2 px-4 bg-gray-800 hover:bg-gray-700 rounded-xl text-xs font-semibold text-gray-300 flex items-center justify-center gap-1.5 transition-colors"
                    >
                        <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>관리자 잠금</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => navigate('/')}
                        className="w-full py-2 px-4 bg-transparent hover:bg-gray-800 rounded-xl text-xs font-semibold text-gray-400 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                    >
                        <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>서비스 홈으로</span>
                    </button>
                </div>
            </aside>

            <main className="flex-1 overflow-auto p-6 sm:p-8">
                <Outlet context={{ user }} />
            </main>
        </div>
    );
};

export default AdminLayout;
