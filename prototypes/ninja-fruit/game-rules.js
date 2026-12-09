(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.NinjaRules = factory();
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    const FRUIT_TYPES = [
        { id: 'apple', name: 'Jabłko', enName: 'Apple', color: '#ff4757', innerColor: '#ffeaa7', emoji: '🍎', points: 100 },
        { id: 'banana', name: 'Banan', enName: 'Banana', color: '#ffd32a', innerColor: '#fff8d6', emoji: '🍌', points: 80 },
        { id: 'strawberry', name: 'Truskawka', enName: 'Strawberry', color: '#ff6b81', innerColor: '#ffcccc', emoji: '🍓', points: 120 },
        { id: 'grape', name: 'Winogrona', enName: 'Grapes', color: '#9b59b6', innerColor: '#e8daef', emoji: '🍇', points: 60 },
        { id: 'orange', name: 'Pomarańcza', enName: 'Orange', color: '#ffa502', innerColor: '#ffd280', emoji: '🍊', points: 90 },
        { id: 'watermelon', name: 'Arbuz', enName: 'Watermelon', color: '#2ed573', innerColor: '#ff4757', emoji: '🍉', points: 150 },
        { id: 'cherry', name: 'Wiśnie', enName: 'Cherry', color: '#e84118', innerColor: '#ffcccc', emoji: '🍒', points: 110 },
        { id: 'pineapple', name: 'Ananas', enName: 'Pineapple', color: '#fbc531', innerColor: '#fff3b0', emoji: '🍍', points: 140 },
        { id: 'peach', name: 'Brzoskwinia', enName: 'Peach', color: '#ff7f50', innerColor: '#ffd8be', emoji: '🍑', points: 85 },
        { id: 'pear', name: 'Gruszka', enName: 'Pear', color: '#a3cb38', innerColor: '#f5f6fa', emoji: '🍐', points: 70 },
        { id: 'kiwi', name: 'Kiwi', enName: 'Kiwi', color: '#7bed9f', innerColor: '#d2f8d2', emoji: '🥝', points: 95 },
        { id: 'mango', name: 'Mango', enName: 'Mango', color: '#ffa801', innerColor: '#ffe082', emoji: '🥭', points: 130 }
    ];

    const DIFFICULTY_PRESETS = {
        easy: { intervalScale: 1.25, bombScale: 0.65 },
        normal: { intervalScale: 1.0, bombScale: 1.0 },
        fast: { intervalScale: 0.78, bombScale: 1.3 }
    };

    const BLADE_STYLES = [
        { id: 'cyan', label: '💎 Cyjan', color: '#00e5ff' },
        { id: 'fire', label: '🔥 Ogień', color: '#ff6b00' },
        { id: 'rainbow', label: '🌈 Tęcza', color: 'rainbow' },
        { id: 'gold', label: '👑 Złoto', color: '#ffd32a' }
    ];

    const RECIPES = [
        { name: 'Koktajl Leśny', unlockBlade: 'fire', reqs: { apple: 5, strawberry: 5 } },
        { name: 'Tropikalny Mix', unlockBlade: 'rainbow', reqs: { banana: 6, orange: 6 } },
        { name: 'Arbuzowa Fala', unlockBlade: 'gold', reqs: { watermelon: 6, grape: 8 } }
    ];

    const EDU_CHALLENGES = [
        { category: 'colors', label: 'Czerwone (🍎 🍓 🍒)', match: (t) => ['apple', 'strawberry', 'cherry'].includes(t.id), target: 4 },
        { category: 'colors', label: 'Żółte/Pomarańcz. (🍌 🍊 🍍 🥭)', match: (t) => ['banana', 'orange', 'pineapple', 'mango'].includes(t.id), target: 4 },
        { category: 'math', label: 'Za 100+ pkt! (🍎 🍒 🍓 🥭 🍍 🍉)', match: (t) => t.points >= 100, target: 4 },
        { category: 'colors', label: 'Zielone/Fiolet (🍇 🍉 🍐 🥝)', match: (t) => ['grape', 'watermelon', 'pear', 'kiwi'].includes(t.id), target: 4 }
    ];

    const ENGLISH_EDU_CHALLENGES = FRUIT_TYPES.map((f) => ({
        category: 'english',
        label: `Cut: ${f.enName}! (${f.emoji})`,
        fruitId: f.id,
        match: (t) => t.id === f.id,
        target: 4
    }));

    function getEduChallenges(category = 'all', targetOverride = 4) {
        const target = [3, 4, 6, 8].includes(Number(targetOverride)) ? Number(targetOverride) : 4;
        let pool;
        if (category === 'english') {
            pool = ENGLISH_EDU_CHALLENGES;
        } else if (category === 'colors' || category === 'math') {
            pool = EDU_CHALLENGES.filter((ch) => ch.category === category);
        } else {
            pool = [...EDU_CHALLENGES, ...ENGLISH_EDU_CHALLENGES.slice(0, 4)];
        }
        return pool.map((ch) => ({ ...ch, target }));
    }

    const VOICE_MODES = ['off', 'pl', 'en', 'both'];

    function getFruitSpeechPayload(fruitType, voiceMode = 'off') {
        if (!fruitType || !VOICE_MODES.includes(voiceMode) || voiceMode === 'off') {
            return null;
        }
        if (voiceMode === 'pl') {
            return {
                text: fruitType.name,
                lang: 'pl-PL',
                parts: [{ text: fruitType.name, lang: 'pl-PL' }],
                subtitle: `${fruitType.emoji} ${fruitType.name}`
            };
        }
        if (voiceMode === 'en') {
            return {
                text: fruitType.enName,
                lang: 'en-US',
                parts: [{ text: fruitType.enName, lang: 'en-US' }],
                subtitle: `${fruitType.emoji} ${fruitType.enName}`
            };
        }
        return {
            text: `${fruitType.name} — ${fruitType.enName}`,
            lang: 'pl-PL',
            parts: [
                { text: fruitType.name, lang: 'pl-PL' },
                { text: fruitType.enName, lang: 'en-US' }
            ],
            subtitle: `${fruitType.emoji} ${fruitType.name} • ${fruitType.enName}`
        };
    }

    function pickBestSpeechVoice(voices, targetLang) {
        if (!Array.isArray(voices) || voices.length === 0 || !targetLang) return null;
        const normalizedTarget = String(targetLang).toLowerCase();
        const baseLang = normalizedTarget.split('-')[0];

        const scoreVoice = (voice) => {
            if (!voice || !voice.lang) return -1;
            const vLang = String(voice.lang).toLowerCase();
            let score = 0;
            if (vLang === normalizedTarget) {
                score += 100;
            } else if (vLang.startsWith(`${baseLang}-`) || vLang === baseLang) {
                score += 60;
            } else {
                return -1;
            }
            if (voice.localService) score += 15;
            if (/natural|google|microsoft|paulina|zosia|samantha|daniel|karen/i.test(String(voice.name || ''))) {
                score += 10;
            }
            if (voice.default) score += 3;
            return score;
        };

        let best = null;
        let bestScore = -1;
        for (const voice of voices) {
            const s = scoreVoice(voice);
            if (s > bestScore) {
                bestScore = s;
                best = voice;
            }
        }
        return best;
    }

    function createParentGateChallenge(rng = Math.random) {
        const useMultiply = rng() >= 0.5;
        const a = 3 + Math.floor(rng() * 7);
        const b = 3 + Math.floor(rng() * 7);
        if (useMultiply) {
            return { prompt: `Ile to ${a} × ${b}?`, answer: a * b };
        }
        return { prompt: `Ile to ${a + 4} + ${b + 2}?`, answer: a + 4 + b + 2 };
    }

    function verifyParentGateAnswer(expectedAnswer, rawInput) {
        const trimmed = String(rawInput ?? '').trim();
        if (!/^\d+$/.test(trimmed)) return false;
        return Number(trimmed) === expectedAnswer;
    }

    const AVATAR_TO_CODE = { '🦊': 'fox', '🐼': 'panda', '🦁': 'lion', '🐸': 'frog' };
    const CODE_TO_AVATAR = { fox: '🦊', panda: '🐼', lion: '🦁', frog: '🐸' };
    const DEFAULT_SHARE_ORIGIN = 'https://superjaba.github.io/ninja-fruit/';

    function buildChallengeUrl(baseUrl, { score, avatar = '🦊', gameMode = 'normal', difficulty = 'normal' }) {
        const cleanScore = Math.max(0, Math.floor(Number(score) || 0));
        const safeBase = /^https?:\/\//i.test(String(baseUrl || '')) ? String(baseUrl).split('?')[0].split('#')[0] : DEFAULT_SHARE_ORIGIN;
        const params = new URLSearchParams({
            ch: String(cleanScore),
            av: AVATAR_TO_CODE[avatar] || 'fox',
            m: ['normal', 'kid', 'edu'].includes(gameMode) ? gameMode : 'normal',
            d: DIFFICULTY_PRESETS[difficulty] ? difficulty : 'normal'
        });
        return `${safeBase}?${params.toString()}`;
    }

    function parseChallengeFromSearch(searchString) {
        if (!searchString) return null;
        const params = new URLSearchParams(String(searchString).startsWith('?') ? searchString : `?${searchString}`);
        const rawScore = params.get('ch');
        if (!rawScore || !/^\d+$/.test(rawScore)) return null;
        const targetScore = Number(rawScore);
        if (!Number.isFinite(targetScore) || targetScore <= 0) return null;
        const avatar = CODE_TO_AVATAR[params.get('av')] || '🦊';
        const modeRaw = params.get('m');
        const diffRaw = params.get('d');
        return {
            targetScore,
            avatar,
            gameMode: ['normal', 'kid', 'edu'].includes(modeRaw) ? modeRaw : 'normal',
            difficulty: DIFFICULTY_PRESETS[diffRaw] ? diffRaw : 'normal'
        };
    }

    function calculateLevel(score) {
        return 1 + Math.floor(Math.max(0, score) / 1000);
    }

    function calculateMaxBatch(level) {
        return Math.min(4, 1 + Math.floor(Math.max(0, level - 1) / 3));
    }

    function calculateWaveInterval(level, difficulty = 'normal') {
        const preset = DIFFICULTY_PRESETS[difficulty] || DIFFICULTY_PRESETS.normal;
        return Math.max(0.68, 1.45 - Math.max(0, level - 1) * 0.055) * preset.intervalScale;
    }

    function calculateBombChance({ gameMode, elapsedPlayTime, lastBombTime, level, difficulty = 'normal' }) {
        if (gameMode !== 'normal' || elapsedPlayTime < 5 || (elapsedPlayTime - lastBombTime) < 4.0) {
            return 0;
        }
        const preset = DIFFICULTY_PRESETS[difficulty] || DIFFICULTY_PRESETS.normal;
        return Math.min(0.18, (0.05 + Math.max(0, level - 1) * 0.012) * preset.bombScale);
    }

    function shouldSpawnBoss(level, lastBossLevel) {
        return level > 0 && level % 5 === 0 && lastBossLevel < level;
    }

    function evaluateComboBonus(comboCount) {
        return comboCount >= 2 ? (comboCount - 1) * 50 : 0;
    }

    function createEmptyRoundStats() {
        const fruits = {};
        FRUIT_TYPES.forEach((f) => {
            fruits[f.id] = 0;
        });
        return { fruits, maxCombo: 0, shieldsUsed: 0 };
    }

    function applyKitchenProgress(kitchenState, fruitId) {
        const recipe = RECIPES[kitchenState.recipeIndex % RECIPES.length];
        if (!recipe.reqs[fruitId]) {
            return { updated: false, completedRecipe: null };
        }
        kitchenState.progress[fruitId] = (kitchenState.progress[fruitId] || 0) + 1;
        const done = Object.entries(recipe.reqs).every(
            ([id, target]) => (kitchenState.progress[id] || 0) >= target
        );
        if (!done) {
            return { updated: true, completedRecipe: null };
        }
        if (!kitchenState.unlockedBlades.includes(recipe.unlockBlade)) {
            kitchenState.unlockedBlades.push(recipe.unlockBlade);
            kitchenState.activeBlade = recipe.unlockBlade;
        }
        kitchenState.recipeIndex = (kitchenState.recipeIndex + 1) % RECIPES.length;
        kitchenState.progress = {};
        return { updated: true, completedRecipe: recipe };
    }

    return {
        FRUIT_TYPES,
        DIFFICULTY_PRESETS,
        BLADE_STYLES,
        RECIPES,
        EDU_CHALLENGES,
        VOICE_MODES,
        getEduChallenges,
        getFruitSpeechPayload,
        pickBestSpeechVoice,
        createParentGateChallenge,
        verifyParentGateAnswer,
        buildChallengeUrl,
        parseChallengeFromSearch,
        calculateLevel,
        calculateMaxBatch,
        calculateWaveInterval,
        calculateBombChance,
        shouldSpawnBoss,
        evaluateComboBonus,
        createEmptyRoundStats,
        applyKitchenProgress
    };
});
