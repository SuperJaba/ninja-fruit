# Plan rozwoju gry Ninja Fruit w Unity 6 LTS

Kompletny, 5-fazowy plan stworzenia gry **Ninja Fruit** w **Unity 6 LTS** (URP 2D), zaktualizowany o wszystkie funkcje z prototypu web/PWA: **12 owoców** (60–150 pkt), tryby **Normalny (3 życia)** / **Maluch** / **Edukacja (karta zadania)**, tryby wieloosobowe **Solo / 1v1 (60 s) / Co-op (multi-touch)**, **Mega-Owoc** co 5 poziomów, **Tarcza** za serię 20, **Slow-Mo** przy `Combo x4+`, **Kuchnia Mistrza** z odblokowywanymi ostrzami, **lokalne profile avatarów**, **muzyka adaptacyjna** oraz **100% bez reklam**.

---

## Faza 1: Ideacja i Analiza (Game Brief)

| Wymiar | Decyzja dla Ninja Fruit |
|---|---|
| **Gatunek** | Arcade / Casual Action (Tap & Multi-Touch Slice) |
| **Platformy** | Tablety (Android / iPadOS), PC / WebGL (responsywne proporcje 16:9, 4:3, 16:10) |
| **Perspektywa** | 2D (Orthographic Camera) |
| **Styl graficzny** | Kolorowy, cartoonowy, czyste owoce z miękkim cieniem i poświatą |
| **Core Loop (30 s)** | Łagodny wyrzut owoców → Cięcie / kliknięcie → Połówki + splash + komiksowe punkty → Unikanie bomb → Bonusy i koktajle |
| **Grupa docelowa** | Dzieci (5–12 lat) + rodziny przy jednym tablecie; sesje 1–3 min |
| **Monetyzacja** | **Brak reklam i mikropłatności** (darmowa gra rodzinna offline) |
| **Zakres i zespół** | Solo dev — Prototyp: ukończony (HTML5/PWA + Capacitor); Unity MVP: 3–4 tygodnie |

---

## Faza 2: Blueprint i Projekt (GDD + Sceny + Architektura)

### 1. Owoce i punktacja (12 rodzajów, 60–150 pkt)
| Owoc | Punkty | Owoc | Punkty |
|---|---|---|---|
| 🍇 Winogrona | 60 | 🍎 Jabłko | 100 |
| 🍐 Gruszka | 70 | 🍒 Wiśnie | 110 |
| 🍌 Banan | 80 | 🍓 Truskawka | 120 |
| 🍑 Brzoskwinia | 85 | 🥭 Mango | 130 |
| 🍊 Pomarańcza | 90 | 🍍 Ananas | 140 |
| 🥝 Kiwi | 95 | 🍉 Arbuz | 150 |

### 2. Tryby gry i mechaniki
- **Liczba graczy (Multi-Touch):**
  - `Solo`: klasyczna gra 1-osobowa.
  - `1v1 (60 s)`: ekran podzielony pionowo (Lewa strona 🔵 Gracz 1 vs Prawa 🔴 Gracz 2), osobne wyniki, bomba odejmuje `-150` pkt.
  - `Co-op`: wspólny ekran i wynik, 2 kolorowe smugi ostrza jednocześnie.
- **Zasady:**
  - `Normalny`: 3 życia (`❤️❤️❤️`), bomby po 5 s rozgrzewki (maks. 1 na falę, przerwa min. 4 s między bombami, szansa `5% + 1.2%`/poziom, limit `18%`).
  - `Maluch`: brak bomb i brak utraty żyć.
  - `Edukacja`: brak bomb, wyskakująca na 3.5 s karta zadania (kolor lub próg punktowy) + bonus `+150` pkt za ukończenie.
