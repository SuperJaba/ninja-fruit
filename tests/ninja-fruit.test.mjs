import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ROOT = process.cwd();
const WEB_DIR = path.join(ROOT, 'prototypes', 'ninja-fruit');
const HTML_PATH = path.join(WEB_DIR, 'index.html');
const MANIFEST_PATH = path.join(WEB_DIR, 'manifest.json');
const SW_PATH = path.join(WEB_DIR, 'sw.js');

const NinjaRules = require(path.join(WEB_DIR, 'game-rules.js'));
const NinjaQR = require(path.join(WEB_DIR, 'qr-code.js'));
const html = fs.readFileSync(HTML_PATH, 'utf8');

test('manifest.json is valid and configured for fullscreen PWA', () => {
    const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    assert.equal(manifest.name, 'Ninja Fruit');
    assert.equal(manifest.display, 'fullscreen');
    assert.ok(manifest.start_url);
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
});

test('sw.js exists and all cached local assets exist on disk', () => {
    const sw = fs.readFileSync(SW_PATH, 'utf8');
    const matches = [...sw.matchAll(/['"](\.\/assets\/[^'"]+|\.\/game-rules\.js|\.\/manifest\.json|\.\/index\.html)['"]/g)];
    assert.ok(matches.length >= 11, 'Expected Service Worker to cache game assets');
    for (const [, rel] of matches) {
        const full = path.join(WEB_DIR, rel);
        assert.ok(fs.existsSync(full), `Missing asset in sw.js: ${rel}`);
    }
});

test('index.html inline JavaScript compiles without syntax errors', () => {
    const openTag = '<script>';
    const closeTag = '</script>';
    const lowerHtml = html.toLowerCase();
    const start = lowerHtml.indexOf(openTag);
    const end = start >= 0 ? lowerHtml.indexOf(closeTag, start + openTag.length) : -1;
    assert.ok(start >= 0 && end > start, 'Missing inline <script> block in index.html');
    assert.doesNotThrow(() => new Function(html.slice(start + openTag.length, end)));
});

test('all SFX assets referenced in index.html exist on disk', () => {
    const sfxMatches = [...html.matchAll(/['"](assets\/sfx\/[^'"]+)['"]/g)].map((m) => m[1]);
    assert.ok(sfxMatches.length >= 10, 'Expected at least 10 SFX references');
    for (const rel of sfxMatches) {
        const full = path.join(WEB_DIR, rel);
        assert.ok(fs.existsSync(full), `Missing SFX file: ${rel}`);
    }
});

test('game contains all 12 fruits with valid points (60-150)', () => {
    const expectedIds = [
        'apple', 'banana', 'strawberry', 'grape', 'orange', 'watermelon',
        'cherry', 'pineapple', 'peach', 'pear', 'kiwi', 'mango'
    ];
    assert.equal(NinjaRules.FRUIT_TYPES.length, 12);
    for (const id of expectedIds) {
        const found = NinjaRules.FRUIT_TYPES.find((f) => f.id === id);
        assert.ok(found, `Missing fruit id: ${id}`);
        assert.ok(found.points >= 60 && found.points <= 150, `Fruit points out of range: ${found.points}`);
    }
});

test('calculateLevel advances every 1000 points', () => {
    assert.equal(NinjaRules.calculateLevel(0), 1);
    assert.equal(NinjaRules.calculateLevel(999), 1);
    assert.equal(NinjaRules.calculateLevel(1000), 2);
    assert.equal(NinjaRules.calculateLevel(4999), 5);
    assert.equal(NinjaRules.calculateLevel(5000), 6);
    assert.equal(NinjaRules.calculateLevel(-50), 1);
});

test('calculateMaxBatch and calculateWaveInterval scale gently with level', () => {
    assert.equal(NinjaRules.calculateMaxBatch(1), 1);
    assert.equal(NinjaRules.calculateMaxBatch(3), 1);
    assert.equal(NinjaRules.calculateMaxBatch(4), 2);
    assert.equal(NinjaRules.calculateMaxBatch(10), 4);
    assert.equal(NinjaRules.calculateMaxBatch(99), 4);

    assert.equal(NinjaRules.calculateWaveInterval(1, 'normal'), 1.45);
    assert.ok(NinjaRules.calculateWaveInterval(1, 'easy') > NinjaRules.calculateWaveInterval(1, 'normal'));
    assert.ok(NinjaRules.calculateWaveInterval(1, 'fast') < NinjaRules.calculateWaveInterval(1, 'normal'));
    assert.equal(NinjaRules.calculateWaveInterval(50, 'normal'), 0.68);
});

