# 🍎 Ninja Fruit ⚔️

Kolorowa, cartoonowa gra arcade 2D dla dzieci i rodzin — **100% bez reklam**, działająca na komputerze i tabletach (z obsługą **PWA offline** i **multi-touch**).

Repozytorium: [`SuperJaba/ninja-fruit`](https://github.com/SuperJaba/ninja-fruit)

---

## Jak uruchomić

### Wersja przeglądarkowa / PWA (`prototypes/ninja-fruit/`)
1. Otwórz bezpośrednio [prototypes/ninja-fruit/index.html](prototypes/ninja-fruit/index.html) w przeglądarce **lub** uruchom lokalny serwer HTTP (wymagane dla Service Workera / instalacji PWA):
   ```bash
   python3 -m http.server 8080 --directory prototypes/ninja-fruit
   ```
2. Wejdź na `http://localhost:8080` (lub adres IP komputera w sieci lokalnej na tablecie) i opcjonalnie wybierz **„Zainstaluj aplikację / Dodaj do ekranu głównego”**.

### Szkielet Unity 6 LTS (`unity/NinjaFruit/`)
Na gałęzi `feature/unity-ninja-fruit` znajduje się struktura projektu Unity 6 LTS (URP 2D), startowe skrypty C# oraz pobrane sample SFX — szczegóły w [unity/NinjaFruit/README.md](unity/NinjaFruit/README.md) i [Ninja-Unity-Plan.md](Ninja-Unity-Plan.md).

---

## Tryby gry

### Liczba graczy (Multi-Touch `pointerId`)
- **👤 Solo** — klasyczna rozgrywka jednoosobowa.
- **⚔️ Pojedynek 1v1 (60 s)** — ekran podzielony pionowo (Lewa strona 🔵 vs Prawa 🔴), osobne wyniki i kara `-150` pkt za bombę.
- **🤝 Kanapowy Co-op** — wspólny ekran i wynik, dwa kolorowe ostrza jednocześnie.

### Zasady
- **❤️ Normalny** — 3 życia (`❤️❤️❤️`), ciemne bomby z iskrą po 5 s rozgrzewki (maks. 1 na falę, przerwa min. 4 s między bombami).
- **👶 Maluch** — brak bomb i brak utraty żyć.
- **📚 Edukacja** — brak bomb; rotujące zadania kolorystyczne i punktowe (np. *Czerwone*, *Za 100+ pkt!*) z bonusem `+150` pkt.

---

## Owoce i punktacja

| Owoc | Punkty | Owoc | Punkty |
|------|--------|------|--------|
| 🍇 Winogrona | 60 | 🍎 Jabłko | 100 |
| 🍐 Gruszka | 70 | 🍒 Wiśnie | 110 |
| 🍌 Banan | 80 | 🍓 Truskawka | 120 |
| 🍑 Brzoskwinia | 85 | 🥭 Mango | 130 |
| 🍊 Pomarańcza | 90 | 🍍 Ananas | 140 |
| 🥝 Kiwi | 95 | 🍉 Arbuz | 150 |

---

## Najważniejsze funkcje

- **System Combo & Serii:** szybkie cięcia (`0.45 s`) budują combo z bonusem punktowym; co 10 owoców bonus `+100` pkt.
- **Tarcza (`🛡️`) za Serię 20:** automatycznie odbija pierwszą przypadkowo klikniętą bombę.
- **Slow-Mo (`3 s`) przy `Combo x4+`:** spowalnia owoce i bomby o 40% z niebieską poświatą na brzegach ekranu.
- **Mega-Owoc (Boss co 5 poziomów):** ogromny owoc (`6` trafień) z paskiem HP i bonusem `+300` pkt.
- **Kuchnia Mistrza & Ostrza:** ukończenie przepisów na koktajle odblokowuje nowe kolory smugi ostrza (*Cyjan*, *Ogień*, *Tęcza*, *Złoto*).
- **Lokalne Profile Avatarów (`🦊`, `🐼`, `🦁`, `🐸`):** osobne rekordy zapisywane lokalnie w `localStorage`.
- **Ustawienia (`⚙️`) i nawigacja wstecz (`⬅️` / `Escape`):** przełącznik SFX, muzyki adaptacyjnej Web Audio, trybu gry, poziomu trudności oraz reset rekordu.
- **Karta Podsumowania Rundy (`Game Over`):** zlicza wycięte owoce, najdłuższe combo i odbite bomby.

---

## Struktura projektu

```text
├── prototypes/ninja-fruit/
│   ├── index.html          # Pełna gra HTML5 Canvas + Web Audio + Multi-Touch
│   ├── manifest.json       # Konfiguracja PWA (fullscreen)
│   ├── sw.js               # Service Worker (cache offline)
│   └── assets/sfx/         # Pobrane sample SFX (OpenGameArt)
├── unity/NinjaFruit/       # Szkielet projektu Unity 6 LTS (URP 2D)
├── Ninja-Unity-Plan.md     # 5-fazowy plan rozwoju w Unity 6
├── Ninja-Improve-Plan.md   # Plan funkcji 10x
└── README.md
```

---

## Licencje audio

- **Swish - bamboo stick weapon swhoshes** — qubodup / Iwan Gabovitch (OpenGameArt, **CC0 / Public Domain**)
- **Battle Sound Effects** — artisticdude (OpenGameArt, **CC0**)
- **Chunky Explosion** — Joth (OpenGameArt, **CC0**)
- **UI Sound effects pack** — David McKee (ViRiX), `soundcloud.com/virix` (OpenGameArt, **CC-BY 3.0**)
