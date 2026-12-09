# 10x Analysis: Ninja Fruit
Session 1 | Date: 2026-12-09

## Current Value
**Co gra robi dzisiaj:**
`prototypes/ninja-fruit/index.html` to responsywna, pozbawiona reklam gra arcade 2D dla dzieci (PC + tablety). Gracz tnie/klika 6 rodzajów owoców (60–150 pkt), unika bomb z iskrą kończących rundę, zbiera bonusy za combo (`COMBO_WINDOW = 0.45s`) i serie (co 10 owoców), ma ekran ustawień (dźwięk, 3 poziomy trudności, reset rekordu), nawigację wstecz (`⬅️` / `Escape`) oraz lokalny zapis rekordu w `localStorage`.

**Dla kogo:** Dzieci (5–12 lat) szukające szybkiej, bezpiecznej zabawy bez reklam oraz rodzice szukający gry offline na tablet.

**Gdzie jest sufit obecnej wersji:** Każda runda jest identyczna poza tempem wyrzutu — po 3–5 minutach gracz widzi wszystko, co gra oferuje, a jedno kliknięcie bomby kończy rundę bez żadnej historii czy powodu do powrotu następnego dnia.

## The Question
**Co sprawiłoby, że Ninja Fruit stanie się 10x bardziej wartościowe dla dzieci i rodzin — tak, że nie będą chciały wracać do klonów z reklamami?**

---

## Massive Opportunities

### 1. „Kanapowy Co-op / Pojedynek na jednym tablecie” (Split-Screen & Wspólny Ekran 2 Graczy)
**What**: Tryb 2-osobowy na jednym tablecie/komputerze — lewa vs prawa połowa ekranu (lub wspólne cięcie mega-owoców wymagających dwóch palców naraz), z wyborem kolorowych ostrzy dla Gracza 1 i Gracza 2.
**Why 10x**: Zamienia grę solo w **społeczną zabawę rodzinną / między rodzeństwem** na jednym urządzeniu. Dzieci naturalnie podają sobie tablet i rywalizują lub współpracują przy stole.
**Unlocks**: Wiralność „z ust do ust” w domach i szkołach; 2–3x dłuższe sesje bez dodawania skomplikowanych menu.
**Effort**: High
**Risk**: Multi-touch na starszych tabletach wymaga starannego mapowania `pointerId` (osobne `bladeTrail` dla każdego palca).
**Score**: 🔥

### 2. „Kuchnia Mistrza — Odblokowywane Noże, Tła i Przepisy na Koktajle” (Meta-progresja bez IAP)
**What**: Zamiast tylko suchego rekordu, wycięte owoce wpadają do wirtualnego blendera / księgi przepisów (np. *„Koktajl Tropikalny: 5× 🍌 + 3× 🍉 + 4× 🍊”*). Ukończenie przepisu odblokowuje nowe wizualne efekty ostrza (tęczowe, lodowe, iskrowe) i nowe tła (dżungla, kosmos, kuchnia).
**Why 10x**: Daje dzieciom **konkretny, radosny cel** w każdej rundzie i poczucie kolekcjonowania bez agresywnej monetyzacji czy reklam.
**Unlocks**: Powracalność dzień po dniu (retencja D1/D7) i naturalne uczenie prostego liczenia u młodszych dzieci.
**Effort**: High
**Risk**: Zbyt rozbudowane UI mogłoby przytłoczyć ekran startowy — przepisy muszą mieścić się w 1 prostym kafelku „Cel dnia”.
**Score**: 🔥

### 3. „Tryb Bezpieczny + Wyzwania Edukacyjne (Matematyka / Kolory w locie)”
**What**: Opcjonalny tryb w Ustawieniach dla młodszych dzieci i rodziców: zamiast bomb z końcem gry pojawiają się „zgniłe owoce” (odejmują tylko 50 pkt) albo szybkie zadania typu *„Tnij tylko czerwone owoce!”* / *„Tnij owoce dające 100+ pkt!”*.
**Why 10x**: Otwiera zupełnie nowy segment: **rodzice i nauczyciele**, którzy aktywnie szukają wartościowych gier bez reklam na tablet.
**Unlocks**: Polecenia między rodzicami („ta gra bez reklam, w której dzieci ćwiczą refleks i kolory”).
**Effort**: Medium–High
**Risk**: Nie może zepsuć domyślnego, czystego trybu arcade — musi być przełączane 1 kliknięciem w Ustawieniach.
**Score**: 👍

---

## Medium Opportunities

### 1. „Mega-Arbuz / Złoty Owoc Boss” (Frenzy co kilka poziomów)
**What**: Co 3 poziomy (zamiast zwykłej fali) pojawia się ogromny owoc wymagający 5–8 szybkich cięć z rzędu zanim spadnie, sypiąc fontanną gwiazdek i kończąc eksplozją soku (+300 pkt).
**Why 10x**: Przełamuje monotonię zwykłych fal i tworzy momenty czystej ekscytacji („Mamo, zobacz, rozciąłem mega-arbuza!”).
**Impact**: Ogromny skok dopaminy i zapamiętywalności gry przy minimalnej zmianie w pętli.
**Effort**: Medium
**Score**: 🔥

