import { LocalNotifications } from '@capacitor/local-notifications';
import { Capacitor } from '@capacitor/core';

export const scheduleLuckyTimeNotification = async () => {
    if (!Capacitor.isNativePlatform()) {
        return;
    }

    try {
        const perm = await LocalNotifications.requestPermissions();
        if (perm.display !== 'granted') return;

        await LocalNotifications.cancel({ notifications: [{ id: 777 }] });

        await LocalNotifications.schedule({
            notifications: [
                {
                    title: 'THE 덕 (Thethek) · 오늘의 고요한 확인',
                    body: '잠시 숨을 고르고, 나만의 비밀 보관함을 조용히 확인해 보세요.',
                    id: 777,
                    schedule: {
                        on: { hour: 8, minute: 30 },
                        allowWhileIdle: true,
                    },
                },
            ],
        });
    } catch (e) {
        if (import.meta.env.DEV) console.error('Notification Scheduling Error:', e);
    }
};
