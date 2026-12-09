# Game Brief: Ninja Fruit 🍎⚔️

## In your words
Gra typu Fruit Ninja clone - krążące plasterki owoców, które wycinasz, unikając bomby. Dla dzieci, bez reklam.

---

## Look and references
- **View:** Top-down, 2D z góry
- **Camera:** Static overhead, pełny ekran gry
- **Shapes:** Kolorowe, okrągłe plasterki owoców (jabłka, banany, truskawki, winogrona, pomarańcze)
- **Palette:**
  - **Owoce:** Jaskrawe, żywe kolory (czerwony, żółty, różowy, fioletowy, pomarańczowy)
  - **Ninja:** Czarne szaty z czerwonymi pasami
  - **Tło:** Jasny, neutralny (kolor stonowanego błękitu)
  - **Bomba:** Ciemny, groźny (czerń z pomarańczowymi iskrami)
  - **Efekty:** Kolorowe iskry, płatki owoców przy cięciu
- **Signature detail:** Dynamiczne, płynne animacje cięcia z efektami cząsteczkowymi
- **Art style:** Kolorowy, cartoonowy, przyjazny dla dzieci, nasycone kolory

---

## First minute
1. **0-5 sekund:** Gracz widzi logo gry "Ninja Fruit" z animowanym ninją i owocami
2. **5-10 sekund:** Prosta instrukcja: "Klikaj owoce, unikaj bomby!"
3. **10-15 sekund:** Gracz zaczyna grę - pierwszy plasterzek owocu pojawia się na ekranie
4. **15-30 sekund:** Gracz uczy się cięcia klikaniem - udany cięcie owoców daje punkty i dźwięk "swish"
5. **30-45 sekund:** Pierwsza bomba pojawia się na ekranie - gra uczy unikania (nie klikaj!)
6. **45-60 sekund:** Pierwsze 3-4 sekundy rozgrywki - gracz wycina kilka owoców, uniknie bomby, widzi swój wynik

---

## Challenge
- **Kiedy:** Pierwsza bomba pojawia się po około 30 sekundach gry (po 5-6 cięciach)
- **Co to jest:** Losowo pojawiające się bomby, które należy unikać klikaniem
- **Konsekwencje:** Kliknięcie bomby = koniec rundy, restart
- **Wzrost trudności:** Im więcej punktów, tym szybciej pojawiają się nowe owoce i częściej bomby

---

## Features
- [ ] **Cięcie owoców:** Klikanie/plikowanie plasterków owoców je "wycina"
- [ ] **Unikanie bomb:** Bomby pojawiają się losowo - kliknięcie kończy rundę
- [ ] **Punkty:** Każdy owoc = 100 punktów, kombinacje owoców = bonus
- [ ] **Wizualne efekty:** Płatki owoców rozpryskują się przy cięciu, iskry przy bombach
- [ ] **Dźwięk:** Swojskie dźwięki cięcia, triumfu przy punkcie, alarmu przy bombie
- [ ] **Rundy:** System restartu po przegranej z możliwością ponownej gry
- [ ] **High score:** Lokalne zapisywanie najlepszego wyniku

---

## Your systems
- **in the slice:** System punktacji i rund
- **thin stand-in:** Prosty system wizualizacji ruchu owoców
- **later:** System poziomów z rosnącą trudnością

---

## Out of scope
- Multiplayer
- Online leaderboards
- Sklep z elementami
- Rozgrywka w czasie rzeczywistym z serwerem
- Avatary i edycja postaci

---

## Core loop
1. Gracz widzi krążący plasterzek owocu
2. Kliknięcie "wycina" owocu → +100 punktów → efekt cząsteczkowy
3. Nowy owoc pojawia się w losowej pozycji
4. Bomby losowo pojawiają się na ekranie
5. Gracz musi unikać klikania bomb
6. Koniec rundy po przegranej → wybór: restart lub koniec

---

## Build order
1. **Slice:** Prosta gra w jednym ekranie - owoc krąży po ekranie, gracz klika go, bomba pojawia się po 5 cięciach
2. **Rozszerzenie:** Dodaj więcej rodzajów owoców z różnymi wartościami punktów
3. **Rozszerzenie:** Dodaj system combo i bonusów
4. **Rozszerzenie:** Dodaj wizualne efekty cząsteczkowe

---

## Intent
- **payoff builds:** Szybkie punkty od pierwszego cięcia, satysfakcja z sukcesu
- **soft or no failure:** Koniec rundy, ale natychmiastowa możliwość restartu

---

## Guessed
- **Art direction:** Kolorowy cartoon style *(inferred from kids game)*
- **Difficulty progression:** Stopniowy wzrost szybkości *(provisional)*
- **Sound design:** Proste, przyjazne dźwięki *(inferred from kids game)*