test('calculateBombChance respects mode, warmup, cooldown, and cap', () => {
    assert.equal(NinjaRules.calculateBombChance({ gameMode: 'kid', elapsedPlayTime: 20, lastBombTime: -10, level: 5 }), 0);
    assert.equal(NinjaRules.calculateBombChance({ gameMode: 'edu', elapsedPlayTime: 20, lastBombTime: -10, level: 5 }), 0);
    assert.equal(NinjaRules.calculateBombChance({ gameMode: 'normal', elapsedPlayTime: 4.9, lastBombTime: -10, level: 5 }), 0);
    assert.equal(NinjaRules.calculateBombChance({ gameMode: 'normal', elapsedPlayTime: 10, lastBombTime: 7, level: 5 }), 0);

    const lvl5 = NinjaRules.calculateBombChance({ gameMode: 'normal', elapsedPlayTime: 12, lastBombTime: 0, level: 5, difficulty: 'normal' });
    assert.ok(lvl5 > 0.09 && lvl5 < 0.11);

    const capped = NinjaRules.calculateBombChance({ gameMode: 'normal', elapsedPlayTime: 50, lastBombTime: 0, level: 30, difficulty: 'normal' });
    assert.equal(capped, 0.18);
});

test('shouldSpawnBoss triggers every 5 levels once per level', () => {
    assert.equal(NinjaRules.shouldSpawnBoss(1, 0), false);
    assert.equal(NinjaRules.shouldSpawnBoss(3, 0), false);
    assert.equal(NinjaRules.shouldSpawnBoss(5, 0), true);
    assert.equal(NinjaRules.shouldSpawnBoss(5, 5), false);
    assert.equal(NinjaRules.shouldSpawnBoss(10, 5), true);
});

test('evaluateComboBonus awards 50 pts per extra fruit starting at x2', () => {
    assert.equal(NinjaRules.evaluateComboBonus(0), 0);
    assert.equal(NinjaRules.evaluateComboBonus(1), 0);
    assert.equal(NinjaRules.evaluateComboBonus(2), 50);
    assert.equal(NinjaRules.evaluateComboBonus(4), 150);
});

test('EDU_CHALLENGES match expected fruits and createEmptyRoundStats initializes all 12', () => {
    const stats = NinjaRules.createEmptyRoundStats();
    assert.equal(Object.keys(stats.fruits).length, 12);
    assert.equal(stats.maxCombo, 0);
    assert.equal(stats.shieldsUsed, 0);

    const redChallenge = NinjaRules.EDU_CHALLENGES[0];
    const apple = NinjaRules.FRUIT_TYPES.find((f) => f.id === 'apple');
    const banana = NinjaRules.FRUIT_TYPES.find((f) => f.id === 'banana');
    assert.equal(redChallenge.match(apple), true);
    assert.equal(redChallenge.match(banana), false);
});

test('applyKitchenProgress tracks recipe and unlocks new blade on completion', () => {
    const state = { unlockedBlades: ['cyan'], activeBlade: 'cyan', recipeIndex: 0, progress: {} };
    assert.deepEqual(NinjaRules.applyKitchenProgress(state, 'banana'), { updated: false, completedRecipe: null });

    for (let i = 0; i < 5; i++) {
        NinjaRules.applyKitchenProgress(state, 'apple');
    }
    for (let i = 0; i < 4; i++) {
        const res = NinjaRules.applyKitchenProgress(state, 'strawberry');
        assert.equal(res.completedRecipe, null);
    }
    const finalRes = NinjaRules.applyKitchenProgress(state, 'strawberry');
    assert.equal(finalRes.completedRecipe.name, 'Koktajl Leśny');
    assert.ok(state.unlockedBlades.includes('fire'));
    assert.equal(state.activeBlade, 'fire');
    assert.equal(state.recipeIndex, 1);
    assert.deepEqual(state.progress, {});
});

test('required features, HUD controls, and accessibility buttons are present', () => {
    const requiredIds = [
        'fullscreenBtn',
        'settingsHapticsBtn',
        'backToMenuBtn',
        'eduGoalCard',
        'shieldBadge',
        'slowMoBadge',
        'comboBadge',
        'livesBadge'
    ];
    for (const id of requiredIds) {
        assert.ok(html.includes(`id="${id}"`), `Missing DOM element #${id}`);
    }
    assert.ok(html.includes('function triggerHaptic('));
    assert.ok(html.includes('function toggleFullscreen('));
    assert.ok(html.includes('function goToMainMenu('));
    assert.ok(html.includes('function showEduGoalCard('));
});

test('Capacitor config webDir points to prototypes/ninja-fruit/index.html', () => {
    const capCfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'mobile', 'capacitor.config.json'), 'utf8'));
    const resolvedWebDir = path.resolve(ROOT, 'mobile', capCfg.webDir);
    assert.ok(fs.existsSync(path.join(resolvedWebDir, 'index.html')));
});

