/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                hanji: {
                    bg: '#FFFDFB',
                    surface: '#FFFFFF',
                    warm: '#FDF3F0',
                    border: '#F1E2DD',
                    ink: '#2E2224',
                    muted: '#7D6A6E',
                    // 20~40대 여성 타깃: 우아하고 희망적인 피어니 로즈 & 로즈골드
                    celadon: '#C85A6B',
                    'celadon-dark': '#B04657',
                    'celadon-soft': '#FCECEE',
                    // 맑은 산호(코랄) 낙관
                    cinnabar: '#D6525E',
                    'cinnabar-soft': '#FDF0F1',
                    // 샴페인 로즈골드
                    brass: '#D4A373',
                    'brass-soft': '#FBF4EC',
                    // 소프트 세이지 포인트
                    jade: '#4A8B7C',
                    'jade-soft': '#EDF6F3',
                },
            },
            fontFamily: {
                sans: ['"Pretendard Variable"', 'Pretendard', '"Apple SD Gothic Neo"', '"Malgun Gothic"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
                serif: ['"Gowun Batang"', '"AppleMyungjo"', '"Batang"', 'Georgia', 'serif'],
                korean: ['"Gowun Batang"', '"Pretendard Variable"', '"AppleMyungjo"', 'serif'],
                display: ['"Gowun Batang"', '"Pretendard Variable"', '"AppleMyungjo"', 'serif'],
            },
            boxShadow: {
                'hanji': '0 14px 36px -12px rgba(200, 90, 107, 0.14), 0 4px 12px rgba(46, 34, 36, 0.04)',
                'hanji-lg': '0 22px 48px -12px rgba(200, 90, 107, 0.24), 0 8px 20px -6px rgba(46, 34, 36, 0.05)',
                'hanji-card': '0 4px 14px rgba(200, 90, 107, 0.07)',
            },
            animation: {
                'fade-in': 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                'slide-up': 'slideUp 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                'breathe': 'breathe 4s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' },
                },
                slideUp: {
                    '0%': { transform: 'translateY(14px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' },
                },
                breathe: {
                    '0%, 100%': { transform: 'scale(1)', opacity: '0.92' },
                    '50%': { transform: 'scale(1.04)', opacity: '1' },
                },
            }
        },
    },
    plugins: [],
}
