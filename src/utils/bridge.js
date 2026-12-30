// Haptic feedback bridge (safe no-op on browsers without Vibration API)
export const Bridge = {
    vibrate: (duration = 50) => {
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
            navigator.vibrate(duration);
        }
    },
};
