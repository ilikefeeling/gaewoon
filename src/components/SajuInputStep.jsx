import React, { useMemo } from 'react';
import { ArrowLeft, ShieldCheck, Sun, ChevronRight, Lock } from 'lucide-react';
import {
    SITUATION_CHIPS,
    RECIPIENT_PROFILES,
    BIRTH_HOUR_OPTIONS,
    calculateSajuProfile,
    buildTalismanFingerprint,
    computeDesignCode,
    getTodayIljin,
    getTomorrowIljin,
} from '../utils/luck_logic';

const getDaysInMonth = (year, month) => new Date(Number(year) || 1993, Number(month) || 1, 0).getDate();

const SajuInputStep = ({
    situationId,
    setSituationId,
    isForOther,
    recipientRole,
    setRecipientRole,
    keyword,
    setKeyword,
    sajuForm,
    setSajuForm,
    savedTalismans = [],
    onOpenStorage,
    onBack,
    onSubmit,
}) => {
    const chip = SITUATION_CHIPS.find((c) => c.id === situationId) || SITUATION_CHIPS[0];
    const activeRecipient = RECIPIENT_PROFILES.find((r) => r.id === recipientRole) || RECIPIENT_PROFILES[0];

    const years = useMemo(() => Array.from({ length: 90 }, (_, i) => 2026 - i), []);
    const months = useMemo(() => Array.from({ length: 12 }, (_, i) => i + 1), []);
    const maxDay = getDaysInMonth(sajuForm.birthYear, sajuForm.birthMonth);
    const days = useMemo(() => Array.from({ length: maxDay }, (_, i) => i + 1), [maxDay]);

    const safeDay = Math.min(Number(sajuForm.birthDay) || 1, maxDay);
    const todayIljin = useMemo(() => getTodayIljin(), []);
    const tomorrowIljin = useMemo(() => getTomorrowIljin(), []);
    const liveSaju = useMemo(
        () => calculateSajuProfile({ ...sajuForm, birthDay: safeDay }),
        [sajuForm, safeDay]
    );
    const liveDesignCode = useMemo(
        () => computeDesignCode({ situationId, sajuProfile: liveSaju, isForOther, iljin: todayIljin }),
        [situationId, liveSaju, isForOther, todayIljin]
    );
    const existingDuplicate = useMemo(() => {
        if (!sajuForm.name.trim()) return null;
        const fp = buildTalismanFingerprint({
            situationId,
            sajuForm: { ...sajuForm, birthDay: safeDay },
            targetMode: isForOther ? 'other' : 'self',
            iljin: todayIljin,
        });
        return savedTalismans.find((item) => item.fingerprint && item.fingerprint === fp) || null;
    }, [situationId, sajuForm, safeDay, isForOther, savedTalismans, todayIljin]);

    const handleSelectRecipient = (roleId) => {
        setRecipientRole(roleId);
        const prof = RECIPIENT_PROFILES.find((r) => r.id === roleId);
        if (prof) {
            setSituationId(prof.suggestedTheme);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!sajuForm.name.trim()) return;
        onSubmit({ ...sajuForm, birthDay: safeDay });
    };

    const selectClass =
        'w-full px-3 py-3 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-semibold text-hanji-ink focus:border-hanji-celadon focus:bg-white transition-colors tabular-nums';

    return (
        <div className="min-h-screen bg-hanji-bg hanji-texture text-hanji-ink safe-area-p pb-14">
            <header className="max-w-lg w-full mx-auto flex items-center justify-between py-3 mb-4">
                <button
                    type="button"
                    onClick={onBack}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-hanji-muted hover:text-hanji-ink transition-colors px-2 py-1.5 rounded-lg"
                >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>돌아가기</span>
                </button>
                <span className="px-3 py-1 rounded-full bg-hanji-celadon-soft text-hanji-celadon text-xs font-bold">
                    {chip.headline}
                </span>
            </header>

            <main className="max-w-lg w-full mx-auto animate-slide-up">
                <form
                    onSubmit={handleSubmit}
                    className="rounded-[28px] bg-hanji-surface border border-hanji-border p-6 sm:p-7 shadow-hanji space-y-5"
                >
                    <div className="space-y-1.5">
                        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-hanji-celadon">
                            <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>맞춤 사주 기입 · 외부 비공개</span>
                        </div>
                        <h1 className="font-serif text-2xl font-bold text-hanji-ink leading-snug whitespace-pre-line">
                            {isForOther
                                ? '소중한 분의 사주에 맞춘\n부적을 정성껏 만듭니다'
                                : '내 사주팔자에 맞춰 부족한 기운을 채운 나만의 부적을 만듭니다'}
                        </h1>
                    </div>

                    {/* 소중한 사람 모드일 때: 대상 선택 + 부적 주제 선택 */}
                    {isForOther && (
                        <div className="space-y-3 p-3.5 rounded-2xl bg-hanji-bg border border-hanji-border">
                            <div className="space-y-1.5">
                                <span className="block text-[11px] font-bold text-hanji-muted">누구를 위한 부적인가요?</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {RECIPIENT_PROFILES.map((prof) => (
                                        <button
                                            key={prof.id}
                                            type="button"
                                            aria-pressed={recipientRole === prof.id}
                                            onClick={() => handleSelectRecipient(prof.id)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                                                recipientRole === prof.id
                                                    ? 'bg-hanji-celadon text-white border-hanji-celadon'
                                                    : 'bg-white text-hanji-ink border-hanji-border hover:border-hanji-celadon/50'
                                            }`}
                                        >
                                            {prof.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="space-y-1.5">
                                <span className="block text-[11px] font-bold text-hanji-muted">부적 주제</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {SITUATION_CHIPS.map((c) => (
                                        <button
                                            key={c.id}
                                            type="button"
                                            aria-pressed={situationId === c.id}
                                            onClick={() => setSituationId(c.id)}
                                            className={`px-3 py-2 rounded-lg text-xs font-bold border transition-colors ${
                                                situationId === c.id
                                                    ? 'bg-hanji-celadon-soft text-hanji-celadon border-hanji-celadon/40'
                                                    : 'bg-white text-hanji-muted border-hanji-border'
                                            }`}
                                        >
                                            {c.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 성명 + 성별 */}
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <div className="sm:col-span-7 space-y-1.5">
                            <label htmlFor="saju-name" className="block text-xs font-bold text-hanji-muted">
                                {isForOther ? `${activeRecipient.label} 성명 (필수)` : '성명 (필수)'}
                            </label>
                            <input
                                id="saju-name"
                                name="name"
                                type="text"
                                required
                                maxLength={12}
                                autoComplete="off"
                                value={sajuForm.name}
                                onChange={(e) => setSajuForm((prev) => ({ ...prev, name: e.target.value }))}
                                placeholder={isForOther ? '예: 배우자·가족·친구 성함' : '예: 김서연'}
                                className="w-full px-4 py-3 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-semibold text-hanji-ink placeholder:text-hanji-muted/60 focus:border-hanji-celadon focus:bg-white transition-colors"
                            />
                        </div>

                        <div className="sm:col-span-5 space-y-1.5">
                            <span className="block text-xs font-bold text-hanji-muted">성별</span>
                            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-hanji-bg border border-hanji-border">
                                {[
                                    { id: 'female', label: '여성' },
                                    { id: 'male', label: '남성' },
                                ].map((g) => (
                                    <button
                                        key={g.id}
                                        type="button"
                                        aria-pressed={sajuForm.gender === g.id}
                                        onClick={() => setSajuForm((prev) => ({ ...prev, gender: g.id }))}
                                        className={`py-2 rounded-lg text-xs font-bold transition-colors ${
                                            sajuForm.gender === g.id
                                                ? 'bg-hanji-celadon text-white shadow-hanji-card'
                                                : 'text-hanji-muted hover:text-hanji-ink'
                                        }`}
                                    >
                                        {g.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* 생년월일 (양력/음력 + 연·월·일) */}
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label htmlFor="saju-year" className="text-xs font-bold text-hanji-muted">
                                생년월일
                            </label>
                            <span className="px-2.5 py-0.5 rounded-full bg-hanji-bg border border-hanji-border text-[11px] font-bold text-hanji-celadon">
                                양력 기준
                            </span>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                            <select
                                id="saju-year"
                                aria-label="출생 연도"
                                value={sajuForm.birthYear}
                                onChange={(e) => setSajuForm((prev) => ({ ...prev, birthYear: Number(e.target.value) }))}
                                className={selectClass}
                            >
                                {years.map((y) => (
                                    <option key={y} value={y}>{y}년</option>
                                ))}
                            </select>

                            <select
                                aria-label="출생 월"
                                value={sajuForm.birthMonth}
                                onChange={(e) => setSajuForm((prev) => ({ ...prev, birthMonth: Number(e.target.value) }))}
                                className={selectClass}
                            >
                                {months.map((m) => (
                                    <option key={m} value={m}>{m}월</option>
                                ))}
                            </select>

                            <select
                                aria-label="출생 일"
                                value={safeDay}
                                onChange={(e) => setSajuForm((prev) => ({ ...prev, birthDay: Number(e.target.value) }))}
                                className={selectClass}
                            >
                                {days.map((d) => (
                                    <option key={d} value={d}>{d}일</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* 태어난 시간 (12지지 + 시간 모름) */}
                    <div className="space-y-1.5">
                        <label htmlFor="saju-hour" className="block text-xs font-bold text-hanji-muted">
                            태어난 시간 <span className="font-medium text-hanji-celadon">(모르면 ‘시간 모름’ 선택)</span>
                        </label>
                        <select
                            id="saju-hour"
                            value={sajuForm.birthHourId}
                            onChange={(e) => setSajuForm((prev) => ({ ...prev, birthHourId: e.target.value }))}
                            className={selectClass}
                        >
                            {BIRTH_HOUR_OPTIONS.map((opt) => (
                                <option key={opt.id} value={opt.id}>{opt.label}</option>
                            ))}
                        </select>
                    </div>

                    {/* 마음속 다짐 (선택) */}
                    <div className="space-y-1.5">
                        <label htmlFor="saju-vow" className="block text-xs font-bold text-hanji-muted">
                            마음속 다짐 <span className="font-medium text-hanji-muted/75">(선택)</span>
                        </label>
                        <input
                            id="saju-vow"
                            type="text"
                            maxLength={14}
                            autoComplete="off"
                            value={keyword}
                            onChange={(e) => setKeyword(e.target.value)}
                            placeholder={isForOther ? activeRecipient.placeholder : chip.placeholder}
                            className="w-full px-4 py-3 rounded-xl bg-hanji-bg border border-hanji-border text-sm font-medium text-hanji-ink placeholder:text-hanji-muted/60 focus:border-hanji-celadon focus:bg-white transition-colors"
                        />
                    </div>

                    {/* 실시간 만세력 + 일진(하루 1장 · 144만 종) 고유 도안 코드 프리뷰 */}
                    <div className="rounded-2xl bg-hanji-warm/70 border border-hanji-border p-3.5 space-y-1">
                        <div className="flex items-center justify-between text-xs font-bold">
                            <span className="text-hanji-celadon">만세력 · 오늘 {todayIljin.nameKr}({todayIljin.hanja}) 판독</span>
                            <span className="text-hanji-ink tabular-nums">
                                {liveSaju.dayPillarKr}({liveSaju.dayPillarHanja}) · {liveSaju.seasonLabel}
                            </span>
                        </div>
                        <p className="text-xs text-hanji-muted leading-relaxed">
                            보완 오행 <strong className="text-hanji-ink">{liveSaju.missingElement}</strong> ({liveSaju.missingMeaning}) ·{' '}
                            <strong className="text-hanji-celadon tabular-nums">144만 종 중 {liveDesignCode.label}</strong> 고유 도안
                        </p>
                    </div>

                    {/* 2안 + 일진 주기: 같은 날 중복 발행 완전 차단, 내일 새 일진(00:00) 재방문 유도 고지 */}
                    {existingDuplicate ? (
                        <div className="space-y-2.5 pt-1">
                            <div className="p-3.5 rounded-2xl bg-hanji-celadon-soft/80 border border-hanji-celadon/30 text-xs space-y-1.5" role="alert">
                                <p className="font-bold text-hanji-celadon">
                                    오늘 {todayIljin.nameKr}({todayIljin.hanja})에 이미 간직 중인 고유 부적입니다 ({existingDuplicate.serial})
                                </p>
                                <p className="text-hanji-ink/90 leading-relaxed">
                                    같은 일진(하루) 내 동일 부적은 1장만 발행됩니다.<br />
                                    <strong>내일 새 일진 {tomorrowIljin.nameKr}({tomorrowIljin.hanja} · 00:00)</strong>에 새로운 기운의 부적을 발행해 보세요.
                                </p>
                                <p className="text-[11px] text-hanji-muted">
                                    오늘은 다른 주제({SITUATION_CHIPS.filter((c) => c.id !== situationId).map((c) => c.shortLabel).join('·')})나 소중한 분의 부적을 바로 만드실 수 있습니다.
                                </p>
                            </div>
                            <button
                                type="button"
                                data-testid="duplicate-go-storage-btn"
                                onClick={onOpenStorage}
                                className="w-full py-4 px-6 rounded-2xl sunrise-cta text-white font-bold text-base flex items-center justify-center gap-2 shadow-hanji-lg transition-transform active:scale-[0.98]"
                            >
                                <Lock className="w-4 h-4" aria-hidden="true" />
                                <span>이미 간직 중인 부적 보러가기</span>
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                        </div>
                    ) : (
                        <div className="space-y-2 pt-1">
                            <button
                                type="submit"
                                data-testid="saju-submit-btn"
                                disabled={!sajuForm.name.trim()}
                                className="w-full py-4 px-6 rounded-2xl sunrise-cta text-white font-bold text-base disabled:opacity-45 flex items-center justify-center gap-2 shadow-hanji-lg transition-transform active:scale-[0.98]"
                            >
                                <Sun className="w-4 h-4 text-[#FFF3C4]" aria-hidden="true" />
                                <span>부적 만들고 조용히 간직하기</span>
                                <ChevronRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                            <p className="flex items-center justify-center gap-1.5 text-[11px] text-hanji-muted text-center">
                                <ShieldCheck className="w-3.5 h-3.5 text-hanji-celadon shrink-0" aria-hidden="true" />
                                <span>사주 정보는 기기 내 무료 제작에만 쓰이며, 실물 등기 주문 시에만 제작용 요약 정보가 암호화 전송됩니다</span>
                            </p>
                        </div>
                    )}
                </form>
            </main>
        </div>
    );
};

export default SajuInputStep;
