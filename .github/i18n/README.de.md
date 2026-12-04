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
  <strong>Deutsch</strong> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ru.md">Русский</a>
</p>
</div>

**Bringt Antigravitys interaktives `/grill-me`-Design-Interview nach DeepSeek Harness (DSH).** Registriert genau einen nativen Skill (`grill-me`) und einen Slash-Befehl (`/grill-me`). Statt auf vagen Annahmen Code zu schreiben, prüft der Agent zuerst Fakten im Repository und geht jeden Zweig des Entscheidungsbaums mit empfohlenen Antworten durch.

<p align="center">
  <img alt="dsh-grill-me Vorschau" src="../../docs/preview.svg" width="100%" />
</p>

## Highlights

- **Skill + Slash-Befehl**: Starte das Interview direkt mit `/grill-me [<Plan oder Idee>]` (inkl. Anhängen) oder lass das Modell den `grill-me`-Skill automatisch laden.
- **Entscheidungsbaum-Interview**: Fakten werden direkt im Codebase recherchiert; zu jeder offenen Entscheidung gibt es eine `(Recommended)`-Empfehlung.
- **Null Abhängigkeiten & schreibgeschützt**: Reine Node-ESM-Implementierung ohne Build-Schritt, ohne dauerhafte System-Prompt-Injektion und ohne Dateiänderungen während des Interviews.

## Installation & Nutzung

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

```text
/grill-me Auth-Middleware für OIDC-Token-Validierung umbauen
/grill-me
```