test('Unity 6 starter scripts and project manifest exist', () => {
    const unityRoot = path.join(ROOT, 'unity', 'NinjaFruit');
    const pkgManifest = JSON.parse(fs.readFileSync(path.join(unityRoot, 'Packages', 'manifest.json'), 'utf8'));
    assert.ok(pkgManifest.dependencies['com.unity.inputsystem']);
    assert.ok(pkgManifest.dependencies['com.unity.render-pipelines.universal']);

    const projectVersion = fs.readFileSync(path.join(unityRoot, 'ProjectSettings', 'ProjectVersion.txt'), 'utf8');
    assert.ok(projectVersion.includes('m_EditorVersion: 6000.0'));

    const scriptsDir = path.join(unityRoot, 'Assets', '_Project', 'Scripts');
    for (const rel of [
        'Core/GameManager.cs',
        'Core/AudioManager.cs',
        'Core/FruitDataSO.cs',
        'Core/KitchenAndProfileManager.cs',
        'Gameplay/FruitSpawner.cs',
        'Gameplay/MultiTouchSliceController.cs',
        'Gameplay/ThrowableItem.cs',
        'UI/HUDController.cs',
        'UI/MenuTabsController.cs',
        'UI/SettingsController.cs',
        'UI/GameOverSummaryUI.cs',
        'Editor/NinjaFruitSceneSetup.cs'
    ]) {
        assert.ok(fs.existsSync(path.join(scriptsDir, rel)), `Missing Unity script: ${rel}`);
    }
});

test('itch.io deploy workflow and relative web asset paths are configured', () => {
    const wfPath = path.join(ROOT, '.github', 'workflows', 'deploy-itch.yml');
    const docPath = path.join(ROOT, 'prototypes', 'ninja-fruit', 'ITCH_IO.md');
    assert.ok(fs.existsSync(wfPath), 'Missing .github/workflows/deploy-itch.yml');
    assert.ok(fs.existsSync(docPath), 'Missing prototypes/ninja-fruit/ITCH_IO.md');

    const wf = fs.readFileSync(wfPath, 'utf8');
    assert.ok(wf.includes('BUTLER_API_KEY'));
    assert.ok(wf.includes('ITCH_TARGET'));
    assert.ok(wf.includes('ninja-fruit-itch-html5.zip'));

    // itch.io serves HTML5 games under a subpath (/html/<id>/), so root-relative /assets/ would 404
    const html = fs.readFileSync(path.join(WEB_DIR, 'index.html'), 'utf8');
    assert.ok(!html.includes('src="/assets/'), 'index.html must not use root-relative /assets/ paths');
    assert.ok(!html.includes('href="/manifest.json'), 'index.html must not use root-relative /manifest.json');
});

test('parent edu panel rules, English names, and math gate work correctly', () => {
    for (const fruit of NinjaRules.FRUIT_TYPES) {
        assert.equal(typeof fruit.enName, 'string');
        assert.ok(fruit.enName.length > 0, `Missing enName for ${fruit.id}`);
    }

    const english = NinjaRules.getEduChallenges('english', 6);
    assert.equal(english.length, 12);
    assert.ok(english.every((ch) => ch.category === 'english' && ch.target === 6));
    assert.ok(english[0].label.includes('Cut: Apple!'));

    const colors = NinjaRules.getEduChallenges('colors', 3);
    assert.ok(colors.length >= 3);
    assert.ok(colors.every((ch) => ch.category === 'colors' && ch.target === 3));

    const math = NinjaRules.getEduChallenges('math', 8);
    assert.ok(math.length >= 1);
    assert.ok(math.every((ch) => ch.category === 'math' && ch.target === 8));

    const gateAdd = NinjaRules.createParentGateChallenge(() => 0.1);
    assert.ok(gateAdd.prompt.startsWith('Ile to '));
    assert.equal(NinjaRules.verifyParentGateAnswer(gateAdd.answer, String(gateAdd.answer)), true);
    assert.equal(NinjaRules.verifyParentGateAnswer(gateAdd.answer, '  ' + gateAdd.answer + ' '), true);
    assert.equal(NinjaRules.verifyParentGateAnswer(gateAdd.answer, String(gateAdd.answer + 1)), false);
    assert.equal(NinjaRules.verifyParentGateAnswer(gateAdd.answer, 'abc'), false);
    assert.equal(NinjaRules.verifyParentGateAnswer(gateAdd.answer, ''), false);

    for (const id of [
        'parentPanelScreen',
        'openParentPanelBtn',
        'parentGateBox',
        'parentConfigBox',
        'parentGateInput',
        'parentGateUnlockBtn'
    ]) {
        assert.ok(html.includes(`id="${id}"`), `Missing parent panel element #${id}`);
    }
    assert.ok(html.includes('function speakEduFruit('));
});

