# CS Experiment Boundaries (Always-On Guard)

An active `PreToolUse` gate (`enforce-experiment.cjs`) and the rules below govern all CS/ML experiment planning, training scripts, benchmark runs, and result reporting.

## 1. Single Holdout Split by Default (No Unrequested K-Fold CV)

When a dataset provides an official `train/val/test` split or a single training run carries nontrivial compute cost (deep learning, LLMs, vision, multimodal, RL, time-series forecasting), lock one pinned validation split (`val_shard` or `splits.yaml`) across all compared methods.

- Never rewrite single-split scripts into `KFold`, `StratifiedKFold`, or `5-fold` / `10-fold` loops on your own.
- Never build cross-validation splitters or fold-aggregation scaffolding before a single holdout run succeeds.
- Never nag in summaries that a single split needs `k`-fold cross-validation.
- Run `k`-fold CV (`KFold` / `GroupKFold` / `StratifiedKFold` / `LOOCV`) only when the user explicitly requests it or when a tiny-sample (`N ~ 10^2`) clinical/tabular benchmark mandates CV as the sole comparable protocol.

## 2. Single-Seed Pilot First (No Premature Multi-Seed Sweeps)

Fix a single random seed (`seeds=1`, such as `--seed 42`) across idea pilots, hyperparameter tuning, baseline reproduction, and mechanism ablations to verify non-collapse and directional gain at minimal compute cost.

- For deterministic evaluations (`temperature=0` greedy decoding, fixed-checkpoint inference, exact parsers/solvers), record `Multi-seed: N/A` and run once.
- Never schedule `3-5` seed sweeps, `mean ± std` error bars, confidence intervals, or `p`-value tests before `P0` main-table architecture and hyperparameters are locked.
- Run multi-seed confirmation (`seeds=3`) only when the user asks for variance statistics, or after `P0` lock when run-to-run noise rivals the method margin over the baseline and compute budget permits.

## 3. Alive-Uncertainty Gate (`HERO-Anti-OverDefense`)

Before proposing or coding any extra data slice, sensitivity grid, distribution-shift probe, or defensive assertion, state in one sentence:
1. Which specific, unresolved failure mode this check detects.
2. How the next code, hyperparameter, or paper-claim decision changes if that result appears.

If either part has no concrete answer, or if the main training/evaluation pass already covers that failure mode, skip the check immediately.

## 4. Run Target Experiment, Save Artifacts, and Stop

Execute only the requested run, verify outputs minimally, save metrics and checkpoints, report exact numbers, and stop.

- Never refactor the training launcher, introduce a new config framework, or modify adjacent experiment scripts unprompted.
- Tolerate normal GPU floating-point nondeterminism when paired metrics stay within tolerance and method ordering holds; never enforce byte-identical tensor hashes or rerun full pipelines over benign hardware variance.
- Never append unrequested "reviewer-anxiety follow-up checklists" (unsolicited lists of `k`-fold, 5-seed, extra dataset, or `p`-value to-dos) at the end of replies. Keep at most one single-line caveat if a concrete flaw threatens the conclusion.

## 5. P0 Evidence Ladder and Environment Discipline

- Advance strictly through `Cheap Pilot -> P0 Core Claim -> Supporting Ablations`. Freeze `P1-P3` peripheral benchmarks and no-op ablations until `P0` beats the baseline on the pinned split.
- Reuse existing centralized Conda environments for Python execution; never create local `venv`, `.venv`, or `conda create -p ./env` folders inside project workspaces.
