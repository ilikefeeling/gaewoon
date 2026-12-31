// LaunchSEO-Ops: 정규 URL(canonical) 유지 + 어드민 noindex 제어 + GA4 전환 이벤트 헬퍼

const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://www.thethek.com').replace(/\/+$/, '');

export const syncCanonicalAndRobots = (pathname = '/') => {
    if (typeof document === 'undefined') return;

    const cleanPath = pathname.startsWith('/admin') ? '/admin' : '/';
    const canonicalHref = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
        canonicalEl = document.createElement('link');
        canonicalEl.setAttribute('rel', 'canonical');
        document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalHref);

    // 공개 페이지는 noindex 태그가 없도록 보장, /admin 경로만 noindex 적용
    const existingRobots = document.querySelector('meta[name="robots"]');
    if (pathname.startsWith('/admin')) {
        if (existingRobots) {
            existingRobots.setAttribute('content', 'noindex, nofollow');
        } else {
            const meta = document.createElement('meta');
            meta.setAttribute('name', 'robots');
            meta.setAttribute('content', 'noindex, nofollow');
            document.head.appendChild(meta);
        }
    } else if (existingRobots) {
        existingRobots.remove();
    }
};

export const trackEvent = (eventName, params = {}) => {
    try {
        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            window.gtag('event', eventName, params);
        }
    } catch {
        // Non-critical analytics skip
    }
};

