<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../assets/hero-en-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset="../assets/hero-en.svg" />
  <img alt="dsh-grill-me" src="../assets/hero-en.svg" width="100%" />
</picture>
<p>
  <a href="../../LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/license-MIT-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="../../package.json"><img alt="DSH 0.2.x" src="https://img.shields.io/badge/dsh-0.2.x-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="../../index.js"><img alt="Command /grill-me" src="https://img.shields.io/badge/command-%2Fgrill--me-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="../../skills/grill-me/SKILL.md"><img alt="Skill grill-me" src="https://img.shields.io/badge/skill-grill--me-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="../../package.json"><img alt="Zero Dependencies" src="https://img.shields.io/badge/dependencies-0-3A7BE0?style=flat-square&labelColor=24292F" /></a>
</p>
<p>
  <img alt="DeepSeek Harness" src="../assets/logo-dsh.png" width="22" height="22" align="absmiddle" />
  &nbsp;<strong>DeepSeek Harness</strong>
</p>
<p>
  <a href="../../README.md">简体中文</a> ·
  <a href="README.en.md">English</a> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt.md">Português</a> ·
  <strong>Русский</strong>
</p>
</div>

**Переносит интерактивное проектное интервью `/grill-me` из Antigravity в DeepSeek Harness (DSH).** Регистрирует ровно один нативный навык (`grill-me`) и одну слэш-команду (`/grill-me`). Перед написанием кода агент сам проверяет факты в репозитории и последовательно проходит по ветвям дерева решений, предлагая рекомендуемые варианты.

<p align="center">
  <img alt="Предпросмотр dsh-grill-me" src="../../docs/preview.svg" width="100%" />
</p>

## Возможности

- **Навык + слэш-команда**: Запускайте интервью командой `/grill-me [<план или идея>]` (с поддержкой вложений) или позвольте модели самой загружать навык `grill-me`.
- **Дерево решений**: Агент проверяет кодовую базу самостоятельно и предлагает вариант `(Recommended)` для каждого открытого вопроса.
- **Ноль зависимостей и без правок кода**: Чистый Node ESM-модуль без сборки, без постоянного раздувания системного промпта и без изменения файлов во время интервью.

## Установка и использование

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

```text
/grill-me Рефакторинг middleware аутентификации с поддержкой OIDC
/grill-me
```
