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
  <strong>Português</strong> ·
  <a href="README.ru.md">Русский</a>
</p>
</div>

**Traz a entrevista interativa de design `/grill-me` do Antigravity para o DeepSeek Harness (DSH).** Registra apenas uma skill nativa (`grill-me`) e um comando slash (`/grill-me`). Antes de escrever código, o agente verifica fatos no repositório e percorre cada ramo da árvore de decisões com respostas recomendadas.

<p align="center">
  <img alt="Prévia do dsh-grill-me" src="../../docs/preview.svg" width="100%" />
</p>

## Destaques

- **Skill + comando slash**: Execute `/grill-me [<plano ou ideia>]` (com suporte a anexos) ou deixe o modelo invocar a skill `grill-me` automaticamente.
- **Árvore de decisões**: Confirma fatos diretamente no código-fonte e apresenta uma opção `(Recommended)` para cada decisão aberta.
- **Zero dependências e somente leitura**: Módulo Node ESM puro, sem etapa de build, sem injeção permanente no prompt do sistema e sem editar arquivos durante a entrevista.

## Instalação e uso

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

```text
/grill-me Refatorar o middleware de autenticação para suportar OIDC
/grill-me
```