### 2. „Profile Domowe (Lokalne Avatary bez konta i chmury)”
**What**: Wybór prostego avatara (np. 🦊, 🐼, 🦁, 🐸) przed startem — każdy profil ma własny lokalny rekord w `localStorage`.
**Why 10x**: Rozwiązuje najczęstszy domowy konflikt przy wspólnym tablecie („kto pobił czyj rekord?”) bez logowania, haseł i naruszania prywatności dzieci.
**Impact**: Natychmiastowa personalizacja i zdrowa rywalizacja w domu.
**Effort**: Medium
**Score**: 👍

### 3. „Muzyka adaptacyjna Web Audio / Dynamiczne Tempo”
**What**: Lekka, wyłączalna pętla marimby/perkusji przyspieszająca delikatnie przy `COMBO x3+` i na wyższych poziomach.
**Why 10x**: Dźwięki cięcia już działają świetnie, ale podkład muzyczny reagujący na combo potęguje wrażenie „flow” jak w dużych produkcjach.
**Impact**: Wyraźnie wyższa satysfakcja z gry na tabletach i PC.
**Effort**: Medium
**Score**: 🤔

---

## Small Gems

### 1. „Tarcza / Drugie Życie za Serię 20”
**What**: Przecięcie 20 owoców z rzędu daje 1 tarczę (ikona 🛡️ w HUD), która automatycznie odbija pierwszą przypadkowo klikniętą bombę zamiast natychmiastowego Game Over.
**Why powerful**: Eliminuje frustrację u dzieci po przypadkowym muśnięciu bomby przy świetnym wyniku, zachęcając do dalszej gry.
**Effort**: Low
**Score**: 🔥

### 2. „Powolne Tempo (Slow-Mo) na 3 sekundy przy Combo x4+”
**What**: Osiągnięcie `COMBO x4` zwalnia grawitację i czas lotu o 40% na 3 sekundy z niebieską poświatą na brzegach ekranu.
**Why powerful**: Daje graczowi poczucie „mistrza ninja” i pozwala przedłużyć serię na wyższych poziomach.
**Effort**: Low
**Score**: 🔥

### 3. „Eksport / Karta Podsumowania Rundy (Ile czego wycięto)”
**What**: Na ekranie `Game Over` pokazanie miniaturowego podsumowania: np. `🍎×8  🍌×5  🍉×3  🔥 Najdłuższe combo: x4`.
**Why powerful**: Zamienia koniec rundy z „przegrałeś” w satysfakcjonujący raport z tego, co udało się osiągnąć.
**Effort**: Low
**Score**: 🔥

---

## Recommended Priority

### Do Now (Quick wins)
1. **Karta Podsumowania Rundy na Game Over** — Why: natychmiast poprawia zakończenie rundy i daje dzieciom powód do dumy nawet po kliknięciu bomby.
2. **Tarcza za Serię 20 (ochrona przed 1 bombą)** — Why: drastycznie zmniejsza frustrację dzieci z przypadkowych porażek.
3. **Slow-Mo przy Combo x4+** — Why: 10 linii kodu, a daje poczucie supermocy i podbija system combo.

### Do Next (High leverage)
1. **Mega-Owoc (Boss/Frenzy co 3 poziomy)** — Why: łamie powtarzalność rozgrywki i tworzy najlepszy moment „wow”.
2. **Lokalne Profile Avatarów (🦊/🐼/🦁)** — Why: odblokowuje rywalizację między rodzeństwem/rodzicami na jednym tablecie bez kont.

### Explore (Strategic bets)
1. **Tryb 2 Graczy na jednym tablecie (multi-touch)** — Why: największy potencjał wiralowy w rodzinach, wymaga testów multi-touch.
2. **Księga Przepisów na Koktajle + Odblokowywane Ostrza** — Why: buduje długoterminową retencję bez reklam i bez IAP.

### Backlog (Good but not now)
1. **Tryb edukacyjny (kolory / prosta matematyka)** — Why later: najpierw warto dopracować główną pętlę arcade i tryb 2-osobowy.

---

## Questions

### Answered
- **Q**: Czy gra powinna mieć monetyzację lub konta online? **A**: Nie — kluczową wartością produktu jest 100% brak reklam, bezpieczeństwo dzieci i działanie offline.

### Blockers
- **Q**: Czy priorytetem na kolejny krok jest wersja webowa ([index.html](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/prototypes/ninja-fruit/index.html)), czy przeniesienie projektu do Unity 6 według [Ninja-Unity-Plan.md](file:///media/seba/Projekty/AI-Agents/games/Claude-Code-Game-Studios/Ninja-Unity-Plan.md)?

## Next Steps
- [ ] Wybrać 1–2 quick winy z sekcji **Do Now** (np. Tarcza + Podsumowanie Rundy) do szybkiego sprawdzenia w prototypie.
- [ ] Zdecydować, czy rozwijamy dalej prototyp HTML5, czy startujemy z projektem Unity 6.
