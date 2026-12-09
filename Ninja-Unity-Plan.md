# Plan rozwoju gry Ninja Fruit w Unity 6 LTS

Kompletny, 5-fazowy plan stworzenia gry **Ninja Fruit** w **Unity 6 LTS** (URP 2D), dopasowany do wymagań: 6 owoców (60–150 pkt), ciemne bomby z iskrą kończące rundę, kolorowy styl cartoonowy dla dzieci, stopniowo rosnąca trudność, lokalny zapis rekordu, ekran ustawień, działająca akcja powrotu do menu głównego, responsywność (PC + tablety) oraz **100% bez reklam**.

---

## Faza 1: Ideacja i Analiza (Game Brief)

| Wymiar | Decyzja dla Ninja Fruit |
|---|---|
| **Gatunek** | Arcade / Casual Action (Tap & Slice) |
| **Platformy** | Tablety (Android / iPadOS), PC / WebGL (responsywne proporcje 16:9, 4:3, 16:10) |
| **Perspektywa** | 2D (Orthographic Camera) |
| **Styl graficzny** | Kolorowy, cartoonowy, grube obrysy (flat vector / cel-shaded) |
| **Core Loop (30 s)** | Wyrzut owoców → Kliknięcie/cięcie → Plasterki + sok + punkty → Unikanie bomb → Rosnące tempo |
| **Grupa docelowa** | Dzieci (5–12 lat) + gracze casualowi; sesje 1–3 min |
| **Monetyzacja** | **Brak reklam i mikropłatności** (darmowa / rodzinna gra offline) |
| **Zakres i zespół** | Solo dev — Prototyp: 1 tydzień; MVP / wydanie: 3–4 tygodnie |

### Analiza rynku i ryzyka
- **3 gry referencyjne:** *Fruit Ninja* (soczysty feedback cięcia), *Cut the Rope* (czytelny styl cartoonowy przyjazny dzieciom), *Toca Kitchen* (bezpieczny UX bez reklam i presji).
- **Wyróżnik (USP):** Prostsze sterowanie przyjazne najmłodszym (działa zarówno szybkie kliknięcie, jak i przesunięcie palcem/myszką), pełna gra offline bez reklam i bez zbędnych timerów.
- **Ryzyka i mitygacja:**
  - *Za małe cele na tabletach* → skalowanie hitboxów względem rozmiaru ekranu + lekki margines tolerancji dla owoców (a ściślejszy hitbox dla bomb).
  - *Spadki FPS od cząsteczek* → Object Pooling dla owoców, połówek, cząsteczek soku i wyskakujących liczb.

---

## Faza 2: Blueprint i Projekt (GDD + Sceny + Architektura)

### 1. Mechanika i balans
- **Owoce i punktacja:**
  - Winogrona 🍇: `60` pkt
  - Banan 🍌: `80` pkt
  - Pomarańcza 🍊: `90` pkt
  - Jabłko 🍎: `100` pkt
  - Truskawka 🍓: `120` pkt
  - Arbuz 🍉: `150` pkt
- **Bomby:** ciemna bomba z animowaną iskrą; kliknięcie/dotknięcie kończy rundę.
- **Krzywa trudności:**
  - 0–3 s: bezpieczna rozgrzewka (bez bomb).
  - Poziom rośnie co `400` pkt: skraca się interwał wyrzutu (`1.35 s → 0.55 s`), rośnie liczba owoców w fali (`1 → 4`) oraz szansa na bombę (`10% → 32%`).
- **Ustawienia (`Settings`):**
  - Przełącznik dźwięku (Włączony / Wyłączony).
  - Wybór tempa/trudności (Łatwy / Normalny / Szybki).
  - Reset najlepszego wyniku (z potwierdzeniem).
- **Nawigacja wstecz:**
  - Przycisk powrotu do ekranu głównego (`⬅️` / `Menu główne`) dostępny w HUD podczas gry, w oknie Ustawień oraz na ekranie końca rundy (`Escape` na PC).
- **Zapis lokalny:** rekord oraz ustawienia zapisywane lokalnie (`PlayerPrefs` lub JSON w `Application.persistentDataPath`).

### 2. Kierunek artystyczny i audio
- **Paleta (Hex):**
  - Niebo: `#54A0FF` → `#81ECEC` → `#FFEAA7`
  - Jabłko: `#FF4757` | Banan: `#FFD32A` | Truskawka: `#FF6B81`
  - Winogrona: `#9B59B6` | Pomarańcza: `#FFA502` | Arbuz: `#2ED573`
  - Bomba: `#2D3436` + iskra `#FF9F43` / `#FFF200`
- **Audio:** Wesoła muzyka marimba/ukulele (115 BPM) w menu i podczas gry; krótkie, soczyste SFX cięcia, plusk soku, syk lontu bomby, wybuch oraz fanfara przy nowym rekordzie.

### 3. Blueprinty scen
1. **`01_MainMenu`:** Tło nieba z płynącymi chmurkami (parallax 2D), logo, legenda 6 owoców z punktami, zapisany rekord, przyciski `ZAGRAJ!` oraz `⚙️ Ustawienia`, przełącznik dźwięku.
2. **`02_Gameplay`:** Spawner fal u dołu ekranu, aktywne owoce/bomby (Sprite + `CircleCollider2D`), warstwa VFX (plasterki, cząsteczki soku, smuga cięcia), HUD (aktualny wynik, rekord, poziom, przycisk `⬅️` powrotu do menu głównego, przycisk `⚙️` ustawień z pauzą, przycisk `🔊` wyciszenia).
3. **Overlay `Settings`:** Pauzuje rozgrywkę po otwarciu z HUD-a; dźwięk, poziom trudności, reset rekordu, przyciski `WRÓĆ` oraz `🏠 Menu główne`.
4. **Overlay `GameOver`:** Wynik końcowy, plakietka `NOWY REKORD!`, najlepszy wynik, przyciski `ZAGRAJ PONOWNIE` oraz `🏠 Menu główne`.

