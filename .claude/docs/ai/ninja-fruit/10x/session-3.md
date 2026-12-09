# 10x Analysis: Ninja Fruit — Distribution, Retention & Platform Leap
Session 3 | Date: 2026-12-09

## Current Value
**Stan dzisiejszy:**
Ninja Fruit działa już jako kompletna gra web/PWA (`https://superjaba.github.io/ninja-fruit/`), ma automatyczne wydania Android `.apk` na GitHub Releases (`build-apk.yml`), tryb Solo/1v1/Co-op multi-touch, 12 owoców (60–150 pkt), tryb Normalny (3 życia), Malucha i Edukacji (z wyskakującą kartą zadania), Mega-Owoc co 5 poziomów, Tarczę, Slow-Mo, Kuchnię Mistrza z odblokowywanymi ostrzami, lokalne profile avatarów (`🦊 🐼 🦁 🐸`), muzykę adaptacyjną oraz startowy szkielet Unity 6 LTS (`unity/NinjaFruit/`).

## The Question
**Co sprawia, że gra przestaje być „fajnym projektem na GitHubie” i staje się 10x bardziej wartościowym produktem, który rodzice polecają innym rodzicom, a dzieci same otwierają codziennie?**

---

## Massive Opportunities

### 1. „Domowy Turniej / Rodzinna Tablica Rekordów z Kodem QR” (Zero-Server Party Sync)
**What**: Na końcu rundy lub w menu ekran generuje mały kod QR / link z zakodowanym wynikiem i avatarem (bez serwera — parametry w URL), który można zeskanować telefonem drugiego rodzica/dziecka, aby zaimportować wyzwanie (*„Pobij wynik 🦊 1850 pkt!”*).
**Why 10x**: Daje efekt rywalizacji międzydomowej (np. między kuzynami czy kolegami ze szkoły) bez zakładania kont, baz danych i naruszania prywatności dzieci.
**Unlocks**: Organiczne dzielenie się grą między dziećmi i rodzicami.
**Effort**: Medium–High
**Risk**: Wymaga lekkiego generatora QR offline (kilka KB JS) i walidacji parametrów URL.
**Score**: 🔥

### 2. „Pakiet Nauczyciela / Rodzica — Własne Zadania w Trybie Edukacja”
**What**: Prosty panel rodzica (chroniony prostym pytaniem typu *„Ile to 7 + 5?”*), w którym rodzic lub nauczyciel wybiera, czego dziecko uczy się dziś w trybie Edukacja: *Kolory*, *Liczenie do 10*, *Owoce za 100+ pkt* albo *Słówka po angielsku* (np. „Cut: **Apple** / **Strawberry**!”).
**Why 10x**: Przekształca grę z rozrywki w **narzędzie edukacyjne do nauki angielskiego i liczenia w ruchu** — rodzice chętnie pozwalają dzieciom grać w taką grę dłużej.
**Unlocks**: Wejście do przedszkoli, szkół językowych i grup rodziców szukających edukacyjnych gier bez reklam.
**Effort**: Medium
**Risk**: Nie może komplikować domyślnego startu — musi być ukryte pod przyciskiem „Dla rodzica”.
**Score**: 🔥

### 3. „Natywna Publikacja F-Droid / Itch.io / Google Play” (Prawdziwa Dystrybucja)
**What**: Zbudowanie podpisanego Release `.aab`/`.apk` z poziomu Capacitor lub Unity 6 i publikacja na **itch.io** (HTML5 embed + APK) oraz **F-Droid / Google Play** z opisem *„100% Zero Ads, Offline, Kid-Safe”*.
**Why 10x**: 99% użytkowników nie szuka gier na GitHub Releases — obecność na itch.io i w sklepie z aplikacjami daje prawdziwy ruch.
**Unlocks**: Pierwszych realnych graczy spoza kręgu autora i feedback z prawdziwych tabletów.
**Effort**: Medium–High
**Risk**: Wymaga przygotowania klucza podpisującego (`keystore`) w GitHub Secrets oraz ikon/screenshotów sklepowych.
**Score**: 🔥

---

## Medium Opportunities

### 1. „Tryb Angielski / Polski — Lektor Nazw Owoców (Web Speech API / Audio)”
**What**: Po przecięciu owocu w trybie Edukacja gra może wypowiedzieć jego nazwę po polsku lub po angielsku (*„Strawberry!”*, *„Watermelon!”*).
**Why 10x**: Dzieci osłuchują się z wymową angielskich nazw owoców w naturalnej zabawie, bez żadnych dodatkowych plików audio (lub z krótkimi samplami).
**Impact**: Ogromna wartość edukacyjna przy minimalnym koszcie.
**Effort**: Low–Medium
**Score**: 🔥

