# Plan ulepszeń Ninja Fruit (Improve Plan)

Plan wdrożenia 4 wybranych funkcji o największym wpływie na frajdę z gry (dla wersji HTML5 [index.html](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/prototypes/ninja-fruit/index.html) oraz docelowo Unity 6 z [Ninja-Unity-Plan.md](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/Ninja-Unity-Plan.md)).

---

## Kolejność wdrożenia (Fazy)

```text
Faza 1 (Quick Wins — Solo) ──▶ Faza 2 (Kanapowy Tryb 2 Graczy) ──▶ Faza 3 (Testy na tablecie i PC)
  1. Karta Podsumowania Rundy       Multi-touch (pointerId)           2 palce naraz (iPad / Android)
  2. Tarcza za Serię 20 (🛡️)        Podział ekranu + 2 wyniki         Balans tempa i hitboxów
  3. Slow-Mo przy Combo x4+         Co-op (wspólny) & Pojedynek 1v1
```

---

## Faza 1: Quick Wins (Small Gems)

### 1. Karta Podsumowania Rundy na ekranie Game Over
- **Cel:** Zamienić ekran przegranej w czytelny raport osiągnięć dziecka z danej rundy.
- **Zakres zmian:**
  - Dodać licznik wyciętych owoców w rundzie: `roundStats = { fruits: { apple: 0, banana: 0, ... }, maxCombo: 0, shieldsUsed: 0 }`.
  - Na ekranie `#gameOverScreen` wyrenderować kompaktową siatkę z ikonami owoców (`🍎×8  🍌×5  🍓×4  🍇×6  🍊×3  🍉×2`) oraz badge `🔥 Najdłuższe combo: xN`.
  - Opcjonalnie przycisk **Kopiuj wynik** (kopiuje tekstowe podsumowanie do schowka, np. do wysłania rodzicom/znajomym).
- **Kryterium akceptacji:** Każdy przecięty owoc inkrementuje licznik, a po trafieniu bomby karta pokazuje dokładną liczbę owoców i najwyższe combo z rundy.

### 2. Tarcza / Drugie Życie za Serię 20 (`🛡️`)
- **Cel:** Zmniejszyć frustrację dzieci po przypadkowym muśnięciu bomby przy dobrej passie.
- **Zakres zmian:**
  - Dodać stan `shields = 0` (maks. 1 aktywna tarcza, lub do 2 w trybie Łatwym) oraz ikonę `🛡️` w HUD (`#shieldBadge`, widoczną gdy `shields > 0`).
  - Co 20 przeciętych owoców z rzędu (`slicedTotalInRound % 20 === 0`): przyznaj `shields = 1`, wyświetl komiksowy popup `🛡️ TARCZA!`, posyp błękitnymi gwiazdkami i odtwórz pozytywny dźwięk (`MESSAGE-B_Accept.wav`).
  - Przy kliknięciu/przecięciu bomby, jeśli `shields > 0`:
    - Zamiast `triggerGameOver()`, zmniejsz `shields -= 1`, odrzuć bombę / zneutralizuj ją niebieskim błyskiem, wyświetl popup `🛡️ ODBITO!`, zrób lekki screen shake i zachowaj rundę przy życiu!
- **Kryterium akceptacji:** Pierwsza bomba po zdobyciu tarczy nie kończy gry, zużywa tarczę i aktualizuje HUD.

### 3. Powolne Tempo (`Slow-Mo`) na 3 sekundy przy `Combo x4+`
- **Cel:** Nagradzać wysokie combo spektakularnym efektem „mistrza ninja”.
- **Zakres zmian:**
  - Dodać `slowMoTimer = 0` (`SLOW_MO_DURATION = 3.0`, `SLOW_MO_SCALE = 0.6`).
  - Gdy `comboCount >= 4` (w momencie rozliczenia combo lub od razu po osiągnięciu 4. trafienia): ustaw `slowMoTimer = 3.0`.
  - W pętli `updateAndDraw(dt)`: gdy `slowMoTimer > 0`, mnóż `simDt` dla ruchu obiektów i spawnowania przez `0.6` (smuga ostrza `bladeTrail` nadal działa w pełnej płynności `dt`!).
  - Efekt wizualny: delikatna niebieska/cyjanowa winieta na brzegach Canvasa oraz napis `⏱️ SLOW-MO!` w HUD.
- **Kryterium akceptacji:** Osiągnięcie `COMBO x4+` spowalnia owoce i bomby na 3 s, wyświetla niebieską poświatę i płynnie wraca do normy.

---

## Faza 2: Kanapowy Co-op / Pojedynek na jednym tablecie (2 Graczy)

### 1. Wybór trybu na Ekranie Głównym
- Dodać przełącznik trybu przed startem:
  - **Solo (1 Gracz)** — obecny tryb pełnoekranowy.
  - **Pojedynek 1v1 (2 Graczy)** — ekran podzielony pionowo na dwie strefy (Lewa: Gracz 1 🔵, Prawa: Gracz 2 🔴), osobne liczniki punktów, osobne kombosy i niezależna przegrana (albo runda na czas 60 s, gdzie trafienie bomby odejmuje `-150` pkt zamiast kończyć zabawę drugiemu graczowi!).
  - **Kanapowy Co-op (2 Graczy)** — wspólny ekran i wspólny wynik; 2 niezależne ostrza w różnych kolorach (`#00e5ff` i `#ff6b81`) oraz specjalne **Mega-Owoce Co-op**, które można rozciąć szybciej tnąc obojgiem graczy naraz.

### 2. Obsługa Multi-Touch (`pointerId`)
- Zastąpić pojedyncze `isPointerDown` i `bladeTrail` mapą aktywnych wskaźników:
  - `activePointers = new Map()` (`pointerId → { lastPos, trail, playerIndex, bladeColor }`).
  - Na `pointerdown` / `pointermove` / `pointerup` / `pointercancel` śledzić każdy palec osobno po `e.pointerId`.
  - W trybie **Pojedynek 1v1**: przypisywać punkty graczowi po stronie ekranu (`x < width / 2` → Gracz 1, `x >= width / 2` → Gracz 2) oraz spawnować symetryczne lub niezależne fale po obu stronach linii podziału.

### 3. Ekran końca rundy dla 2 graczy
- W trybie **1v1**: pokazanie zwycięzcy (`🏆 WYGRAŁ GRACZ 1!` / `GRACZ 2!` / `REMIS!`) oraz porównania wyników i najwyższych combo obu graczy.
- W trybie **Co-op**: wspólny wynik + wspólna karta podsumowania owoców.

---

## Faza 3: Weryfikacja i testy
- [ ] **Testy Solo (PC + tablet):** Karta Podsumowania Rundy, Tarcza za serię 20 (odbicie 1. bomby), Slow-Mo 3 s przy Combo x4+.
- [ ] **Testy Multi-Touch:** Jednoczesne przeciąganie dwoma palcami na tablecie (2 oddzielne smugi ostrza, brak skoków linii między palcami).
- [ ] **Testy responsywności:** Podział ekranu 1v1 w orientacji poziomej (landscape) i pionowej (portrait).
- [ ] **Budżet wydajności:** Utrzymanie 60 FPS przy 2 aktywnych smugach `bladeTrail` i cząsteczkach (limit `MAX_PARTICLES = 240`).
