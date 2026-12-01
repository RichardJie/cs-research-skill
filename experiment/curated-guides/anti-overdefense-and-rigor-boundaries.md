# Anti-OverDefense, Staged Evidence & Split Boundaries (Verbatim Primary Archive)

> **Source Authority & Provenance (`零AI自创铁律`)**
> Every excerpt in this archive is copied verbatim from verified open-source agent skills (preserved locally in [`../upstream-skills/`](../upstream-skills/) under `MIT`, `Apache-2.0`, or `BSD-3-Clause` licenses, or linked externally with audited Commit SHAs where upstream repositories use copyleft, non-commercial, custom, or missing standalone `LICENSE` files) and named practitioner articles. See [`SOURCES_CATALOG.md`](SOURCES_CATALOG.md) for the complete 40-character Commit SHA manifest and first-party boundary disclosure.

---

## Part I: Anti-OverDefense, Living-Uncertainty Gates & Scope Restraint

### 1.1 `wanshuiyin/HERO-Anti-OverDefense` (`MIT`, Commit `f15d9e074e59fe764fec6489c9aa1d6574831a75`)

- Local snapshot: [`../upstream-skills/01-anti-overdefense-and-overkill/HERO-Anti-OverDefense/RULES.md`](../upstream-skills/01-anti-overdefense-and-overkill/HERO-Anti-OverDefense/RULES.md)
- Upstream URLs:
  - <https://github.com/wanshuiyin/HERO-Anti-OverDefense>
  - <https://raw.githubusercontent.com/wanshuiyin/HERO-Anti-OverDefense/main/RULES.md>
  - <https://raw.githubusercontent.com/wanshuiyin/HERO-Anti-OverDefense/main/examples/ml-research-daily-driver.zh-CN.md>
  - <https://raw.githubusercontent.com/wanshuiyin/HERO-Anti-OverDefense/main/examples/quant-research-agents.zh-CN.md>

Verbatim root diagnosis and verification gate from `RULES.md` (L16–18, L152, L180–182):

```text
My own failure mode here is turning "could improve confidence" into "therefore must be built and checked." That silently promotes optional uncertainty reduction into the main task.

5. 该判断的地方就判断,不要换成评分表、检查清单,或对已经定论的东西再跑一遍校验。
跑任何检查之前先回答:这次运行会检测出什么具体的失败?真出现了我下一步会做什么不同的事?
答不上来就别跑。
对的就说对。不要为了交差硬找问题。
```

Verbatim daily ML research rules from `examples/ml-research-daily-driver.zh-CN.md`:

```markdown
## 工作原则
- 动手前先判断:这个产出能不能直接进论文的实验章节、表格或消融?明显无关就跳过或简明处理。
- 能跑通、拿到关键数字就继续往下推进;细节问题记 TODO,不阻塞。
- 方案有多个时,直接选一个合理的先做,并简要说明取舍;不要停下来让我做选择题,除非差异很大。
- 目标不清时,用一句话确认后立即行动,不要展开讨论。

## 代码习惯
- 先读再改,优先小范围编辑,避免整文件重写;不做与当前实验无关的重构或完整测试套件。
- **严禁过度防御**:我们不是在写安全攻防论文。禁止主动加 SHA256/hash/checksum(除非任务明确要求);不为极低概率(大致 <0.1%)的 corner case 写防御代码;能确定性解决就别引入 rubric 或模糊判断。任何让代码变臃肿、工作空间变窄的写法默认拒绝。
```

Verbatim living-uncertainty and stop rules from `examples/quant-research-agents.zh-CN.md`:

```text
首要目标是把当前已经确认的研究步骤尽快变成可运行代码、派生数据、图表和数值结果。顶刊级严谨性用于保证研究识别、时间因果、数据语义、统计推断和结果披露可信；不得把它扩张成哈希链、审计链、版本目录链或文档生产工程。

校验遵循“活的不确定性”原则：运行任何检查前，必须能用一句话说明它将检测什么尚未解决的具体失败，以及失败后下一步会怎样改变；说不清就不运行。默认只做一个最小真实数据 sanity 和一个与本次改动直接相关的复验；真实全量运行已经覆盖同一路径时，不再额外 smoke。

停止规则：请求的主交付物已生成，且最小必要校验通过后，立即停止加固并进入下一项已约定工作。可选的“再提高一点信心”只作为一句建议记录，不得擅自实施或阻塞主线。正确就明确说正确，不为证明认真而制造问题。
```

