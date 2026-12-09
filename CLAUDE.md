# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Unity 6 LTS — Ninja Fruit

- **Silnik**: Unity 6 LTS z Universal Render Pipeline (URP) 2D
- **Budowanie**: `cd unity/NinjaFruit/Assets && bash ../build.sh -build` (PC) lub `-buildWebGL` / `-buildAndroid`
- **Uruchomienie (PC)**: `cd unity/NinjaFruit/Assets && mono UnityEditor.exe -quit -projectPath . && bash ../run.sh`
- **Testy**: `cd unity/NinjaFruit/Assets && dotnet test ../Tests/NinjaFruit.Tests.csproj` (Core logic tests)

## Architektura

- **GameManager** (`Scripts/Core/GameManager.cs`): Singleton zarządzający stanem gry (`GameState`: Start/Playing/Paused/GameOver), trybem (`GameMode`: Normal/Kid/Edu), punktacją, lives, levels. Emituje eventy `OnStateChanged`, `OnStatsChanged`.
- **FruitSpawner** (`Scripts/Gameplay/FruitSpawner.cs`): Wyrzuca owoce w ruchu parabolicznym, skaluje trudność co 400 pkt (interwał, liczba owoców, szansa na bombę).
- **ScriptableObjects** (`ScriptableObjects/`): `FruitDataSO` (dane o owocach: sprite, punkty), `DifficultyConfigSO` (konfiguracja trudności).
- **ObjectPool<T>**: Poolowanie obiektów do optymalizacji wydajności (owoce, połówki, cząsteczki soku).
- **AudioManager** (`Scripts/Core/AudioManager.cs`): Zarządzanie Audio Mixer w URP, mute, SFX i muzyka.

## Struktura projektowa

```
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

## Standardy kodowania

- **Doc comments** na wszystkich publicznych API wymagane.
- **Wartości gameplay** muszą być data-driven via ScriptableObjects.
- **Wszystkie publiczne metody** muszą być testowalne jednostkowo (zainjektowane zależności).
- **Testy first** przy dodawaniu systemów gameplay.
- **Zrzuty ekranu** dla UI/visual verification.
- **CI/CD**: automatyczne testy na każdym push do `main` i na każdym PR.

## Konwencje git

- **Conventional Commits**: `feat:`, `fix:`, `chore:`, `docs:`, `test:`, `refactor:`.
- **Attribution**: `Co-Authored-By: Claude Code <noreply@anthropic.com>`.

## Routing specjalistów

- **Unity port**: agent `game-developer` (Unity, Unreal, web tech).
- **Gameplay logic**: testy jednostkowe dla logiki, retained screenshots dla UI.

## Automatyzacja

Project uses Claude Code automation:

- **MCP Servers**: `github` (PR management), `memory` (cross-session context)
- **Skills**: `/code-reviewer` (code quality checks), `/project-conventions` (standards verification)
- **Subagents**: `/code-reviewer` (parallel review), `/test-writer` (test generation), `/memory-save` (persisting insights)
- **Pre-commit hooks**: prettier, eslint, commitlint, trailing-whitespace, end-of-file-fixer

## Bez reklam

Gra nie zawiera żadnych reklam ani zewnętrznych serwisów — czysty, offline experience dla dzieci.
