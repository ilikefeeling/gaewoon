// THE 덕 (Thethek) — 144만 종 사주·일진 파라메트릭 도안 엔진 (1080×1620 고해상도 2:3 엽서 비율)
// 떠오르는 아침 해와 서운(瑞雲), 만개하는 황금 모란, 일월오봉 상승, 봄빛 매화 + 맑은 홍옥 낙관

import { SITUATION_CHIPS, getTodayIljin, computeDesignCode } from './luck_logic';

// 보완 오행(5)별 기운 포인트 컬러
const ELEMENT_AURA_COLOR = {
    wood: '#4A8B7C',
    fire: '#D6525E',
    earth: '#C4934E',
    metal: '#7E8F9C',
    water: '#3B73A8',
};

// 144만 종 파라메트릭 보조 레이어: 10천간 빛결 + 12지지 4모서리 문양 + 4계절 장식 + 60갑자 일진 궤도
const drawParametricSajuLayers = (ctx, W, H, sajuProfile, elemColor, accent, isForOther, iljin) => {
    const stemIdx = typeof sajuProfile?.dayStemIdx === 'number' ? sajuProfile.dayStemIdx : 0;
    const branchIdx = typeof sajuProfile?.dayBranchIdx === 'number' ? sajuProfile.dayBranchIdx : 0;
    const seasonKey = sajuProfile?.seasonKey || 'spring';
    const isMale = sajuProfile?.gender === 'male';

    // 1. 성별(음양 2)별 외곽·내부 프레임 (여성: 부드러운 곡선 라운드 / 남성: 단정한 직각 이중 프레임)
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 253, 248, 0.78)';
    ctx.lineWidth = isMale ? 5 : 4;
    if (isMale) {
        ctx.strokeRect(52, 52, W - 104, H - 104);
        ctx.strokeStyle = `${elemColor}66`;
        ctx.lineWidth = 2.5;
        ctx.strokeRect(70, 70, W - 140, H - 140);
    } else {
        ctx.beginPath();
        ctx.roundRect(52, 52, W - 104, H - 104, 42);
        ctx.stroke();
        ctx.strokeStyle = `${elemColor}55`;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(72, 72, W - 144, H - 144, 30);
        ctx.stroke();
    }
    ctx.restore();

    // 2. 보완 오행(5) × 10천간 배경 빛결·동심 궤도
    const cx = W / 2;
    const cy = 770;
    ctx.save();
    ctx.translate(cx, cy);
    const rayCount = 8 + stemIdx * 2; // 8, 10, 12, ..., 26갈래 고유 빛결
    const baseAngle = (stemIdx * Math.PI) / 10;
    ctx.strokeStyle = `${elemColor}28`;
    ctx.lineWidth = isMale ? 2.5 : 2;
    for (let i = 0; i < rayCount; i++) {
        const ang = baseAngle + (Math.PI * 2 * i) / rayCount;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 265, Math.sin(ang) * 265);
        ctx.lineTo(Math.cos(ang) * (350 + (i % 2) * 38), Math.sin(ang) * (350 + (i % 2) * 38));
        ctx.stroke();
    }
    // 오행 오라 링 + 60갑자 일진 천체 궤도 마커 (오늘 일진 위치 황금 점 강조)
    const auraR = 336 + (stemIdx % 3) * 14;
    ctx.strokeStyle = `${elemColor}55`;
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.arc(0, 0, auraR, 0, Math.PI * 2);
    ctx.stroke();

    const activeIljinIdx = typeof iljin?.cycleIdx === 'number' ? iljin.cycleIdx % 60 : 0;
    for (let i = 0; i < 60; i++) {
        const ang = -Math.PI / 2 + (Math.PI * 2 * i) / 60;
        const tx = Math.cos(ang) * auraR;
        const ty = Math.sin(ang) * auraR;
        const isCurrent = i === activeIljinIdx;
        if (isCurrent || i % 5 === 0) {
            ctx.fillStyle = isCurrent ? '#FFFDF8' : `${elemColor}66`;
            ctx.beginPath();
            ctx.arc(tx, ty, isCurrent ? 9 : 3.2, 0, Math.PI * 2);
            ctx.fill();
            if (isCurrent) {
                ctx.strokeStyle = accent;
                ctx.lineWidth = 3.5;
                ctx.stroke();
            }
        }
    }
    ctx.restore();

    // 3. 12지지(12)별 4모서리 수호 문양
    const corners = [
        [108, 108, 1, 1],
        [W - 108, 108, -1, 1],
        [108, H - 108, 1, -1],
        [W - 108, H - 108, -1, -1],
    ];
    const cornerVariant = branchIdx % 4;
    const cornerScale = 0.85 + Math.floor(branchIdx / 4) * 0.14;
    corners.forEach(([x, y, sx, sy]) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sx * cornerScale, sy * cornerScale);
        ctx.strokeStyle = `${elemColor}88`;
        ctx.fillStyle = `${elemColor}33`;
        ctx.lineWidth = 3;
        if (cornerVariant === 0) {
            ctx.beginPath();
            ctx.moveTo(0, 36);
            ctx.lineTo(0, 0);
            ctx.lineTo(36, 0);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(16, 16, 6, 0, Math.PI * 2);
            ctx.fill();
        } else if (cornerVariant === 1) {
            ctx.beginPath();
            ctx.moveTo(16, 0);
            ctx.lineTo(32, 16);
            ctx.lineTo(16, 32);
            ctx.lineTo(0, 16);
            ctx.closePath();
            ctx.stroke();
            ctx.fill();
        } else if (cornerVariant === 2) {
            ctx.beginPath();
            ctx.arc(0, 0, 30, 0, Math.PI / 2);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI / 2);
            ctx.stroke();
        } else {
            ctx.strokeRect(0, 0, 26, 26);
            ctx.beginPath();
            ctx.moveTo(26, 13);
            ctx.lineTo(44, 13);
            ctx.moveTo(13, 26);
            ctx.lineTo(13, 44);
            ctx.stroke();
        }
        ctx.restore();
    });

    // 4. 출생 계절(4)별 여백 미세 장식 (춘·하·추·동)
    const spots = [
        [176, 480], [W - 176, 510], [164, 1020], [W - 164, 995],
    ];
    spots.forEach(([px, py], i) => {
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((i * 0.7) + stemIdx * 0.2);
        ctx.fillStyle = 'rgba(255, 253, 248, 0.58)';
        ctx.strokeStyle = `${accent}66`;
        ctx.lineWidth = 2;
        if (seasonKey === 'spring') {
            // 봄 꽃잎
            ctx.beginPath();
            ctx.ellipse(0, 0, 14, 7, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (seasonKey === 'summer') {
            // 여름 햇살 점
            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(0, 0, 16, 0, Math.PI * 2);
            ctx.stroke();
        } else if (seasonKey === 'autumn') {
            // 가을 나뭇잎 호
            ctx.beginPath();
            ctx.moveTo(-14, 0);
            ctx.quadraticCurveTo(0, -14, 14, 0);
            ctx.quadraticCurveTo(0, 14, -14, 0);
            ctx.fill();
            ctx.stroke();
        } else {
            // 겨울 6각 눈결
            for (let k = 0; k < 3; k++) {
                const a = (Math.PI * k) / 3;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * -13, Math.sin(a) * -13);
                ctx.lineTo(Math.cos(a) * 13, Math.sin(a) * 13);
                ctx.stroke();
            }
        }
        ctx.restore();
    });

    // 5. 선물(대리 축원 2) 전용 상단 축원 인장 리본
    if (isForOther) {
        ctx.save();
        ctx.fillStyle = `${elemColor}E6`;
        ctx.beginPath();
        ctx.roundRect(W - 246, 98, 142, 42, 21);
        ctx.fill();
        ctx.fillStyle = '#FFFDF8';
        ctx.font = '700 20px "Gowun Batang", serif';
        ctx.textAlign = 'center';
        ctx.fillText('축원 · 贈', W - 175, 126);
        ctx.restore();
    }
};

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
        serial = 'THE-261230-0001',
        isForOther = false,
        designCode = null,
    } = options;

    const chip = SITUATION_CHIPS.find((c) => c.id === situationId) || SITUATION_CHIPS[0];
    const iljin = designCode?.iljin || getTodayIljin();
    const seedNum = hashString(`${situationId}:${keyword}:${sajuProfile?.birthLabel || ''}:${iljin.seed}:${serial}`);
    const p = chip.palette;
    const elemColor = ELEMENT_AURA_COLOR[sajuProfile?.missingKey] || p.accent;
    const resolvedDesign = designCode || computeDesignCode({ situationId, sajuProfile, isForOther, iljin });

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

    // Layer 1: 144만 종 사주·일진 변수 고유 도안 레이어
    drawParametricSajuLayers(ctx, W, H, sajuProfile, elemColor, p.accent, isForOther, iljin);

    // 상단 메타: 실제 사주 일주 · 오늘 60갑자 일진 · 보완 오행
    ctx.fillStyle = p.ink;
    ctx.font = '700 26px "Gowun Batang", serif';
    ctx.textAlign = 'center';
    const topMetaText = sajuProfile
        ? `${sajuProfile.dayPillarKr}(${sajuProfile.dayPillarHanja}) · ${iljin.nameKr}(${iljin.hanja}) · ${sajuProfile.missingElement} 보완`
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

    ctx.fillStyle = 'rgba(255, 253, 248, 0.86)';
    ctx.font = '600 22px "Pretendard Variable", sans-serif';
    ctx.fillText(`THE 덕 · ${resolvedDesign.label}/144만 · ${serial}`, 120, 1466);

    drawCinnabarSeal(ctx, sajuProfile?.name || recipientName || keyword || chip.shortLabel, W - 244, 1356, 124, p.seal);

    return canvas.toDataURL('image/jpeg', 0.86);
};
