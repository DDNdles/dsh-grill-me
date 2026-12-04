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
  <strong>Français</strong> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ru.md">Русский</a>
</p>
</div>

**Intègre l'entretien de conception interactif `/grill-me` d'Antigravity dans DeepSeek Harness (DSH).** Enregistre exactement une skill native (`grill-me`) et une commande slash (`/grill-me`). Avant d'écrire la moindre ligne de code, l'agent vérifie les faits dans le dépôt et parcourt chaque branche de l'arbre de décision avec des recommandations.

<p align="center">
  <img alt="Aperçu de dsh-grill-me" src="../../docs/preview.svg" width="100%" />
</p>

## Points forts

- **Skill + commande slash** : Lancez l'entretien via `/grill-me [<plan ou idée>]` (pièces jointes prises en charge) ou laissez le modèle charger `grill-me` automatiquement.
- **Arbre de décision** : Vérifie les faits directement dans le code source et propose une réponse `(Recommended)` pour chaque choix ouvert.
- **Zéro dépendance et lecture seule** : Module Node ESM pur sans étape de build, sans injection permanente dans le prompt système et sans modification de fichiers pendant l'entretien.

## Installation et utilisation

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

```text
/grill-me Refactoriser le middleware d'authentification pour OIDC
/grill-me
```
