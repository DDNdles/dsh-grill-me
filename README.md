<div align="center">
<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/assets/hero-dark.svg" />
  <source media="(prefers-color-scheme: light)" srcset=".github/assets/hero.svg" />
  <img alt="dsh-grill-me" src=".github/assets/hero.svg" width="100%" />
</picture>
<p>
  <a href="LICENSE"><img alt="License MIT" src="https://img.shields.io/badge/license-MIT-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="package.json"><img alt="DSH 0.2.x" src="https://img.shields.io/badge/dsh-0.2.x-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="index.js"><img alt="Command /grill-me" src="https://img.shields.io/badge/command-%2Fgrill--me-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="skills/grill-me/SKILL.md"><img alt="Skill grill-me" src="https://img.shields.io/badge/skill-grill--me-3A7BE0?style=flat-square&labelColor=24292F" /></a>
  <a href="package.json"><img alt="Zero Dependencies" src="https://img.shields.io/badge/dependencies-0-3A7BE0?style=flat-square&labelColor=24292F" /></a>
</p>
<p>
  <img alt="DeepSeek Harness" src=".github/assets/logo-dsh.png" width="22" height="22" align="absmiddle" />
  &nbsp;<strong>DeepSeek Harness</strong>
</p>
<p>
  <strong>简体中文</strong> ·
  <a href=".github/i18n/README.en.md">English</a> ·
  <a href=".github/i18n/README.ja.md">日本語</a> ·
  <a href=".github/i18n/README.de.md">Deutsch</a> ·
  <a href=".github/i18n/README.es.md">Español</a> ·
  <a href=".github/i18n/README.fr.md">Français</a> ·
  <a href=".github/i18n/README.pt.md">Português</a> ·
  <a href=".github/i18n/README.ru.md">Русский</a>
</p>
<p>
  <a href="#设计概览">01 设计概览</a> &nbsp;&nbsp;
  <a href="#安装与使用">02 安装与使用</a> &nbsp;&nbsp;
  <a href="#工作原理">03 工作原理</a> &nbsp;&nbsp;
  <a href="#仓库结构">04 仓库结构</a>
</p>
</div>

面向 **DeepSeek Harness (DSH)** 的**审问式需求澄清插件**。将 Antigravity 的 `/grill-me` 交互式追问工作流引入 DSH，注册为一个原生技能（`grill-me`）和一个斜杠命令（`/grill-me`）。在你抛出模糊想法或方案时，Agent 不再急于猜着写代码，而是先查证代码库事实，再沿决策树逐枝追问并附上推荐选项，直到所有关键决策达成共识。

<p align="center">
  <img alt="dsh-grill-me 审问流程预览" src="docs/preview.zh.svg" width="100%" />
</p>

> **克制边界**：插件采用 [MIT License](LICENSE)，**零外部依赖、零常驻系统提示污染、只注册 1 个技能与 1 个斜杠命令**。不接管普通会话、不额外改写系统提示，也支持随时说“够了 / 结束”收敛输出决策摘要，并可与 DSH 原生 `/plan` 模式自然衔接。

<img alt="01" src=".github/assets/route-01.svg" width="100%" />

## 设计概览

| 对比维度 | 直接发模糊需求 | 手动贴一段提示词 | `dsh-grill-me` |
| --- | --- | --- | --- |
| **触发方式** | 易让模型自行脑补 | 每次复制粘贴 | **原生 `/grill-me` 斜杠命令 + `grill-me` 技能** |
| **事实 vs 决策** | 容易把猜测当事实 | 缺少代码库约束 | **先自查代码库事实，只向人追问决策** |
| **提问节奏** | 一次抛十个问题或直接开干 | 依赖临场发挥 | **逐枝追问，每题均附 `(Recommended)` 推荐项** |
| **普通对话开销** | 无 | 占上下文 | **零常驻注入，按需触发，支持随时退出** |

- **双入口统一体验**：
  - **斜杠命令 `/grill-me`**：在 DSH 输入框键入 `/grill-me <想法或方案>`（支持附带截图或文件）立即进入审问；也可直接输入裸 `/grill-me`，围绕当前会话刚讨论的方案开始追问。
  - **原生技能 `grill-me`**：注册到 DSH `ctx.skills`，模型在 `<available_skills>` 目录中可见；即使你不敲斜杠命令、只说“先审问我一下这个设计”，模型也能自动调用 `skill` 工具加载 `grill-me`。
