# Publikacja Ninja Fruit na itch.io

Workflow [deploy-itch.yml](../../.github/workflows/deploy-itch.yml) automatycznie pakuje grę HTML5 (`prototypes/ninja-fruit/`) do pliku `ninja-fruit-itch-html5.zip` i wysyła ją na **itch.io** po każdym pushu/merge na `master` (lub ręcznie przez `workflow_dispatch`).

## 1. Utworzenie projektu na itch.io

W panelu itch.io (**Dashboard -> Create new project**):

- **Title**: `Ninja Fruit`
- **Project URL**: np. `https://<twoj-nick>.itch.io/ninja-fruit`
- **Kind of project**: `HTML`
- **Pricing**: `Free` (100% bez reklam, przyjazna dzieciom)
- **Embed options** (po wrzuceniu pierwszego ZIP-a):
  - **Embed in page**: `1280 x 720` (lub `960 x 640`)
  - **Mobile friendly**: zaznaczone
  - **Fullscreen button**: zaznaczone
- **Tags**: `kids`, `arcade`, `fruit`, `educational`, `touch-friendly`, `no-ads`

## 2. Konfiguracja GitHub Secrets (automatyczny deploy przez `butler`)

1. Wygeneruj klucz API na itch.io: **Account Settings -> API keys -> Generate new API key**.
2. W repozytorium GitHub (**Settings -> Secrets and variables -> Actions**) dodaj 2 sekrety:
   - `BUTLER_API_KEY` — wygenerowany klucz API itch.io
   - `ITCH_TARGET` — cel w formacie `<nick>/<slug-gry>`, np. `superjaba/ninja-fruit`

> Jeśli sekrety nie są ustawione, CI nadal zbuduje i udostępni paczkę `ninja-fruit-itch-html5` w sekcji **Artifacts** (możesz ją pobrać i wgrać ręcznie na itch.io).