test('QR tournament challenge codec, offline QR matrix, and UI elements work correctly', () => {
    const shareUrl = NinjaRules.buildChallengeUrl('https://dumpster2k.itch.io/ninja-fruit-toddler?foo=1', {
        score: 1850,
        avatar: '🐼',
        gameMode: 'edu',
        difficulty: 'easy'
    });
    assert.ok(shareUrl.startsWith('https://dumpster2k.itch.io/ninja-fruit-toddler?'));
    const parsed = NinjaRules.parseChallengeFromSearch(shareUrl.split('?')[1]);
    assert.deepEqual(parsed, {
        targetScore: 1850,
        avatar: '🐼',
        gameMode: 'edu',
        difficulty: 'easy'
    });

    assert.equal(NinjaRules.parseChallengeFromSearch('?ch=0'), null);
    assert.equal(NinjaRules.parseChallengeFromSearch('?ch=abc'), null);
    assert.equal(NinjaRules.parseChallengeFromSearch(''), null);

    const fallbackUrl = NinjaRules.buildChallengeUrl('capacitor://localhost', { score: 500, avatar: '🦊' });
    assert.ok(fallbackUrl.startsWith('https://superjaba.github.io/ninja-fruit/?ch=500'));

    const matrix = NinjaQR.encodeQRMatrix(shareUrl);
    assert.ok(Array.isArray(matrix) && matrix.length >= 21);
    assert.equal(matrix.length, matrix[0].length);
    // Top-left 7x7 finder pattern border check
    for (let i = 0; i < 7; i++) {
        assert.equal(matrix[0][i], 1);
        assert.equal(matrix[6][i], 1);
        assert.equal(matrix[i][0], 1);
        assert.equal(matrix[i][6], 1);
    }

    for (const id of [
        'qrModalScreen',
        'qrCanvas',
        'qrCopyBtn',
        'qrShareBtn',
        'qrCloseBtn',
        'startQrBtn',
        'gameOverQrBtn',
        'incomingChallengeBanner',
        'challengeHudBadge',
        'challengeResultMsg'
    ]) {
        assert.ok(html.includes(`id="${id}"`), `Missing QR tournament element #${id}`);
    }
    assert.ok(html.includes('src="qr-code.js"'));
});

test('bilingual fruit narrator (PL / EN / PL+EN) rules and UI elements work correctly', () => {
    assert.deepEqual(NinjaRules.VOICE_MODES, ['off', 'pl', 'en', 'both']);

    const apple = NinjaRules.FRUIT_TYPES.find((f) => f.id === 'apple');
    assert.equal(NinjaRules.getFruitSpeechPayload(apple, 'off'), null);

    const pl = NinjaRules.getFruitSpeechPayload(apple, 'pl');
    assert.equal(pl.text, 'Jabłko');
    assert.equal(pl.lang, 'pl-PL');
    assert.deepEqual(pl.parts, [{ text: 'Jabłko', lang: 'pl-PL' }]);

    const en = NinjaRules.getFruitSpeechPayload(apple, 'en');
    assert.equal(en.text, 'Apple');
    assert.equal(en.lang, 'en-US');
    assert.deepEqual(en.parts, [{ text: 'Apple', lang: 'en-US' }]);

    const both = NinjaRules.getFruitSpeechPayload(apple, 'both');
    assert.equal(both.parts.length, 2);
    assert.deepEqual(both.parts[0], { text: 'Jabłko', lang: 'pl-PL' });
    assert.deepEqual(both.parts[1], { text: 'Apple', lang: 'en-US' });
    assert.ok(both.subtitle.includes('Jabłko') && both.subtitle.includes('Apple'));

    const mockVoices = [
        { name: 'Remote EN', lang: 'en-GB', localService: false, default: false },
        { name: 'Samantha', lang: 'en-US', localService: true, default: false },
        { name: 'Zosia', lang: 'pl-PL', localService: true, default: false }
    ];
    assert.equal(NinjaRules.pickBestSpeechVoice(mockVoices, 'en-US').name, 'Samantha');
    assert.equal(NinjaRules.pickBestSpeechVoice(mockVoices, 'pl-PL').name, 'Zosia');
    assert.equal(NinjaRules.pickBestSpeechVoice(mockVoices, 'de-DE'), null);

    for (const id of ['voiceBtn', 'voiceSubtitlePill']) {
        assert.ok(html.includes(`id="${id}"`), `Missing voice narrator element #${id}`);
    }
    assert.ok(html.includes('data-edu-voice="both"'));
    assert.ok(html.includes('data-fruit-id="apple"'));
    assert.ok(html.includes('function cycleVoiceMode('));
    assert.ok(html.includes('function speakEduText('));
});
