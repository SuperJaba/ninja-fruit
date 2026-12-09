(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.NinjaRules = factory();
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    const FRUIT_TYPES = [
        { id: 'apple', name: 'Jabłko', color: '#ff4757', innerColor: '#ffeaa7', emoji: '🍎', points: 100 },
        { id: 'banana', name: 'Banan', color: '#ffd32a', innerColor: '#fff8d6', emoji: '🍌', points: 80 },
        { id: 'strawberry', name: 'Truskawka', color: '#ff6b81', innerColor: '#ffcccc', emoji: '🍓', points: 120 },
        { id: 'grape', name: 'Winogrona', color: '#9b59b6', innerColor: '#e8daef', emoji: '🍇', points: 60 },
        { id: 'orange', name: 'Pomarańcza', color: '#ffa502', innerColor: '#ffd280', emoji: '🍊', points: 90 },
        { id: 'watermelon', name: 'Arbuz', color: '#2ed573', innerColor: '#ff4757', emoji: '🍉', points: 150 },
        { id: 'cherry', name: 'Wiśnie', color: '#e84118', innerColor: '#ffcccc', emoji: '🍒', points: 110 },
        { id: 'pineapple', name: 'Ananas', color: '#fbc531', innerColor: '#fff3b0', emoji: '🍍', points: 140 },
        { id: 'peach', name: 'Brzoskwinia', color: '#ff7f50', innerColor: '#ffd8be', emoji: '🍑', points: 85 },
        { id: 'pear', name: 'Gruszka', color: '#a3cb38', innerColor: '#f5f6fa', emoji: '🍐', points: 70 },
        { id: 'kiwi', name: 'Kiwi', color: '#7bed9f', innerColor: '#d2f8d2', emoji: '🥝', points: 95 },
        { id: 'mango', name: 'Mango', color: '#ffa801', innerColor: '#ffe082', emoji: '🥭', points: 130 }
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
        { label: 'Czerwone (🍎 🍓 🍒)', match: (t) => ['apple', 'strawberry', 'cherry'].includes(t.id), target: 4 },
        { label: 'Żółte/Pomarańcz. (🍌 🍊 🍍 🥭)', match: (t) => ['banana', 'orange', 'pineapple', 'mango'].includes(t.id), target: 4 },
        { label: 'Za 100+ pkt! (🍎 🍒 🍓 🥭 🍍 🍉)', match: (t) => t.points >= 100, target: 4 },
        { label: 'Zielone/Fiolet (🍇 🍉 🍐 🥝)', match: (t) => ['grape', 'watermelon', 'pear', 'kiwi'].includes(t.id), target: 4 }
    ];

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
