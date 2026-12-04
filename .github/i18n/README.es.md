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
  <strong>Español</strong> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ru.md">Русский</a>
</p>
</div>

**Lleva la entrevista interactiva de diseño `/grill-me` de Antigravity a DeepSeek Harness (DSH).** Registra exactamente una skill nativa (`grill-me`) y un comando slash (`/grill-me`). Antes de escribir código, el agente verifica los hechos directamente en el repositorio y recorre cada rama del árbol de decisiones proponiendo respuestas recomendadas.

<p align="center">
  <img alt="Vista previa de dsh-grill-me" src="../../docs/preview.svg" width="100%" />
</p>

## Puntos clave

- **Skill + comando slash**: Inicia la entrevista con `/grill-me [<plan o idea>]` (acepta archivos e imágenes adjuntas) o deja que el modelo cargue `grill-me` automáticamente.
- **Árbol de decisiones**: Investiga el código base primero y plantea preguntas enfocadas con opción `(Recommended)` para cada decisión pendiente.
- **Sin dependencias y sin ediciones**: Módulo Node ESM puro sin paso de compilación, sin sobrecarga en el prompt del sistema y sin modificar archivos durante la entrevista.

## Instalación y uso

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

```text
/grill-me Refactorizar el middleware de autenticación para soportar OIDC
/grill-me
```
