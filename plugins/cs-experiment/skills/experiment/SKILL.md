---
name: experiment
description: "Prevent defensive, pedantic CS/ML experimentation (no unsolicited k-fold CV, premature multi-seed sweeps, or reviewer-anxiety scope creep). Includes experiment-boundaries, pilot-first workflows, and curated open-source research experiment skills."
---

# Experiment：反防御性实验与科研实验路由总表

本模块用于约束计算机科学与机器学习实验中的过度防御、机械教条与范围蔓延。执行或规划任何实验前，先按下方路由表读取对应规范文件。

| 调用方式 | 必读文件 | 适用场景 |
|:---|:---|:---|
| 默认（无标签）或 `:boundaries` | [experiment-boundaries.md](experiment-boundaries.md) | 日常训练、评测、调参与汇报：禁盲目强推 `k` 折交叉验证、禁过早多种子扫描、跑完指定实验即停 |
| `:anti-overdefense` | [experiment-boundaries.md](experiment-boundaries.md) · [HERO-Anti-OverDefense/RULES.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/HERO-Anti-OverDefense/RULES.md) · [avoid-overkill/SKILL.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/avoid-overkill/skills/avoid-overkill/SKILL.md) | 拦截把「再提高一点信心」擅自升级成必做检查、顺手重构训练框架、因正常多卡浮点波动重跑全流程 |
| `:pilot` | [experiment-boundaries.md](experiment-boundaries.md) · [ARIS idea-creator/SKILL.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/idea-creator/SKILL.md) · [AutoSci exp-pilot-run/SKILL.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/AutoSci-pilot-skills/i18n/zh/skills/exp-pilot-run/SKILL.md) · [autoresearch/SKILL.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/autoresearch/.agents/skills/autoresearch/SKILL.md) | 新想法最小可行验证（`seeds=1`、子集、短墙钟预算、单文件快循环，只看有无明显崩溃与正向信号） |
| `:evidence-ladder` | [experiment-boundaries.md](experiment-boundaries.md) · [build-research-evidence/Research Spine.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/Research%20Spine.md) · [DeepScientist evidence-ladder.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/references/evidence-ladder.md) | 按 `Cheap Pilot -> P0 Core Claim -> Supporting` 推进实验计划，裁剪无操作消融与非核心基准 |

## 路由规则

1. 显式标签优先：传入 `:boundaries`、`:anti-overdefense`、`:pilot` 或 `:evidence-ladder` 时，直接加载上表对应文件。
2. 未指定标签：默认加载 [experiment-boundaries.md](experiment-boundaries.md) 作为全局硬约束。
3. 嵌入式执行：当用户在写训练脚本、跑基准评测或整理实验表格时调用本模块，直接按边界执行代码与实验，只汇报实测数字与结论，不在回复末尾附加未经请求的补充实验清单。

## 全局硬边界速览（详见 `experiment-boundaries.md`）

1. 固定单一留出集：已有官方 `train/val/test` 划分或高开销深度学习任务一律固定单一验证分片；除非用户点名或极小样本临床/表格基准强制要求，否则禁止主动改写或唠叨 `k` 折交叉验证。
2. 默认单种子探路：探路、调参与早期消融默认固定 `seeds=1`；确定性推理记为 `Multi-seed: N/A`；在 `P0` 主结果定稿且随机噪声足以改变方法排序前，禁止主动跑多种子均值方差与显著性检验。
3. 活的不确定性门禁：任何新增检查必须先用一句话说明「检测什么尚未解决的具体失败」以及「出现后下一步决策如何改变」，答不出就砍掉。
4. 跑完指定实验即停：只跑用户要求的那组实验并保存产物，不顺手改启动器与配置系统，不因容差内的正常 GPU 浮点微差重跑全流程。
5. 证据阶梯与发布会原则：`P0` 核心主张未跑通前禁止铺开外围消融；删除与核心主张无关的陪跑对比与无操作消融。

## 关联模块

