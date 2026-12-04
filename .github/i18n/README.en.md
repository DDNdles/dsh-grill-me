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
  <strong>English</strong> ·
  <a href="README.ja.md">日本語</a> ·
  <a href="README.de.md">Deutsch</a> ·
  <a href="README.es.md">Español</a> ·
  <a href="README.fr.md">Français</a> ·
  <a href="README.pt.md">Português</a> ·
  <a href="README.ru.md">Русский</a>
</p>
<p>
  <a href="#overview">01 Overview</a> &nbsp;&nbsp;
  <a href="#install--usage">02 Install &amp; Usage</a> &nbsp;&nbsp;
  <a href="#how-it-works">03 How It Works</a> &nbsp;&nbsp;
  <a href="#repository-layout">04 Repository</a>
</p>
</div>

**Bring Antigravity's `/grill-me` interactive design interview to DeepSeek Harness (DSH).** Registers one native skill (`grill-me`) and one slash command (`/grill-me`)—and nothing else. Instead of letting the agent rush into code on loose assumptions, `/grill-me` checks codebase facts itself and walks you through every branch of the decision tree with recommended answers until you reach shared understanding.

<p align="center">
  <img alt="dsh-grill-me interview preview" src="../../docs/preview.svg" width="100%" />
</p>

> **Minimal footprint**: Licensed under [MIT](../../LICENSE) with **zero external dependencies, zero standing system-prompt overhead, and exactly two registrations—one skill and one slash command**. Stays strictly read-only while grilling, lets you stop and summarize at any time, and pairs naturally with DSH's native `/plan` mode.

<img alt="01" src="../assets/route-01.svg" width="100%" />

## Overview

| Dimension | Plain Ambiguous Prompt | Manual Prompt Paste | `dsh-grill-me` |
| --- | --- | --- | --- |
| **Entry Point** | Agent guesses architecture | Copy-paste every session | **Native `/grill-me` command + `grill-me` skill** |
| **Facts vs. Decisions** | Guesses mixed with facts | Easy to forget repo checks | **Verifies repo facts first; asks only for decisions** |
| **Interview Pace** | Wall of questions or blind coding | Inconsistent | **Branch-by-branch with `(Recommended)` defaults** |
| **Idle Overhead** | None | Bloats context | **Zero standing prompt injection** |

- **Two seamless entry points**:
  - **Slash command `/grill-me`**: Type `/grill-me <plan or idea>` (with optional images or files) to start an interview immediately, or run bare `/grill-me` to interrogate the plan already being discussed in the session.
  - **Native skill `grill-me`**: Registered via `ctx.skills` so the model discovers it in `<available_skills>` and can load it via the `skill` tool whenever you ask to be grilled in plain language.
- **Native DSH integration**: Prefers DSH's `ask_user_question` tool for structured multiple-choice decisions (falling back cleanly to concise plain text), and exposes `SKILL.md` for right-sidebar preview when clicking the `/grill-me` skill pill.

<img alt="02" src="../assets/route-02.svg" width="100%" />

## Install & Usage

### Requirements

| Dependency | Requirement | Notes |
| --- | --- | --- |
| <img alt="DSH" src="../assets/logo-dsh.png" width="16" height="16" align="absmiddle" /> DeepSeek Harness | `>= 0.2.2-rc.1 < 0.3.0` | Works across Web, Desktop, CLI, and ACP |
| Runtime Dependencies | None | Pure Node ESM module, no build step required |

### Install the plugin

Pack from source:

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
```

**Option 1: CLI / Web profile**

```bash
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

**Option 2: Desktop client**

Install the `.tgz` from **Settings → Plugins → Install from file**, or run the Desktop-bundled CLI and restart DeepSeek Harness:

```powershell
& "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add "$env:USERPROFILE\.dsh\plugin-cache\dsh-grill-me-0.1.0.tgz"
```

### Usage Examples

```text
# 1. Grill a concrete idea or refactor
/grill-me Refactor our authentication middleware to support OIDC token verification

# 2. Grill the plan already under discussion in this thread
/grill-me

# 3. Combine with /plan for a reviewable blueprint after alignment
/plan
/grill-me Design an offline-first sync engine for local notes
```

<img alt="03" src="../assets/route-03.svg" width="100%" />

## How It Works

The Cordis host entry (`index.js`) declares only `inject = ['skills', 'commands']`, and wraps both registrations in `ctx.effect(...)` so unload and HMR clean up completely:

1. **Skill registration (`ctx.skills.register`)**: Loads `skills/grill-me/SKILL.md` with a zero-dependency frontmatter parser and registers `grill-me` (`source: 'bundled'`, `modelInvocable: true`, `userInvocable: true`, with `path` and `resourceBase`).
2. **Command registration (`ctx.commands.register`)**: Registers `/grill-me` (`input: { hint: '[<plan, idea, or topic>]', attachments: true }`), safely yielding with a warning if another plugin already claimed `/grill-me`.
3. **Clean deterministic injection**: The command handler forwards your prompt and attachments via `agent.followup(...)` with a leading `/grill-me` gesture token, so DSH's `dsh-tool-skill` automatically appends the canonical `<skill_content name="grill-me">` block on `agent/pre-step` (and falls back to inlining `<skill_content>` in minimal profiles without `dsh-tool-skill`).

<img alt="04" src="../assets/route-04.svg" width="100%" />

## Repository Layout

```text
dsh-grill-me/
├── index.js                  # Cordis host entry: registers the grill-me skill and /grill-me command
├── skills/grill-me/SKILL.md  # Antigravity /grill-me interactive interview instructions
├── cordis.patch.yml          # Cordis bundle declaration
├── icon.svg                  # Crisp 64×64 minimalist blue wireframe icon
├── locale/                   # 8 DSH UI locales (zh / en / ja / de / es / fr / pt / ru)
├── docs/                     # Plugin detail docs and vector previews (DETAIL.zh.md / DETAIL.md)
├── test.mjs                  # Zero-dependency Node tests (skill parser, command dispatch, fallback, 8 locales)
└── package.json              # DSH bundle metadata
```

Run local tests:

```bash
npm test
```