- **Systemy specjalne:**
  - Awans poziomu co `1000` pkt; **Mega-Owoc (Boss)** co 5 poziomów (`6` trafień, `+300` pkt).
  - **Tarcza (`🛡️`)** za serię 20 owoców (odbija 1 bombę).
  - **Slow-Mo (`3 s`, skala `0.6`)** przy `Combo x4+` z niebieską poświatą na brzegach ekranu.
  - **Kuchnia Mistrza:** przepisy na koktajle odblokowują kolory ostrza (*Cyjan*, *Ogień*, *Tęcza*, *Złoto*).
  - **Profile Avatarów (`🦊`, `🐼`, `🦁`, `🐸`):** osobne rekordy w `PlayerPrefs` / JSON.

### 3. Struktura folderów Unity (`unity/NinjaFruit/Assets/_Project/`)
```text
Assets/_Project/
├── Art/ (Sprites/Fruits, Sprites/Bomb, Sprites/UI, Backgrounds, VFX)
├── Audio/SFX/ (bamboo/, ui/, swish_2-4.wav, Bow.wav, chunky_explosion.mp3)
├── Prefabs/ (Fruits, SlicedHalves, Bomb, MegaFruit, VFX, UI)
├── Scenes/ (01_MainMenu.unity, 02_Gameplay.unity)
├── ScriptableObjects/ (12x FruitDataSO, RecipeSO, DifficultyConfigSO)
└── Scripts/
    ├── Core/ (GameManager, AudioManager, FruitDataSO, KitchenAndProfileManager)
    ├── Gameplay/ (FruitSpawner, MultiTouchSliceController, ThrowableItem)
    └── UI/ (HUDController, MenuTabsController, SettingsController, GameOverSummaryUI)
```

---

## Faza 3: Assety Audio i Prompty AI

- **Gotowe sample SFX w repozytorium (`Assets/_Project/Audio/SFX/`):**
  - `bamboo/swosh-01..43.flac` (qubodup, CC0) + `swish_2..4.wav` (artisticdude, CC0)
  - `chunky_explosion.mp3` (Joth, CC0)
  - `ui/MENU A_Select.wav`, `MENU A - Back.wav`, `MESSAGE-B_Accept.wav` (David McKee / ViRiX, CC-BY 3.0)
- **Prompty AI dla sprite'ów 2D (Unity AI Assistant / Leonardo.ai):**
  - *"2D cartoon glossy fruit sprites (12 fruits: grape, pear, banana, peach, orange, kiwi, apple, cherry, strawberry, mango, pineapple, watermelon), vibrant colors, soft drop shadow, no circular background badge, transparent background"*
  - *"2D cartoon dark round bomb with glowing orange fuse spark, thick outline, transparent background"*

---

## Faza 4: Implementacja w Unity 6 LTS

1. **Pakiety:** URP 2D, `Input System` (`EnhancedTouchSupport` dla multi-touch), `TextMeshPro`, `2D Sprite`.
2. **Skrypty bazowe (już w `Assets/_Project/Scripts/`):**
   - `GameManager.cs` — maszyna stanów, tryby `Normal / Kid / Edu`, `Solo / Versus / Co-op`, 3 życia, tarcza, combo, Slow-Mo, zegar 60 s w 1v1.
   - `KitchenAndProfileManager.cs` — profile avatarów (`🦊`, `🐼`, `🦁`, `🐸`) i przepisy Kuchni Mistrza.
   - `MultiTouchSliceController.cs` — niezależne ślady ostrza dla wielu palców (`Touch.activeTouches`).
   - `FruitSpawner.cs` — łagodna grawitacja, maks. 1 bomba na falę, cooldown 4 s, Mega-Owoc co 5 poziomów.
   - `AudioManager.cs` — odtwarzanie wariantów cięcia z losowym `pitch` (`0.92–1.08`), wybuch, UI i wyciszenie.

---

## Faza 5: Jakość, Optymalizacja i Wydanie

- **Budżet (Android / iPadOS):** 60 FPS, `< 60` Draw Calls (Sprite Atlas), `< 100 MB` tekstur, `< 80 MB` build, **0 reklam / 0 SDK śledzących**.
- **Checklista:** testy multi-touch w `1v1` i `Co-op` na tablecie, weryfikacja karty zadania w `Edu`, weryfikacja tarczy, Slow-Mo i trwałości profili w `PlayerPrefs`.