- [`plain`](https://github.com/RichardJie/cs-research-skill/tree/main/plain)（同仓顶层兄弟模块）：讲解模型机制、公式推导或评测指标定义时，先定位理解断点，再用一组本领域小数字逐步走完整流程。
- [`writing-skill`](https://github.com/RichardJie/cs-research-skill/tree/main/writing-skill) / [`cs-writing`](https://github.com/RichardJie/cs-research-skill/tree/main/plugins/cs-writing)（同仓写作模块与插件）：实验主表锁定并进入论文撰写阶段时，配合 `humanize :paper-boundaries`（论文叙事的发布会原则）、`:chinese` / `:english`（中英文去 AI 味）、`cs-report-ppt` 与 `figure` 使用。

---

## 全网开源科研实验 Skill 与实证资料分类索引

本节作为全网真实开源实验约束与科研执行 `SKILL.md` 仓库（共 19 个宽松开源协议上游仓库归档于主仓库 `experiment/upstream-skills/`）及经典文献与外部仓库汇编（位于 `experiment/curated-guides/`）的分类路由目录。全部上游仓库的精确 40 位 Commit SHA、开源许可证、外部协议仓库链接及第一方补充条款边界声明，统一见 [curated-guides/SOURCES_CATALOG.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/SOURCES_CATALOG.md)。

### 0. 溯源总表与实证资料汇编 (`curated-guides/`)

| 资料汇编文件 | 收录范围与原始来源 |
|:---|:---|
| [curated-guides/SOURCES_CATALOG.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/SOURCES_CATALOG.md) | 19 个原样归档仓库（精确 Commit SHA + `MIT` / `Apache-2.0` / `BSD-3-Clause` 协议）、外部引用仓库（无独立 `LICENSE` 或 `GPL` / `NC` 协议仓库）及第一方补充边界透明清单 |
| [curated-guides/anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | 反过度防御（`HERO-Anti-OverDefense`、`avoid-overkill`、`stop-that-shit`、Rodya 指南）、分阶段证据与单种子边界（`ARIS`、`DeepScientist`、`build-research-evidence`、`AutoSci`、`claude-system`、`ds-skills`、`quantskills`）及单留出集与交叉验证边界原文汇编 |
| [curated-guides/karpathy-and-scholar-experiment-guides.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/karpathy-and-scholar-experiment-guides.md) | Andrej Karpathy 神经网络训练食谱与 `karpathy/autoresearch`、Lipton & Steinhardt (ICML 2018 / *CACM* 2019)、Bouthillier 等 (MLSys 2021)、Pineau 等 (*JMLR* 2021) 及 Simon Peyton Jones / Mensh & Kording 假设驱动实验经典指南 |

---

### 1. 反过度防御、反范围蔓延与极简验证 (`01-anti-overdefense-and-overkill/`)

| 细分方向 | 核心文件与资料汇编 | 原样收录的上游开源仓库入口 |
|:---|:---|:---|
| 拦截科研过度防御与「活的不确定性」门禁 | [experiment-boundaries.md](experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [wanshuiyin/HERO-Anti-OverDefense (`RULES.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/HERO-Anti-OverDefense/RULES.md) · [ml-research-daily-driver.zh-CN.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/HERO-Anti-OverDefense/examples/ml-research-daily-driver.zh-CN.md) · [quant-research-agents.zh-CN.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/HERO-Anti-OverDefense/examples/quant-research-agents.zh-CN.md) |
| 单实验范围锁定与容忍正常 GPU 浮点波动 | [experiment-boundaries.md](experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [6Kmfi6HP/avoid-overkill (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/avoid-overkill/skills/avoid-overkill/SKILL.md) · [scope-creep.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/avoid-overkill/skills/avoid-overkill/cases/scope-creep.md) · [ml-nondeterminism.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/avoid-overkill/skills/avoid-overkill/cases/ml-nondeterminism.md) |
| 制止推测性加固、防御性工程与冗余测试套件 | [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [lennney/stop-that-shit (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/stop-that-shit/skills/stop-that-shit/SKILL.md) · [Timefiles404/lean-mode-skill (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/lean-mode-skill/skills/lean-mode/SKILL.md) · [DietrichGebert/ponytail (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/01-anti-overdefense-and-overkill/ponytail/skills/ponytail/SKILL.md) |

---

### 2. 证据阶梯、单种子探路与基线推进 (`02-staged-evidence-and-pilot-first/`)

| 细分方向 | 核心文件与资料汇编 | 原样收录的上游开源仓库入口 |
|:---|:---|:---|
| `Cheap -> P0 -> Supporting` 证据阶梯与审计门禁 | [experiment-boundaries.md](experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [cpt13-g/build-research-evidence (`Research Spine.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/Research%20Spine.md) · [experiment-orchestrator (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/.agents/skills/experiment-orchestrator/SKILL.md) · [venue-evidence-audit (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/.agents/skills/venue-evidence-audit/SKILL.md) · [PROTOCOLS.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/docs/PROTOCOLS.md) · [ResearAI/DeepScientist (`experiment/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/SKILL.md) · [evidence-ladder.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/references/evidence-ladder.md) · [campaign-design.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/analysis-campaign/references/campaign-design.md) |
| 单种子小规模探路（Pilot Run）与快基线先行 | [experiment-boundaries.md](experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [wanshuiyin/ARIS (`idea-creator/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/idea-creator/SKILL.md) · [PKU-DAIR/AutoSci (`en/exp-pilot-run`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/AutoSci-pilot-skills/i18n/en/skills/exp-pilot-run/SKILL.md) · [AutoSci (`zh/exp-pilot-run`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/AutoSci-pilot-skills/i18n/zh/skills/exp-pilot-run/SKILL.md) · [EvoMap/AutoResearch (`ar-planner.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/EvoMap-AutoResearch/ar-runtime/.claude/agents/ar-planner.md) · [TashanGKD/tashan-research-skills (`research-baseline-builder`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/tashan-research-skills/skills/research-baseline-builder/SKILL.md) |
| 主张路线图、有假设消融与 `--seeds 1` 锁划分复现 | [experiment-boundaries.md](experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [wanshuiyin/ARIS (`experiment-plan/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/experiment-plan/SKILL.md) · [ARIS (`ablation-planner/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/ablation-planner/SKILL.md) · [ARIS (`research-refine/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/research-refine/SKILL.md) · [ARIS (`review-scope-limits.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/shared-references/review-scope-limits.md) · [eschmitt88/claude-system (`implement/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/claude-system/claude/skills-experiment/implement/SKILL.md) · [claude-system (`evaluation.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/02-staged-evidence-and-pilot-first/claude-system/claude/rules/evaluation.md) |

---

### 3. 固定预算极简循环与单一留出集协议 (`03-zero-ceremony-loops-and-splits/`)

| 细分方向 | 核心文件与资料汇编 | 原样收录的上游开源仓库入口 |
|:---|:---|:---|
| Karpathy 固定墙钟预算单卡循环与极简取舍准则 | [karpathy-and-scholar-experiment-guides.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/karpathy-and-scholar-experiment-guides.md) | [uditgoenka/autoresearch (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/autoresearch/.agents/skills/autoresearch/SKILL.md) · [leo-lilinxiao/codex-autoresearch (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/codex-autoresearch/SKILL.md) · [Orchestra-Research/AI-Research-SKILLs (`0-autoresearch-skill`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/0-autoresearch-skill/SKILL.md) |
| 单文件训练食谱与固定单一验证分片（Holdout vs CV） | [experiment-boundaries.md](experiment-boundaries.md) · [anti-overdefense-and-rigor-boundaries.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/anti-overdefense-and-rigor-boundaries.md) | [Orchestra-Research/AI-Research-SKILLs (`ml-training-recipes`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/SKILL.md) · [experiment-loop.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/references/experiment-loop.md) · [probabl-ai/skore-skills (`validation.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/skore-skills/skills/frame-ml-problem/references/validation.md) · [skore-skills (`evaluate-ml-pipeline`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/03-zero-ceremony-loops-and-splits/skore-skills/skills/evaluate-ml-pipeline/SKILL.md) |

---

### 4. 主张驱动的实验裁剪与发布会原则 (`04-claim-driven-experiment-framing/`)

| 细分方向 | 核心文件与资料汇编 | 原样收录的上游开源仓库入口 |
|:---|:---|:---|
| 发布会原则上游原版实验条款与主张对齐 | [experiment-boundaries.md](experiment-boundaries.md) · [SOURCES_CATALOG.md](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/curated-guides/SOURCES_CATALOG.md) | [Adkid-Zephyr/anti-defensive-writing-Skill (`zh`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/04-claim-driven-experiment-framing/anti-defensive-writing-Skill/skills/anti-defensive-writing/SKILL.md) · [anti-defensive-writing-Skill (`en`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/04-claim-driven-experiment-framing/anti-defensive-writing-Skill/skills/anti-defensive-writing-en/SKILL.md) · [CloudWave818/ieee-skills (`ieee-experiment/SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/04-claim-driven-experiment-framing/ieee-experiment/skills/ieee-experiment/SKILL.md) · [Kiterlin/anti-defensive-writing (`SKILL.md`)](https://github.com/RichardJie/cs-research-skill/blob/main/experiment/upstream-skills/04-claim-driven-experiment-framing/Kiterlin-anti-defensive-writing/SKILL.md) |
