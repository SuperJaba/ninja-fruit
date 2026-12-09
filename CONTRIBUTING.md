# Contributing to Ninja Fruit

Dziękujemy, że chcesz się dołączyć! Ten dokument wyjaśnia jak pracować w tym projekcie.

## Wymagania

- Node.js 20+
- npm 10+
- Unity 6 LTS (dla pracy nad Unity)
- Android Studio (dla budowania APK)

## Konwencje Git

Używamy **Conventional Commits**:

```
feat: dodaj nową funkcję
fix: napraw błąd
docs: aktualizuj dokumentację
style: formatowanie kodu
refactor: refaktoryzacja
test: dodaj testy
chore: utrzymanie
ci: konfiguracja CI/CD
```

Pełne specyfikacje: https://www.conventionalcommits.org/

## Proces PR

1. **Forkuj repozytorium**
2. **Utwórz gałąź** od `dev` (nie z `main`)
   ```bash
   git checkout -b feature/descriptive-name dev
   ```
3. **Rób commity** z odpowiednim typem
4. **Pushuj** do swojego fork'a
5. **Otwórz PR** do `dev`
6. **Czekaj na automatyczne testy**
7. **Zaktualizuj PR** po merge konflikcie

## Automatyczne Testy

Przed commitowaniem, uruchom lokalnie:

```bash
# Testy
npm test

# Formatowanie
npm run format

# Linting
npm run lint

# Commitlint
npm run commitlint
```

## Kodowanie

### Unity

- Wszystkie publiczne API wymagają **doc comments**
- Wartości gameplay muszą być **data-driven** (ScriptableObjects)
- Kod musi być **testowalny jednostkowo**

### JavaScript/TypeScript

- Używaj **doc strings** dla publicznych funkcji
- **Komentarze** wyjaśniają **dlaczego**, nie **co**
- Usuń **komentarze wyłączonego kodu**

### Comments Policy

- Komentarze wyjaśniają **dlaczego** (inwarianty, workarounds, niestandardową intencję); pomijają komentarze, które powtarzają kod.
- Usuń **wyłączone komentarze**; preferuj **jasne nazewnictwo** nad wyjaśniającymi komentarzami.

## Bez Reklam

Gra nie zawiera żadnych reklam ani zewnętrznych serwisów — czysty, offline experience dla dzieci.

## Review

PR będzie reviewed automatycznie przez:

- **Automated tests** (Node.js testy, Unity Core logic tests)
- **Conventional Commits check**
- **ESLint** (JavaScript/TypeScript)
- **Prettier** (formatowanie)
- **Manual review** (opcjonalnie)

## Kodowanie Attribucji

Każdy commit powinien zawierać:

```bash
git commit --amend --author="Twoje Imię <twoje@email.com>,Co-Authored-By: Claude Code <noreply@anthropic.com>"
```

🤖 Generated with [Claude Code](https://claude.com/claude-code)