---

### 1.2 `6Kmfi6HP/avoid-overkill` (`MIT`, Commit `3e6c6da904f857c1eae83ee580131ca4cbd58df7`)

- Local snapshot: [`../upstream-skills/01-anti-overdefense-and-overkill/avoid-overkill/skills/avoid-overkill/SKILL.md`](../upstream-skills/01-anti-overdefense-and-overkill/avoid-overkill/skills/avoid-overkill/SKILL.md)
- Upstream URLs:
  - <https://github.com/6Kmfi6HP/avoid-overkill>
  - <https://raw.githubusercontent.com/6Kmfi6HP/avoid-overkill/main/skills/avoid-overkill/SKILL.md>
  - <https://raw.githubusercontent.com/6Kmfi6HP/avoid-overkill/main/skills/avoid-overkill/cases/scope-creep.md>
  - <https://raw.githubusercontent.com/6Kmfi6HP/avoid-overkill/main/skills/avoid-overkill/cases/ml-nondeterminism.md>

Verbatim ML variation tolerance and stop check from `skills/avoid-overkill/SKILL.md`:

```markdown
> **中文说明**: 本 Skill 用于减少 **GPT-5.6 模型（及同类模型）的防御性编程问题**。防御性编程指模型为防御想象出来的失败而添加无依据的校验、回退、重试、兼容路径、抽象和范围蔓延，以及在论文写作中产出自我削弱、防御性的表述。当模型可能过度防御、过度设计时使用本 Skill，让改动与行文始终与结果和证据成比例。

- Expect normal ML and GPU variation. Use planned seeds, tolerances, paired deltas, confidence intervals, and decision stability. Investigate exact differences only when they exceed tolerance or change the conclusion.
- Treat the manuscript as a release, not a work log. Lead with the strongest supported contribution and the evidence that makes it matter.
- Do not narrate attempts, versions, failed paths, or everything completed. Include an experiment only when it establishes the main effect, mechanism, boundary, robustness, or a necessary tradeoff.

## Stop check
Before extra engineering work, name the observed failure. Before adding paper prose, name the claim advanced and evidence supplied. If neither acceptance nor the supported claim changes, stop.
```

Verbatim single-experiment scope lock (`cases/scope-creep.md`) and GPU non-determinism restraint (`cases/ml-nondeterminism.md`):

```markdown
# cases/scope-creep.md
**Situation:** The user asks to run one experiment and save its result.
**Overreaction:** Also redesign the launcher, introduce a config framework, rewrite the paper, update adjacent reports, and create future extension points.
**General response:** Run the requested experiment, preserve its artifact and evidence, report the result, and stop. Propose adjacent work separately if it becomes necessary.

# cases/ml-nondeterminism.md
**Situation:** Two GPU runs differ slightly, while paired metrics remain within the planned tolerance and the ranking is unchanged.
**Overreaction:** Add artifact hashes, force byte-identical tensors, rerun every stage, and treat ordinary kernel variation as corruption.
**General response:** Record seeds and the relevant environment, report variation across planned runs, and judge the claim with tolerances or confidence intervals.
**Escalate only when:** variation exceeds the declared tolerance, changes the decision, or indicates a real data, code, or environment mismatch.
```

---

### 1.3 `lennney/stop-that-shit`, `Timefiles404/lean-mode-skill`, `DietrichGebert/ponytail` & Rodya (`rodya.top`)

- Local snapshots:
  - [`../upstream-skills/01-anti-overdefense-and-overkill/stop-that-shit/skills/stop-that-shit/SKILL.md`](../upstream-skills/01-anti-overdefense-and-overkill/stop-that-shit/skills/stop-that-shit/SKILL.md) (`MIT`, `c21a6b2bdcb1818520fd36bbd2e01fa27ae38d85`)
  - [`../upstream-skills/01-anti-overdefense-and-overkill/lean-mode-skill/skills/lean-mode/SKILL.md`](../upstream-skills/01-anti-overdefense-and-overkill/lean-mode-skill/skills/lean-mode/SKILL.md) (`MIT`, `b7f627e92591798e30fe3671911a89451f539f98`)
  - [`../upstream-skills/01-anti-overdefense-and-overkill/ponytail/skills/ponytail/SKILL.md`](../upstream-skills/01-anti-overdefense-and-overkill/ponytail/skills/ponytail/SKILL.md) (`MIT`, `ebd8654c2c627f721eb8f9c0d1bd4090a29f9e10`)
