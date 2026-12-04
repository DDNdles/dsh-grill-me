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
  <strong>日本語</strong> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ru.md">Русский</a>
</p>
</div>

**Antigravity の `/grill-me` 対話型設計インタビューを DeepSeek Harness (DSH) に導入するミニマルプラグイン。** ネイティブスキル `grill-me` とスラッシュコマンド `/grill-me` のみを登録します。コードを書く前にエージェントがコードベースの事実を自ら確認し、決定ツリーの分岐ごとに推奨案付きの質問を重ねて認識を揃えます。

<p align="center">
  <img alt="dsh-grill-me プレビュー" src="../../docs/preview.svg" width="100%" />
</p>

## 主な特徴

- **スキル + スラッシュコマンドの 2 入口**: `/grill-me [<計画やアイデア>]`（画像・ファイル添付対応）で明示的に開始できるほか、`grill-me` スキルとしてモデルからも自動呼び出し可能です。
- **決定ツリーに沿ったインタビュー**: コードベースで確認できる事実はエージェントが先に調べ、設計上の判断だけを `(Recommended)` 推奨案付きで段階的に質問します。
- **ゼロ依存・非侵襲**: 外部依存ゼロ、常駐システムプロンプト汚染ゼロ。インタビュー中はファイルを編集せず、合意後に構造化された決定サマリーを出力します。

## インストールと使い方

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

```text
/grill-me 認証ミドルウェアを OIDC トークン検証に対応させるリファクタリング
/grill-me
```
