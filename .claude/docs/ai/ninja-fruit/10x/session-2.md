# 10x Analysis: Ninja Fruit — Next Horizon
Session 2 | Date: 2026-12-09

## Current Value
Po wdrożeniu wszystkich założeń z Sesji 1 gra w [index.html](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/prototypes/ninja-fruit/index.html) oferuje już pełną pętlę arcade: 6 owoców, bomby i 3 życia, tryb Malucha, tryb Edukacji z wyzwaniami, tryb 2 graczy (1v1 60s i Co-op multi-touch), lokalne profile avatarów, Kuchnię Mistrza z odblokowywanymi ostrzami, Mega-Owoca, Tarczę, Slow-Mo, kartę podsumowania, sample SFX, muzykę adaptacyjną oraz wsparcie PWA (`manifest.json` + `sw.js`).

## The Question
**Co jest kolejnym krokiem 10x po osiągnięciu pełnego MVP web/PWA?**

---

## Massive Opportunities

### 1. Natywny port Unity 6 LTS na tablety (Android / iPadOS)
**What**: Przeniesienie gry na silnik Unity 6 URP 2D zgodnie z [Ninja-Unity-Plan.md](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/Ninja-Unity-Plan.md), z prawdziwymi sprite’ami 2D, shaderami soku i natywną haptyką (`Handheld.Vibrate` / iOS CoreHaptics).
**Why 10x**: Obecność w Google Play i App Store (kategoria *Rodzina / Dla dzieci, 0 reklam*) dociera do milionów rodziców, którzy nie instalują gier z przeglądarki.
**Effort**: High
**Score**: 🔥

### 2. „Kreator Własnych Owoców i Poziomów” dla dzieci
**What**: Prosty edytor, w którym dziecko wybiera emoji/kolor, nadaje wartość punktową i tworzy własną falę lub „szalony poziom” do przetestowania w trybie Malucha/Solo.
**Why 10x**: Zmienia gracza z odbiorcy w twórcę — dzieci uwielbiają pokazywać rodzicom poziomy, które same wymyśliły.
**Effort**: Medium–High
**Score**: 👍

---

## Medium Opportunities

### 1. „Dzienny Zestaw Wyzwań” (3 misje bez internetu)
**What**: Deterministyczny generator 3 prostych misji dziennych (np. *„Zrób COMBO x3”*, *„Rozetnij Mega-Owoca”*, *„Ukończ Koktajl”*) liczony lokalnie po dacie.
**Effort**: Low–Medium
**Score**: 🔥

### 2. „Tryb Nocny / Kosmos” (Odblokowywane Tła za Koktajle)
**What**: Drugie tło do przełączania obok nieba (np. gwieździste niebo / dżungla) powiązane z Kuchnią Mistrza.
**Effort**: Low
**Score**: 👍

---

## Recommended Priority
1. **Przetestować PWA na żywym tablecie** (uruchomić przez lokalny serwer HTTP/HTTPS i dodać do ekranu głównego).
2. **Rozpocząć projekt Unity 6 LTS** według [Ninja-Unity-Plan.md](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/Ninja-Unity-Plan.md), przenosząc gotowe sample z `prototypes/ninja-fruit/assets/sfx/`.