- External practitioner guide: 罗佳 Rodya, 《如何缓解 Codex 的过度防御过度谨慎？》, <https://rodya.top/articles/codex-overcautious-workflow>

Verbatim 3-question gate and test-frequency discipline from `Timefiles404/lean-mode-skill/skills/lean-mode/SKILL.md`:

```markdown
## 六、写"安全代码"之前的三问
1. 这个失败**真的会发生**吗？——有日志？有复现步骤？还是只是想象？
2. 发生了**用户会怎样**？——数据错乱不可恢复，还是看到一条报错？
3. **不写**它的代价是什么？——一句话说出来。
三问里有一问答不上，就不要写。

| **范围** | 只跑受影响的用例 | 改一行跑全量测试套件 |
| **频率** | 全量验证一轮**最多一次**，放最后 | 每改一处跑一次 |
- **不要用哈希/校验和证明产物变了。**
- **不要在用户没问的地方顺手"加固"**。
```

Verbatim single-task prompt and toggleable `AGENTS.md` contract from Rodya (<https://rodya.top/articles/codex-overcautious-workflow>):

```text
在我已经授权的任务范围内，直接推进，直到满足要求或达到高完成度。不要为了理论上的完备性，主动扩大任务、增加防御代码或反复向我确认。
遇到不确定性时，先判断它是否会实质改变结果。低概率、低影响、容易撤回的问题，采用最符合现有项目习惯的合理判断继续。只有缺少的信息会改变方案、需要新的授权、涉及不可逆操作，或可能造成明显损失时，才问我一个具体问题。
如果你认为需要增加防护，先说明它防范的具体故障、触发条件、发生可能性、影响和实现成本。没有真实输入、明确接口约定或已复现问题作为依据，不要为假想风险增加代码。
验证本次改动实际影响的行为。达到验收要求后就交付，不要继续处理任务范围之外的假设问题。
回答先给结论。只说明会影响用户决定的不确定性，并说明一次。省略与当前决定无关的免责声明和防御性解释。
```

---

## Part II: Staged Evidence Ladders, Pilot-First & Multi-Seed Restraint

### 2.1 `wanshuiyin/Auto-claude-code-research-in-sleep` (ARIS, `MIT`, Commit `0c9813cb6ee892a946e00446a95eb37c487d48dd`)

- Local snapshots:
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/idea-creator/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/idea-creator/SKILL.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/experiment-plan/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/experiment-plan/SKILL.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/ablation-planner/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/ablation-planner/SKILL.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/shared-references/review-scope-limits.md`](../upstream-skills/02-staged-evidence-and-pilot-first/ARIS-experiment-skills/skills/shared-references/review-scope-limits.md)
- Upstream URL: <https://github.com/wanshuiyin/Auto-claude-code-research-in-sleep>

Verbatim single-seed pilot design (`idea-creator/SKILL.md`), conditional `DEFAULT_SEEDS = 3` (`experiment-plan/SKILL.md`), and ablation pruning (`ablation-planner/SKILL.md`):

```markdown
# skills/idea-creator/SKILL.md (L322, L422-425, L444-450)
3. Minimum viable experiment (what's the cheapest way to test this?)
Rank; do not rewrite. An objection is answered or recorded as a named risk on the idea — never absorbed by adding a module, a gate, or a qualifier.
Before committing to a full research effort, run cheap pilot experiments to get empirical signal.
1. **Design pilots**: For each top idea, define the minimal experiment that would give a positive or negative signal:
   - Single seed, small scale (e.g., small dataset subset, fewer epochs)
   - Target: 30 min - PILOT_MAX_HOURS per pilot on 1 GPU

# skills/experiment-plan/SKILL.md (L15, L28, L108, L232-237)
The goal is not to generate a giant benchmark wishlist. The goal is to turn a proposal into a **claim -> evidence -> run order** roadmap
- **DEFAULT_SEEDS = 3** — Use 3 seeds when stochastic variance matters and budget allows.
1. **Sanity stage** — data pipeline, metric correctness, one quick overfit or toy split
- **Every experiment must defend a claim.** If it does not change a reviewer belief, cut it.
- **Separate must-run from nice-to-have.** Do not let appendix ideas delay the core paper evidence.

# skills/ablation-planner/SKILL.md (L58, L118, L122)
- unnecessary_ablations: experiments that seem useful but won't add insight
- Every ablation must have a clear what_it_tests and expected_if_component_matters. No "just try it" experiments.
- Do not generate ablations for components identical to the baseline (no-op ablations).
```

*(Provenance context note: `skills/shared-references/review-scope-limits.md` in ARIS bounds review proposals on the research tool itself, whereas `HERO-Anti-OverDefense` above generalizes those scope limits to day-to-day ML and quantitative experiment runs.)*

---

### 2.2 `ResearAI/DeepScientist` (`Apache-2.0`, Commit `b36624417f0c6b8238ec02db37b94d6db2faa5b0`)

- Local snapshots:
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/SKILL.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/references/evidence-ladder.md`](../upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/experiment/references/evidence-ladder.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/analysis-campaign/references/campaign-design.md`](../upstream-skills/02-staged-evidence-and-pilot-first/DeepScientist-experiment-skills/src/skills/analysis-campaign/references/campaign-design.md)
- Upstream URL: <https://github.com/ResearAI/DeepScientist>

Verbatim three-tier evidence ladder (`evidence-ladder.md`), soundness-per-cost seed restraint (`campaign-design.md`), and anti-retry rule (`experiment/SKILL.md`):

```markdown
# src/skills/experiment/references/evidence-ladder.md (L7-18, L35)
- `minimum`
  - basic executable result
  - comparable setup
  - enough to show the direction is not obviously broken
- `solid`
  - main comparison is credible
  - baseline is strong and fair
  - results are stable enough to support the main claim
  - significance testing is present when superiority is claimed
- `maximum`
  - the main claim is already credible
  - additional analysis now broadens confidence, interpretation, or scope
Before spending heavily on `maximum` polish, first move the line from `minimum` to `solid`.

# src/skills/analysis-campaign/references/campaign-design.md (L62-65)
When resources are tight, optimize for soundness-per-cost:
- prefer one decisive, runnable contradiction or robustness slice over several speculative expensive slices
- use narrower sweeps, fewer seeds, shorter horizons, smaller held-out subsets, or cheaper diagnostics when they still answer the question honestly

# src/skills/experiment/SKILL.md (L93, L118)
6. Once the route is concrete, prefer one clean implementation pass, one bounded smoke or pilot run, and then one normal main run; retry only after a concrete failure, invalidity, or genuinely new evidence justifies another attempt.
- If a retry does not add new evidence, it is budget burn rather than progress.
```

---

### 2.3 `cpt13-g/build-research-evidence` (`Apache-2.0`, Commit `9383a2822ce9c1cc0f9596c73df1e1aa37c05ac7`)

- Local snapshots:
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/Research Spine.md`](../upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/Research%20Spine.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/.agents/skills/venue-evidence-audit/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/.agents/skills/venue-evidence-audit/SKILL.md)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/docs/PROTOCOLS.md`](../upstream-skills/02-staged-evidence-and-pilot-first/build-research-evidence/docs/PROTOCOLS.md)
- Upstream URL: <https://github.com/cpt13-g/build-research-evidence>

Verbatim `P0` hard gate, deterministic `Multi-seed: N/A` rule, and stop-on-decision protocol:

```markdown
# README.md
普通 AI 很容易把“能力强”变成“实验多”：不断加模块、换数据集、补测试、追分数，最后成本越来越高，论文主题反而越来越模糊。
- **关键阶段主动做减法。** 先把预算集中到决定核心 Claim 能否成立的 P0 骨干实验；无关扩展进入 Backlog。

# Research Spine.md (L314-315, L791-792, L878, L957-960, L1282-1303)
Stage C — Cheap Evaluation: 小数据 / 少Epoch / 小模型 / Proxy metric
P0未完成 → 禁止执行P1/P2/P3
实验问题一旦被接受条件或拒绝条件回答，就停止该Card。继续运行必须对应明确的未解决证据缺口、预期信息增益和成本，不能只以“做得更完整”为理由。
无法使用 Multi-seed 的确定性任务：Multi-seed: N/A
# 28. S8 — Supporting Experiments: P0 基本完成后才启动。候选：Ablation / Mechanism Validation / Parameter Sensitivity / ... / Robustness / Generalization / Statistical Significance ... 不是全部执行。

# .agents/skills/venue-evidence-audit/SKILL.md
A common but Claim-irrelevant experiment is P3/SKIP.
```

---

### 2.4 Pilot-First & Single-Seed Defaults Across `AutoSci`, `EvoMap`, `tashan`, `claude-system`, `ds-skills` & `quantskills`

- Local snapshots:
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/AutoSci-pilot-skills/i18n/en/skills/exp-pilot-run/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/AutoSci-pilot-skills/i18n/en/skills/exp-pilot-run/SKILL.md) (`PKU-DAIR/AutoSci`, `MIT`, `f747ed2264c6a99461cce3030776c427f94796b3`)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/EvoMap-AutoResearch/ar-runtime/.claude/agents/ar-planner.md`](../upstream-skills/02-staged-evidence-and-pilot-first/EvoMap-AutoResearch/ar-runtime/.claude/agents/ar-planner.md) (`EvoMap/AutoResearch`, `Apache-2.0`, `21f591298aca78690722686c38984ac2b7d6f7e6`)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/tashan-research-skills/skills/research-baseline-builder/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/tashan-research-skills/skills/research-baseline-builder/SKILL.md) (`TashanGKD/tashan-research-skills`, `MIT`, `9a3001b329778e68faa045da2d8ec5abe90f2ae0`)
  - [`../upstream-skills/02-staged-evidence-and-pilot-first/claude-system/claude/skills-experiment/implement/SKILL.md`](../upstream-skills/02-staged-evidence-and-pilot-first/claude-system/claude/skills-experiment/implement/SKILL.md) (`eschmitt88/claude-system`, `MIT`, `88b2253d49f362c4a67bebc32ba24af56ac1beb6`)