### 2. „Odblokowywane Tła za Koktajle (Dzień / Noc / Dżungla / Kosmos)”
**What**: Rozszerzenie Kuchni Mistrza tak, aby po ukończeniu 3 koktajli odblokowywać nie tylko ostrza, ale też motywy tła (np. *Nocne Niebo z Gwiazdami*, *Tropikalna Dżungla*).
**Why 10x**: Nagradza dłuższą grę widoczną zmianą całego ekranu.
**Impact**: Wyższa motywacja do kończenia przepisów w Kuchni Mistrza.
**Effort**: Low–Medium
**Score**: 👍

### 3. „Wibracje (Haptics) przy Cięciu Mega-Owocu i Bombie”
**What**: Użycie `navigator.vibrate(...)` na Androidzie (oraz Haptics w Unity) przy trafieniu bomby i rozbiciu Mega-Owocu.
**Why 10x**: Fizyczny feedback w dłoni na tablecie/telefonie natychmiast podnosi „soczystość” gry.
**Impact**: Znacznie lepsze odczucie dotyku na Androidzie APK.
**Effort**: Low
**Score**: 👍

---

## Small Gems

### 1. „Przycisk Pełnego Ekranu (`⛶`) w HUD na tabletach i PC”
**What**: Jeden przycisk przełączający `document.documentElement.requestFullscreen()` bezpośrednio z gry.
**Why powerful**: Na tabletach bez instalacji PWA natychmiast ukrywa pasek adresu przeglądarki.
**Effort**: Low
**Score**: 🔥

### 2. „Licznik Dziennej Passy (Streak Dni) w Profilu Avatara”
**What**: Mała ikonka `🔥 3 dni` przy avatarze `🦊`, liczona lokalnie po dacie ostatniej gry.
**Why powerful**: Buduje pozytywny nawyk powrotu bez powiadomień push i bez serwerów.
**Effort**: Low
**Score**: 👍

### 3. „Podpisany Release APK w GitHub Actions (Keystore w Secrets)”
**What**: Dodanie w `build-apk.yml` podpisywania `assembleRelease` zamiast samego `assembleDebug`, żeby `.apk` było gotowe do łatwej instalacji i aktualizacji na Androidzie.
**Why powerful**: Usuwa ostrzeżenia o wersji debugowej i ułatwia aktualizację aplikacji bez odinstalowywania starej wersji (zachowuje rekordy!).
**Effort**: Low
**Score**: 🔥

---

## Recommended Priority

### Do Now (Quick wins)
1. **Tryb Edukacja: Wersja Angielska („Apple!”, „Watermelon!”)** — Why: ogromna wartość dla dzieci i rodziców, świetne rozszerzenie nowej karty zadania.
2. **Przycisk Pełnego Ekranu (`⛶`) + Wibracje (`navigator.vibrate`)** — Why: 15 linii kodu, a gra na Androidzie i tabletach czuje się jak natywna.
3. **Odblokowywane Tła w Kuchni Mistrza (Noc / Dżungla)** — Why: naturalne dopełnienie Kuchni Mistrza.

### Do Next (High leverage)
1. **Podpisany Release APK (`keystore` w GitHub Secrets)** — Why: pozwala aktualizować `.apk` na tablecie bez utraty zapisanych rekordów.
2. **Publikacja na itch.io (Web + APK)** — Why: pierwsze realne źródło graczy poza GitHubem.

### Explore (Strategic bets)
1. **Panel Rodzica / Nauczyciela w trybie Edukacja** — Why: otwiera rynek edukacyjny i przedszkolny.
2. **Wyzwania przez kod QR bez serwera** — Why: bezpieczna rywalizacja rodzinna offline-first.

---

## Questions

### Answered
- **Q**: Czy mamy już działający pipeline CI/CD dla Web/PWA i Android APK? **A**: Tak — `dev` → auto-PR → `master` → GitHub Pages + auto-release `.apk`.

### Blockers
- **Q**: Czy rozwijamy dalej najpierw te szybkie ulepszenia na `dev` (np. angielski w Edukacji, tła, pełny ekran + wibracje), czy przechodzimy do pracy bezpośrednio w Unity Editorze?

## Next Steps
- [ ] Wybrać 1–3 punkty z **Do Now** do wdrożenia na `dev`.
- [ ] Przetestować aktualne `.apk` z `v1.0.9` oraz stronę `https://superjaba.github.io/ninja-fruit/` na telefonie/tablecie.
