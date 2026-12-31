import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

// LaunchSEO-Ops: 환경변수가 설정된 경우에만 네이버/Bing/구글 인증 메타 및 GA4 스크립트 조건부 주입
const launchSeoHtmlPlugin = (env) => ({
    name: 'launch-seo-html-inject',
    transformIndexHtml(html) {
        const tags = [];
        const naver = (env.VITE_NAVER_SITE_VERIFICATION || '').trim();
        const bing = (env.VITE_BING_SITE_VERIFICATION || '').trim();
        const google = (env.VITE_GOOGLE_SITE_VERIFICATION || '').trim();
        const gaId = (env.VITE_GA_MEASUREMENT_ID || '').trim();

        if (naver) {
            tags.push({
                tag: 'meta',
                attrs: { name: 'naver-site-verification', content: naver },
                injectTo: 'head',
            });
        }
        if (bing) {
            tags.push({
                tag: 'meta',
                attrs: { name: 'msvalidate.01', content: bing },
                injectTo: 'head',
            });
        }
        if (google) {
            tags.push({
                tag: 'meta',
                attrs: { name: 'google-site-verification', content: google },
                injectTo: 'head',
            });
        }
        if (/^G-[A-Z0-9]+$/i.test(gaId)) {
            tags.push(
                {
                    tag: 'script',
                    attrs: {
                        async: true,
                        src: `https://www.googletagmanager.com/gtag/js?id=${gaId}`,
                    },
                    injectTo: 'head',
                },
                {
                    tag: 'script',
                    children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}',{anonymize_ip:true});`,
                    injectTo: 'head',
                }
            );
        }

        return { html, tags };
    },
});

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), '');
    return {
        plugins: [react(), launchSeoHtmlPlugin(env)],
        build: {
            outDir: 'dist',
            rollupOptions: {
                output: {
                    manualChunks: {
                        'react-vendor': ['react', 'react-dom', 'react-router-dom'],
                        'firebase-vendor': ['firebase/app', 'firebase/auth', 'firebase/firestore'],
                        'ui-vendor': ['lucide-react'],
                    },
                },
            },
        },
    };
});
