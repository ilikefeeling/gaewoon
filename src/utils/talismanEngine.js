// 개운당 — 희망의 여명(黎明) 도안 엔진 (1080×1620 고해상도 2:3 엽서 비율)
// 떠오르는 아침 해와 서운(瑞雲), 만개하는 황금 모란, 일월오봉 상승, 봄빛 매화 + 맑은 홍옥 낙관

import { SITUATION_CHIPS, getTodayIljin } from './luck_logic';

const hashString = (str) => {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
};

// 희망을 상징하는 밝고 영롱한 한국적 도안 4종
const drawHopefulMotif = (ctx, motif, cx, cy, accent, ink) => {
    ctx.save();
    ctx.translate(cx, cy);

    if (motif === 'sunrise') {
        // 떠오르는 아침 해 + 빛줄기 + 상서로운 구름(서운 瑞雲)
        const sunGlow = ctx.createRadialGradient(0, -30, 10, 0, -30, 260);
        sunGlow.addColorStop(0, 'rgba(255, 253, 245, 0.95)');
        sunGlow.addColorStop(0.45, 'rgba(255, 224, 140, 0.65)');
        sunGlow.addColorStop(1, 'rgba(255, 224, 140, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(0, -30, 260, 0, Math.PI * 2);
        ctx.fill();

        // 12갈래 부드러운 햇살 광선
        ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
        ctx.lineWidth = 5;
        ctx.lineCap = 'round';
        for (let i = 0; i < 12; i++) {
            const ang = (Math.PI * 2 * i) / 12;
            ctx.beginPath();
            ctx.moveTo(Math.cos(ang) * 112, -30 + Math.sin(ang) * 112);
            ctx.lineTo(Math.cos(ang) * 192, -30 + Math.sin(ang) * 192);
            ctx.stroke();
        }

        // 태양 코어
        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath();
        ctx.arc(0, -30, 82, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = accent;
        ctx.lineWidth = 5;
        ctx.stroke();

        // 하단 서운(瑞雲) 구름 곡선
        ctx.fillStyle = 'rgba(255, 253, 248, 0.88)';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(-190, 125);
        ctx.bezierCurveTo(-190, 75, -110, 65, -75, 95);
        ctx.bezierCurveTo(-45, 45, 45, 45, 75, 95);
        ctx.bezierCurveTo(110, 65, 190, 75, 190, 125);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    } else if (motif === 'peony') {
        // 만개하는 황금 모란꽃 + 빛의 후광
        const glow = ctx.createRadialGradient(0, 0, 20, 0, 0, 240);
        glow.addColorStop(0, 'rgba(255, 253, 245, 0.9)');
        glow.addColorStop(1, 'rgba(255, 245, 200, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 240, 0, Math.PI * 2);
        ctx.fill();

        const petals = 8;
        for (let i = 0; i < petals; i++) {
            ctx.save();
            ctx.rotate((Math.PI * 2 * i) / petals);
            ctx.fillStyle = i % 2 === 0 ? 'rgba(255, 253, 248, 0.92)' : 'rgba(255, 238, 178, 0.85)';
            ctx.strokeStyle = accent;
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.moveTo(0, -18);
            ctx.bezierCurveTo(68, -72, 74, -172, 0, -200);
            ctx.bezierCurveTo(-74, -172, -68, -72, 0, -18);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.fillStyle = '#F2B705';
        ctx.beginPath();
        ctx.arc(0, 0, 34, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFDF8';
        ctx.lineWidth = 5;
        ctx.stroke();
    } else if (motif === 'peaks') {
        // 일월오봉도(떠오르는 해 + 맑은 3봉우리 + 상승 물결)
        const sunGlow = ctx.createRadialGradient(0, -110, 10, 0, -110, 170);
        sunGlow.addColorStop(0, 'rgba(255, 250, 224, 0.95)');
        sunGlow.addColorStop(1, 'rgba(255, 250, 224, 0)');
        ctx.fillStyle = sunGlow;
        ctx.beginPath();
        ctx.arc(0, -110, 170, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFDF8';
        ctx.beginPath();
        ctx.arc(0, -110, 58, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#F2B705';
        ctx.lineWidth = 5;
        ctx.stroke();

        // 상승하는 3개의 산봉우리
        const drawPeak = (px, py, w, h, fill) => {
            ctx.fillStyle = fill;
            ctx.strokeStyle = '#FFFDF8';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(px - w / 2, py);
            ctx.quadraticCurveTo(px, py - h, px + w / 2, py);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        };
        drawPeak(-115, 130, 180, 230, 'rgba(255, 253, 248, 0.45)');
        drawPeak(115, 130, 180, 230, 'rgba(255, 253, 248, 0.45)');
        drawPeak(0, 130, 230, 310, 'rgba(255, 253, 248, 0.85)');

        // 잔잔한 물결 아크
        ctx.strokeStyle = '#FFFDF8';
        ctx.lineWidth = 4;
        for (let r = 80; r <= 145; r += 32) {
            ctx.beginPath();
            ctx.arc(0, 195, r, Math.PI * 1.18, Math.PI * 1.82);
            ctx.stroke();
        }
    } else if (motif === 'voyage') {
        // 순풍(順風) 여행 나침반 별빛 + 부드러운 구름 아크
        const glow = ctx.createRadialGradient(0, -10, 14, 0, -10, 235);
        glow.addColorStop(0, 'rgba(255, 253, 250, 0.96)');
        glow.addColorStop(0.55, 'rgba(218, 238, 255, 0.55)');
        glow.addColorStop(1, 'rgba(218, 238, 255, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, -10, 235, 0, Math.PI * 2);
        ctx.fill();

        // 4방위 맑은 나침반 별 (길 안내 상징)
        ctx.fillStyle = '#FFFDFB';
        ctx.strokeStyle = accent;
        ctx.lineWidth = 4.5;
        ctx.beginPath();
        ctx.moveTo(0, -195);
        ctx.lineTo(36, -46);
        ctx.lineTo(185, -10);
        ctx.lineTo(36, 26);
        ctx.lineTo(0, 175);
        ctx.lineTo(-36, 26);
        ctx.lineTo(-185, -10);
        ctx.lineTo(-36, -46);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // 대각선 보조 별빛
        ctx.strokeStyle = 'rgba(255, 253, 250, 0.85)';
        ctx.lineWidth = 4;
        [-1, 1].forEach((dx) => {
            [-1, 1].forEach((dy) => {
                ctx.beginPath();
                ctx.moveTo(0, -10);
                ctx.lineTo(dx * 92, -10 + dy * 92);
                ctx.stroke();
            });
        });

        // 중앙 황금 코어
        ctx.fillStyle = '#F2B705';
        ctx.beginPath();
        ctx.arc(0, -10, 26, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#FFFDFB';
        ctx.lineWidth = 4;
        ctx.stroke();

        // 하단 순풍 물결 2줄
        ctx.strokeStyle = 'rgba(255, 253, 250, 0.85)';
        ctx.lineWidth = 4.5;
        ctx.lineCap = 'round';
        [155, 190].forEach((y, idx) => {
            ctx.beginPath();
            ctx.moveTo(-140 + idx * 24, y);
            ctx.quadraticCurveTo(-50, y - 22, 0, y);
            ctx.quadraticCurveTo(50, y + 22, 140 - idx * 24, y);
            ctx.stroke();
        });
    } else {
        // 봄빛 매화(5잎 꽃 + 따뜻한 빛의 고리)
        const glow = ctx.createRadialGradient(0, 0, 18, 0, 0, 235);
        glow.addColorStop(0, 'rgba(255, 253, 248, 0.92)');
        glow.addColorStop(1, 'rgba(255, 224, 220, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(0, 0, 235, 0, Math.PI * 2);
        ctx.fill();

        for (let i = 0; i < 5; i++) {
            ctx.save();
            ctx.rotate((Math.PI * 2 * i) / 5 - Math.PI / 2);
            ctx.fillStyle = 'rgba(255, 253, 248, 0.92)';
            ctx.strokeStyle = accent;
            ctx.lineWidth = 4.5;
            ctx.beginPath();
            ctx.arc(0, -108, 72, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }
        ctx.fillStyle = '#F2B705';
        ctx.beginPath();
        ctx.arc(0, 0, 32, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = ink;
        ctx.lineWidth = 2;
        ctx.stroke();
    }

    ctx.restore();
};

// 맑은 홍옥(紅玉) 2×2 전각 낙관
const drawCinnabarSeal = (ctx, text, x, y, size, sealColor = '#E04F3E') => {
    const clean = (text || '개운').replace(/\s+/g, '').slice(0, 4);
    const chars = clean.length === 1 ? [clean, '희', '망', '인']
        : clean.length === 2 ? [clean[0], clean[1], '길', '인']
        : clean.length === 3 ? [clean[0], clean[1], clean[2], '인']
        : [clean[0], clean[1], clean[2], clean[3]];

    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = sealColor;
    ctx.beginPath();
    ctx.roundRect(0, 0, size, size, 14);
    ctx.fill();

    ctx.strokeStyle = 'rgba(255, 253, 248, 0.55)';
    ctx.lineWidth = 2.5;
    ctx.strokeRect(8, 8, size - 16, size - 16);

    ctx.fillStyle = '#FFFDF8';
    ctx.font = `700 ${Math.floor(size * 0.34)}px "Gowun Batang", serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const q = size / 4;
    ctx.fillText(chars[0], q, q + 2);
    ctx.fillText(chars[1], q * 3, q + 2);
    ctx.fillText(chars[2], q, q * 3 + 2);
    ctx.fillText(chars[3], q * 3, q * 3 + 2);
    ctx.restore();
};

export const renderTalismanToCanvas = (canvas, options = {}) => {
    if (!canvas) return null;
    const {
        situationId = 'ward',
        keyword = '',
        recipientName = '',
        sajuProfile = null,
        serial = 'SEAL-261230-001',
    } = options;

    const chip = SITUATION_CHIPS.find((c) => c.id === situationId) || SITUATION_CHIPS[0];
    const iljin = getTodayIljin();
    const seedNum = hashString(`${situationId}:${keyword}:${sajuProfile?.birthLabel || ''}:${iljin.seed}:${serial}`);
    const p = chip.palette;

    const W = 1080;
    const H = 1620;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Layer 0: 밝고 따뜻한 여명 그라데이션
    const bgGrad = ctx.createLinearGradient(0, 0, 0, H);
    bgGrad.addColorStop(0, p.bgStart);
    bgGrad.addColorStop(0.55, p.bgMid);
    bgGrad.addColorStop(1, p.bgEnd);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // 이중 화이트-골드 프레임
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.72)';
    ctx.lineWidth = 4;
    ctx.strokeRect(52, 52, W - 104, H - 104);

    ctx.strokeStyle = `${p.accent}44`;
    ctx.lineWidth = 2;
    ctx.strokeRect(72, 72, W - 144, H - 144);

    // 상단 메타: 실제 사주 일주·보완 오행 (없으면 오늘 일진)
    ctx.fillStyle = p.ink;
    ctx.font = '700 27px "Gowun Batang", serif';
    ctx.textAlign = 'center';
    const topMetaText = sajuProfile
        ? `${sajuProfile.dayPillarKr}(${sajuProfile.dayPillarHanja}) · ${sajuProfile.missingElement} 보완`
        : `${iljin.dateLabel} · ${iljin.nameKr}(${iljin.hanja}) · ${iljin.element}`;
    ctx.fillText(topMetaText, W / 2, 162);

    // 메인 타이틀 (성명 또는 소중한 사람 이름 각인)
    const ownerLabel = (sajuProfile?.name || recipientName || '').trim();
    if (ownerLabel) {
        ctx.fillStyle = p.accent;
        ctx.font = '700 32px "Gowun Batang", serif';
        ctx.fillText(`${ownerLabel.slice(0, 10)} 님을 위한`, W / 2, 232);
        ctx.fillStyle = p.ink;
        ctx.font = '700 72px "Gowun Batang", serif';
        ctx.fillText(chip.headline, W / 2, 316);
    } else {
        ctx.fillStyle = p.ink;
        ctx.font = '700 76px "Gowun Batang", serif';
        ctx.fillText(chip.headline, W / 2, 290);
    }

    // 중앙 오행 빛의 원 + 희망 도안
    const cx = W / 2;
    const cy = 770;
    const rot = ((seedNum % 360) * Math.PI) / 180;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.55)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 14]);
    ctx.beginPath();
    ctx.arc(0, 0, 310, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();

    drawHopefulMotif(ctx, chip.motif, cx, cy, p.accent, p.ink);

    // 나만의 희망 다짐 각인
    const vow = keyword && keyword.trim() ? keyword.trim().slice(0, 14) : iljin.aura;
    ctx.fillStyle = 'rgba(255, 253, 248, 0.88)';
    ctx.strokeStyle = p.accent;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 270, 1178, 540, 92, 46);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = p.ink;
    ctx.font = '700 38px "Gowun Batang", serif';
    ctx.fillText(vow, cx, 1236);

    // 하단 문구 + 홍옥 낙관
    ctx.fillStyle = '#FFFDF8';
    ctx.font = '700 28px "Gowun Batang", serif';
    ctx.textAlign = 'left';
    ctx.fillText('남에게 보이지 않을 때 빛이 머뭅니다', 120, 1418);

    ctx.fillStyle = 'rgba(255, 253, 248, 0.82)';
    ctx.font = '600 22px "Pretendard Variable", sans-serif';
    ctx.fillText(`THE 덕 · Thethek · ${serial}`, 120, 1466);

    drawCinnabarSeal(ctx, sajuProfile?.name || recipientName || keyword || chip.shortLabel, W - 244, 1356, 124, p.seal);

    return canvas.toDataURL('image/jpeg', 0.86);
};