### 4. Struktura folderów Unity
```text
Assets/_Project/
├── Art/ (Sprites/Fruits, Sprites/Bomb, Sprites/UI, Backgrounds, VFX)
├── Audio/ (Music, SFX)
├── Prefabs/ (Fruits, SlicedHalves, Bomb, VFX, UI)
├── Scenes/ (01_MainMenu.unity, 02_Gameplay.unity)
├── ScriptableObjects/ (FruitDataSO, DifficultyConfigSO)
└── Scripts/
    ├── Core/ (GameManager, SaveSystem, ObjectPool, AudioManager)
    ├── Gameplay/ (FruitSpawner, ThrowableItem, SliceDetector, SlicedHalf)
    └── UI/ (HUDController, MenuController, SettingsController, GameOverController)
```

---

## Faza 3: Generowanie Assetów AI (Gotowe prompty)

### Grafika 2D i UI (Leonardo.ai / Midjourney / Unity AI Assistant)
- **Owoce (całe + połówki):**
  > *"2D cartoon game sprite sheet of 6 cute glossy fruits: red apple, yellow banana, strawberry, purple grapes, orange, watermelon slice, thick clean outline, vibrant saturated colors, kid-friendly style, isolated on transparent/white background, flat 2D game art"*
  - *Import w Unity:* `Texture Type: Sprite (2D and UI)`, `Filter Mode: Bilinear`, `Max Size: 512`, `Compression: Normal Quality`.
- **Bomba z iskrą:**
  > *"2D cartoon dark round bomb with glowing orange fuse spark, thick outline, playful arcade game style, isolated on transparent background"*
- **Tło i UI:**
  > *"Cheerful 2D cartoon sunny sky background with soft fluffy clouds and warm pastel horizon, mobile game background, 16:9, clean vector style"*

### Muzyka (Suno / Soundraw)
- **Tło rozgrywki:**
  > *"Upbeat cheerful kids arcade game background music, marimba, ukulele, light shaker percussion, sunny playful mood, 115 BPM, seamless loop, no vocals"*
  - *Import w Unity:* `Vorbis`, `Streaming` (muzyka) / `Decompress On Load` (krótkie SFX).

### Efekty dźwiękowe (ElevenLabs SFX / OptimizerAI)
- **Cięcie i plusk:** *"Crisp cartoon sword whoosh followed by juicy fruit squish pop, bright playful arcade SFX, 0.3s"* (3–4 warianty).
- **Wybuch bomby:** *"Cartoon comical boom explosion with brief fuse sizzle, kid-friendly arcade game SFX, 0.8s"*.
- **Nowy rekord:** *"Bright cheerful 4-note xylophone victory fanfare chime, 1.0s"*.

---

## Faza 4: Składanie i Implementacja w Unity 6

### Konfiguracja startowa
- **Silnik:** Unity 6 LTS + **Universal Render Pipeline (URP 2D)**.
- **Pakiety:** `Input System` (`Pointer` — mysz i dotyk), `TextMeshPro`, `2D Sprite`, `Universal RP`.
- **Kolejność prac (tydzień po tygodniu):**
  1. **Tydzień 1 (Fundamenty):** Setup projektu URP 2D, `GameManager` (maszyna stanów `Start / Playing / Paused / GameOver`), `Input System` (`Pointer/position` + `Pointer/press` + `Cancel/Escape`), generyczny `ObjectPool<T>`.
  2. **Tydzień 2 (Core Gameplay):** `FruitDataSO` (nazwa, sprite całości, 2 sprite’y połówek, kolor soku, punkty), `FruitSpawner` (wyrzut paraboliczny skalowany do kamery ortograficznej), `SliceDetector` (raycast/overlap 2D), rozpad na 2 połówki + `ParticleSystem` soku.
  3. **Tydzień 3 (Systemy i UI):** `DifficultyConfigSO`, `SaveSystem` (lokalny rekord + ustawienia), `AudioManager` (Audio Mixer + mute), responsywne UI (`Canvas Scaler` `Scale With Screen Size`, `Match 0.5`), ekran `Settings` i akcja powrotu do menu głównego.
  4. **Tydzień 4 (Polish & Juice):** Screen shake przy bombie (150–200 ms), wyskakujące liczby `+100`, smuga cięcia (`TrailRenderer`), animacje przycisków.

---

## Faza 5: Jakość, Optymalizacja i Wydanie

### Budżet wydajnościowy (Mobile / Tablet & WebGL)
- **Cel FPS:** 60 FPS
- **Draw Calls:** `< 60` (Sprite Atlas dla owoców, połówek i UI)
- **Pamięć tekstur:** `< 100 MB`
- **Rozmiar buildu:** `< 80 MB` (Android/iOS) / `< 25 MB` (WebGL)

### Checklista testów przed wydaniem
- Testy dotykowe na tablecie (szybkie tapnięcia i przeciągnięcia palcem) oraz myszką na PC.
- Testy różnych proporcji ekranu (16:9, 4:3 iPad, 19.5:9) — brak obcinania owoców poza krawędzią.
- Weryfikacja działania przycisku wstecz (`⬅️` / `Menu główne` / `Escape`) i pauzy w trakcie `Settings`.
- Weryfikacja trwałości lokalnego rekordu i ustawień po restarcie aplikacji.
- Profilowanie w Unity Profiler (brak wycieków pamięci i skoków GC).
- Weryfikacja całkowitego braku reklam, SDK śledzących i połączeń sieciowych.