- External linked sources (not vendored due to license policy):
  - `wenmin-wu/ds-skills`: <https://raw.githubusercontent.com/wenmin-wu/ds-skills/718b09722905726c428fcc4eab4d470df4842545/skills/tabular/multi-seed-fold-averaging/SKILL.md> (no `LICENSE` file)
  - `quantskills/skill-model-hpo-evidence-driven`: <https://raw.githubusercontent.com/quantskills/skill-model-hpo-evidence-driven/main/SKILL.md> (`GPL-3.0`)
  - `HKUSTDial/Supervisor-Skills`: <https://raw.githubusercontent.com/HKUSTDial/Supervisor-Skills/main/skills/vibe-research-workflow/references/vibe-coding.md> (`CC-BY-NC-SA-4.0`)

Verbatim excerpts across these repositories:

```markdown
# PKU-DAIR/AutoSci — i18n/en/skills/exp-pilot-run/SKILL.md (L79, L112)
>Preliminary Experiment Purpose Reminder: The goal is to **detect obvious failures** (divergence, severe degradation, fundamental incompatibility), **not to measure final performance**. Follow the reduced configuration of the Pilot Spec: batch size = 1/4–1/8 of that in the paper, training steps = 10–30% of full training. ... Do not attempt to optimize for optimal results — a preliminary experiment only needs to confirm "no obvious collapse".
> **Pilot purpose reminder**: This is a **short, diagnostic run** — not a full experiment. The run should finish quickly (reduced steps). If it diverges or hangs beyond 2× estimated time, that itself is a useful signal. Report it; do not attempt rescue runs.

# TashanGKD/tashan-research-skills — skills/research-baseline-builder/SKILL.md
The goal is a defensible first experiment, not a model leaderboard.
**原则：先跑快基线（5-10分钟拿到数），再跑强基线**。
Do not overbuild. A clear baseline beats an impressive but uncheckable model.

# eschmitt88/claude-system — claude/skills-experiment/implement/SKILL.md (L20-23)
- --seeds <N>: run N times with different seeds and report mean ± std in metrics.json and Diagnostics... Default 1.

# wenmin-wu/ds-skills — skills/tabular/multi-seed-fold-averaging/SKILL.md (L48-51, external)
- **When to use**: Only when augmentation is stochastic; deterministic pipelines don't benefit
- **Cost**: N times slower per fold — offset by using fewer folds if needed
- **Alternative**: Fix a single seed and accept the variance; or use a larger validation set

# quantskills/skill-model-hpo-evidence-driven — SKILL.md (external GPL-3.0)
The default compatibility.profile=legacy_v1 preserves the historical test behavior and scores. It uses rankic_ir, trial-index-derived model seeds, no date sample weights, no multi-seed confirmation, non-strict point-in-time checks, and automatic fixed-test evaluation. Use research_v2 explicitly for robust block RankIC, common-seed trials, equal-date weights, multi-seed confirmation, strict point-in-time checks, and a sealed holdout.

# HKUSTDial/Supervisor-Skills — vibe-coding.md (external CC-BY-NC-SA-4.0)
- **Occam's razor**: do not add unnecessary code; less irrelevant context keeps AI focused.
- **Subtractive MVP thinking**: minimum visible product. Validate the core assumption with the smallest effort, then expand.
```

