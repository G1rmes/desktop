# Сборка Liner для iPhone (`.ipa`)

Этот проект подготовлен на базе открытых исходников [`tryliner/desktop`](https://github.com/tryliner/desktop) v2.2.0 и обёрнут в **Capacitor iOS** для сборки неподписанного `.ipa` через **GitHub Actions (`macos-latest`)**.

## Что изменено для iOS

- **`capacitor.config.ts`** — конфигурация iOS-приложения (`com.hkamori.liner.ios`, `webDir: "dist"`, `iosScheme: "capacitor"`).
- **`vite.config.ts`** — при сборке `vite build --mode ios` (или `BUILD_TARGET=ios`) отключается `vite-plugin-electron` и выставляется `base: "./"`.
- **`.env.ios`** — production API (`https://api.tryliner.fun`).
- **`src/app/iosShim.ts`** — отключает десктопные отступы окна в Capacitor iOS; `auth-session.ts` при отсутствии `window.linerElectron.authSession` автоматически использует свой встроенный `localStorage`-режим.
- **`src/app/EnvironmentWarning.tsx`** — скрывает предупреждение об отсутствии Electron внутри iOS-сборки.
- **`index.html`** — добавлены `viewport-fit=cover` и iOS meta-теги.
- **`.github/workflows/build-ios-ipa.yml`** — автоматическая сборка неподписанного `.ipa` на `macos-latest` с включённым фоновым аудио (`UIBackgroundModes: audio`), иконкой `1024x1024` и выгрузкой артефакта `Liner-2.2.0-unsigned.ipa`.

## Как получить готовый `.ipa`

1. Создайте новый (приватный или публичный) репозиторий на GitHub.
2. Загрузите в него содержимое этой папки (включая `.github/workflows/build-ios-ipa.yml`).
3. Откройте вкладку **Actions** → **Build iOS IPA (Unsigned)** → **Run workflow** (или просто запушьте в ветку `main` / `ios`).
4. По завершении скачайте артефакт **`Liner-iOS-unsigned-ipa`** — внутри будет `Liner-2.2.0-unsigned.ipa`.

## Как установить `.ipa` на iPhone

Поскольку `.ipa` **неподписанный**, подпишите и установите его через один из инструментов:

- **Sideloadly** (Windows / macOS) — перетащите `.ipa`, укажите Apple ID и нажмите Start.
- **AltStore / SideStore** (нужна переподпись раз в 7 дней на бесплатном Apple ID).
- **TrollStore** (если ваша версия iOS поддерживается).

## Известные ограничения iOS-версии

Так как оригинальный Liner сделан под Electron, в WKWebView на iOS могут отличаться:
- **Прямой YouTube-провайдер** (в десктопе `mintPoToken` / `youtubePlayerEval` / `youtubeTvSession` работают в скрытом окне Electron) — воспроизведение через основной каталог `api.tryliner.fun` работает напрямую, если бэкенд разрешает запросы с Capacitor WebView.
- **Локальные файлы, Discord RPC, глобальные хоткеи, TouchBar и мини-оверлей** — десктопные функции, на iOS недоступны.
- **Фоновое воспроизведение** — `UIBackgroundModes: audio` уже включён в `Info.plist`, чтобы аудио не обрывалось при блокировке экрана.
