import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import UserApp from './UserApp';
import { syncCanonicalAndRobots } from './utils/seoAnalytics';

// 관리자 청크 코드 스플리팅 (일반 사용자 초기 번들 경량화)
const AdminLayout = lazy(() => import('./admin/AdminLayout'));
const AdminDashboard = lazy(() => import('./admin/pages/Dashboard'));
const UsersPage = lazy(() => import('./admin/pages/UsersPage'));
const PaymentsPage = lazy(() => import('./admin/pages/OtherPages').then((m) => ({ default: m.PaymentsPage })));
const ContentPage = lazy(() => import('./admin/pages/OtherPages').then((m) => ({ default: m.ContentPage })));

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() {
        return { hasError: true };
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen bg-hanji-bg text-hanji-ink flex flex-col items-center justify-center p-6 text-center space-y-4">
                    <h1 className="font-serif text-2xl font-bold">잠시 화면을 불러오지 못했습니다</h1>
                    <p className="text-sm text-hanji-muted">새로고침하시면 바로 다시 이용하실 수 있습니다.</p>
                    <button
                        type="button"
                        onClick={() => window.location.reload()}
                        className="px-5 py-3 rounded-2xl sunrise-cta text-white text-sm font-bold"
                    >
                        새로고침
                    </button>
                </div>
            );
        }
        return this.props.children;
    }
}

const AdminFallback = () => (
    <div className="min-h-screen bg-[#11141B] text-gray-300 flex items-center justify-center text-sm font-semibold">
        관리자 화면을 불러오는 중…
    </div>
);

const RouteSeoSync = () => {
    const location = useLocation();
    useEffect(() => {
        syncCanonicalAndRobots(location.pathname);
    }, [location.pathname]);
    return null;
};

function App() {
    return (
        <ErrorBoundary>
            <Router>
                <RouteSeoSync />
                <Routes>
                    <Route path="/" element={<UserApp />} />
                    <Route
                        path="/admin"
                        element={
                            <Suspense fallback={<AdminFallback />}>
                                <AdminLayout />
                            </Suspense>
                        }
                    >
                        <Route index element={<AdminDashboard />} />
                        <Route path="users" element={<UsersPage />} />
                        <Route path="payments" element={<PaymentsPage />} />
                        <Route path="content" element={<ContentPage />} />
                    </Route>
                    <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
            </Router>
        </ErrorBoundary>
    );
}

export default App;
