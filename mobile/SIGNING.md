# Podpisywanie Release APK (Android)

Workflow [build-apk.yml](../.github/workflows/build-apk.yml) automatycznie buduje **podpisany Release APK** (`zipalign` + `apksigner`), jeśli ustawisz 4 sekrety w GitHubie (*Settings → Secrets and variables → Actions*). Gdy sekrety nie są ustawione, workflow bezpiecznie wraca do wersji `debug`.

## 1. Wygeneruj klucz (jednorazowo lokalnie)
```bash
keytool -genkey -v -keystore ninja-fruit-release.jks \
  -keyalg RSA -keysize 2048 -validity 10000 -alias ninja-fruit
```

## 2. Zakoduj plik `.jks` do Base64
```bash
base64 -w 0 ninja-fruit-release.jks
```

## 3. Dodaj 4 sekrety w GitHubie
- `ANDROID_KEYSTORE_BASE64` — wynik polecenia `base64`
- `ANDROID_KEYSTORE_PASS` — hasło do keystore
- `ANDROID_KEY_ALIAS` — `ninja-fruit`
- `ANDROID_KEY_PASS` — hasło do klucza