- **原生体验对齐**：优先使用 DSH 内置的 `ask_user_question` 交互卡片（无该工具时自动降级为简洁纯文本），点击聊天里的 `/grill-me` 技能徽章即可在右侧栏直接预览 `SKILL.md`。

<img alt="02" src=".github/assets/route-02.svg" width="100%" />

## 安装与使用

### 运行要求

| 依赖 | 要求 | 说明 |
| --- | --- | --- |
| <img alt="DSH" src=".github/assets/logo-dsh.png" width="16" height="16" align="absmiddle" /> DeepSeek Harness | `>= 0.2.2-rc.1 < 0.3.0` | 同时兼容 Web、Desktop、CLI 与 ACP |
| 运行时依赖 | 无 | 纯 Node ESM 模块，无需构建，开箱即用 |

### 安装插件

从源码打包后安装：

```bash
git clone https://github.com/DDNdles/dsh-grill-me.git
cd dsh-grill-me
npm test
npm pack --pack-destination ~/.dsh/plugin-cache
```

**方式一：CLI / Web profile 安装**

```bash
dsh plugin --profile web add ~/.dsh/plugin-cache/dsh-grill-me-0.1.0.tgz
```

**方式二：Desktop 客户端安装**

在客户端 **设置 → 插件 → 从文件安装** 中选择 `.tgz` 包，或在客户端退出后通过内置 CLI 安装并重启：

```powershell
& "$env:LOCALAPPDATA\Programs\DeepSeek Harness\resources\runtime\cli\bin\dsh.cmd" plugin --profile desktop add "$env:USERPROFILE\.dsh\plugin-cache\dsh-grill-me-0.1.0.tgz"
```

### 日常用法

```text
# 1. 携带具体需求触发审问
/grill-me 重构我们的鉴权中间件，平滑支持 OIDC 令牌校验

# 2. 围绕当前会话已经讨论的方案直接追问
/grill-me

# 3. 与 /plan 联动：先审问清楚，再出结构化计划
/plan
/grill-me 设计一个支持离线同步的本地笔记同步引擎
```

<img alt="03" src=".github/assets/route-03.svg" width="100%" />

## 工作原理

插件在 Cordis Host 入口（`index.js`）仅声明 `inject = ['skills', 'commands']`，所有注册均托管在 `ctx.effect(...)` 中，卸载或热重载时自动干净撤销：

1. **技能注册（`ctx.skills.register`）**：读取随包分发的 `skills/grill-me/SKILL.md`，以 `name: 'grill-me'`、`source: 'bundled'`、`invocation: { modelInvocable: true, userInvocable: true }` 及 `path` / `resourceBase` 注册到全局技能表。
2. **斜杠命令注册（`ctx.commands.register`）**：注册 `name: 'grill-me'`、`input: { hint: '[<plan, idea, or topic>]', attachments: true }`；若当前 profile 已有同名命令则记录告警并避让，不破坏宿主。
3. **无冗余注入**：命令处理器将你的输入与附件封装为标准 `user` 消息并通过 `agent.followup(...)` 发出，正文携带 `/grill-me` 手势标记，由 DSH 内置 `dsh-tool-skill` 在 `agent/pre-step` 自动挂载规范 `<skill_content name="grill-me">`（若运行在未挂载 `dsh-tool-skill` 的极简 profile，则自动回退为内联 `<skill_content>`）。

<img alt="04" src=".github/assets/route-04.svg" width="100%" />

## 仓库结构

```text
dsh-grill-me/
├── index.js                  # Cordis 宿主入口：注册 grill-me 技能与 /grill-me 斜杠命令
├── skills/grill-me/SKILL.md  # Antigravity /grill-me 审问式需求澄清技能正文
├── cordis.patch.yml          # Cordis bundle 声明
├── icon.svg                  # 64×64 极简线框蓝审问图标
├── locale/                   # 8 门 DSH 界面语言包（zh / en / ja / de / es / fr / pt / ru）
├── docs/                     # 插件详情页文档与矢量预览图（DETAIL.zh.md / DETAIL.md）
├── test.mjs                  # 零依赖 Node 单元测试（技能解析、命令派发、回退逻辑、8 语言清单校验）
└── package.json              # DSH bundle 元数据
```

运行本地测试：

```bash
npm test
```