---

## Part III: Pinned Single Holdout vs. Cross-Validation Split Protocols

### 3.1 `Orchestra-Research/AI-Research-SKILLs` (`MIT`, Commit `773a52944ba4747a18bd4ae9ade53fff041adcbc`)

- Local snapshot: [`../upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/references/experiment-loop.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/references/experiment-loop.md)
- Upstream URL: <https://raw.githubusercontent.com/Orchestra-Research/AI-Research-SKILLs/main/10-optimization/ml-training-recipes/references/experiment-loop.md>

Verbatim pinned single validation shard protocol (L106–115):

```python
# Use last shard as validation (always the same data for consistent eval)
shard_files = sorted(glob("data/shard_*.bin"))
val_shard = shard_files[-1]       # pinned validation
train_shards = shard_files[:-1]   # everything else
```

```text
Split by shard, not by random sampling — this ensures no data leakage and makes the val set deterministic across experiments.
```

---

### 3.2 `eschmitt88/claude-system` (`MIT`, Commit `88b2253d49f362c4a67bebc32ba24af56ac1beb6`)

- Local snapshot: [`../upstream-skills/02-staged-evidence-and-pilot-first/claude-system/claude/rules/evaluation.md`](../upstream-skills/02-staged-evidence-and-pilot-first/claude-system/claude/rules/evaluation.md)
- Upstream URL: <https://raw.githubusercontent.com/eschmitt88/claude-system/88b2253d49f362c4a67bebc32ba24af56ac1beb6/claude/rules/evaluation.md>

Verbatim single seeded validation split and once-per-chain test evaluation rule (L43–48, L72–74):

```markdown
Experiments that are compared share the same seeded validation split and the same test split. `splits.yaml` is the authority: copy it, don't redefine it.

The only permitted access is a **final-scoring pass**: invoked explicitly at chain end (never inside /iterate --chain), with the single job of running the held-out evaluation and writing final_metrics.json. It runs **once per chain**. Never re-run it after further changes "to double-check"
```

---

### 3.3 `probabl-ai/skore-skills` (`BSD-3-Clause`, Commit `23ebe6567637f81c4130fd962ad2d2fca0bf2260`)

- Local snapshots:
  - [`../upstream-skills/03-zero-ceremony-loops-and-splits/skore-skills/skills/frame-ml-problem/references/validation.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/skore-skills/skills/frame-ml-problem/references/validation.md)
  - [`../upstream-skills/03-zero-ceremony-loops-and-splits/skore-skills/skills/evaluate-ml-pipeline/SKILL.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/skore-skills/skills/evaluate-ml-pipeline/SKILL.md)
- Upstream URL: <https://github.com/probabl-ai/skore-skills>

Verbatim first-class single-holdout (`1` and `predefined`) vs. cross-validation framing:

```markdown
# skills/frame-ml-problem/references/validation.md (L3-14)
The fold count is an integer of at least 1, or predefined.
1 is one train/test split drawn from a single table.
predefined means the data already has a separate training table and a test table.

# skills/evaluate-ml-pipeline/SKILL.md (L195-197, L242-245)
Empty split_kwargs plus a possible group column → back to build. Do not default to KFold. translation.splitter prefit is not a cv on the marker.
Escalate past evaluate only when the dispatcher is too coarse (references/reports.md): EstimatorReport for one held-out fit, CrossValidationReport for per-fold artifacts. Holdout uses EstimatorReport.
```

*(Auditor contextual note: In `evaluate-ml-pipeline/SKILL.md` L195–197, `"Do not default to KFold"` prevents silent group/temporal leakage when a group column or `prefit` holdout exists; paired with `validation.md` L3–14, `skore-skills` treats `1` single split and `predefined` train/test splits via `EstimatorReport` as first-class non-CV evaluation protocols. As documented in [`SOURCES_CATALOG.md`](SOURCES_CATALOG.md) Part III, the explicit prohibition telling AI coding agents to stop pedantically demanding `k`-fold CV on standard DL/ML benchmarks is a first-party operational boundary in [`../experiment-boundaries.md`](../experiment-boundaries.md) `§1`.)*

---

## Part IV: Claim-Driven Experiment Pruning & Press-Conference Framing

- Local snapshots:
  - [`../upstream-skills/04-claim-driven-experiment-framing/anti-defensive-writing-Skill/skills/anti-defensive-writing/SKILL.md`](../upstream-skills/04-claim-driven-experiment-framing/anti-defensive-writing-Skill/skills/anti-defensive-writing/SKILL.md) (`Adkid-Zephyr/anti-defensive-writing-Skill`, `MIT`, `e65bd9d8bf8ed8b9af809e5aff8237d76370876d`)
  - [`../upstream-skills/04-claim-driven-experiment-framing/ieee-experiment/skills/ieee-experiment/SKILL.md`](../upstream-skills/04-claim-driven-experiment-framing/ieee-experiment/skills/ieee-experiment/SKILL.md) (`CloudWave818/ieee-skills`, `MIT`, `ee30fda73e76b93ede86c07b90bcd09319a50f16`)
  - [`../upstream-skills/04-claim-driven-experiment-framing/Kiterlin-anti-defensive-writing/SKILL.md`](../upstream-skills/04-claim-driven-experiment-framing/Kiterlin-anti-defensive-writing/SKILL.md) (`Kiterlin/anti-defensive-writing`, `MIT`, `f516147d017a3fe43ae99192cb89d8261b0c8679`)
- External linked sources:
  - `Adkid-Zephyr/oral-paper-skill`: <https://raw.githubusercontent.com/Adkid-Zephyr/oral-paper-skill/main/skills/oral-paper-skill/SKILL.md> (no standalone `LICENSE` file)
  - `klarkxy/no-stop-gpt`: <https://raw.githubusercontent.com/klarkxy/no-stop-gpt/main/skills/no-stop-gpt/SKILL.md> (custom SATA 2.1 license)

Verbatim claim-pruning and anti-`"Match everything"` rules:

```markdown
# Adkid-Zephyr/anti-defensive-writing-Skill — skills/anti-defensive-writing/SKILL.md
3. **打不过的维度，不设为比赛项目。** 某指标不占优势，就不要把叙事建立在该指标上。重新选择更能反映本文价值的任务定义、评价维度、应用场景、约束条件或比较口径。
5. **控制比较范围。** 不追求"所有数据集、所有指标全面领先"。只提出证据能牢固支撑的主张。说服力来自主张与证据高度一致，而不是比较项目数量最多。

## 三、实验规则
实验不是结果仓库，而是论证工具。每个实验必须承担明确职责之一：证明核心方法有效; 证明优势来自关键机制; 证明方法在目标场景中具有价值; 排除最可能的替代解释。无法强化主线、容易分散注意力或引出无关争论的实验：删除、弱化、移动或重新设计。

# Adkid-Zephyr/oral-paper-skill — skills/oral-paper-skill/SKILL.md (L56, external)
For a proposed experiment, specify only what changes the decision: the claim, comparison, unit of analysis, relevant controlled conditions, outcome, and how results would change the interpretation. “Match everything” may answer the wrong question; distinguish component attribution from comparing systems as delivered.

# CloudWave818/ieee-skills — skills/ieee-experiment/SKILL.md & static/core/stance.md
Do not recommend unnecessary experiments that do not support a stated claim.
Do not treat "more experiments" as automatically better. Prioritize experiments that close the reviewer's proof gap.
Do not reward experiments that are numerous but disconnected from the paper's central claims.

# klarkxy/no-stop-gpt — skills/no-stop-gpt/SKILL.md (L164, external SATA 2.1)
- **Verify proportionally:** Choose checks that can change the decision or expose a relevant regression, honoring the user's verification constraints and distinguishing performed checks from proposals. Use bounded experiments only for uncertainty they can resolve; ablation is not a prerequisite for each cut.
```
