# Karpathy & Scholar ML Experimentation Classics (Verbatim Primary Archive)

> **Source Authority & Provenance (`零AI自创铁律`)**
> Every methodological excerpt, stage checklist, and diagnostic criterion in this archive is extracted directly from verified peer-reviewed articles, arXiv preprints, author essays, and open-source research repositories:
> 1. `Andrej Karpathy (2019 & 2026)`: [*A Recipe for Training Neural Networks*](https://karpathy.github.io/2019/04/25/recipe/) (`2019-04-25`) + [`karpathy/autoresearch`](https://github.com/karpathy/autoresearch) (`commit 228791fb499afffb54b46200aca536f79142f117`)
> 2. `Zachary C. Lipton & Jacob Steinhardt (ICML 2018 / CACM 2019)`: *Troubling Trends in Machine Learning Scholarship* | arXiv: [`1807.03341`](https://arxiv.org/abs/1807.03341) | DOI: [`10.1145/3316774`](https://doi.org/10.1145/3316774)
> 3. `Xavier Bouthillier et al. (MLSys 2021)`: *Accounting for Variance in Machine Learning Benchmarks* | arXiv: [`2103.03098`](https://arxiv.org/abs/2103.03098) | DOI: [`10.48550/arXiv.2103.03098`](https://doi.org/10.48550/arXiv.2103.03098) | [MLSys Proceedings](https://proceedings.mlsys.org/paper_files/paper/2021/hash/0184b0cd3cfb185989f858a1d9f5c1eb-Abstract.html)
> 4. `Joelle Pineau et al. (JMLR 2021)`: *Improving Reproducibility in Machine Learning Research (A Report from the NeurIPS 2019 Reproducibility Program)* | [JMLR v22/20-303](https://jmlr.org/papers/v22/20-303.html) | arXiv: [`2003.12206`](https://arxiv.org/abs/2003.12206) | [ML Reproducibility Checklist PDF](https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf)
> 5. `Simon Peyton Jones (2017) & Brett Mensh and Konrad Kording (2017)`: [*How to Write a Great Research Paper*](https://simon.peytonjones.org/great-research-paper/) (DOI: [`10.4230/OASIcs.ICCSW.2017.1`](https://drops.dagstuhl.de/entities/document/10.4230/OASIcs.ICCSW.2017.1)) & [*Ten Simple Rules for Structuring Papers*](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005619) (DOI: [`10.1371/journal.pcbi.1005619`](https://doi.org/10.1371/journal.pcbi.1005619))

---

## 1. Andrej Karpathy: *A Recipe for Training Neural Networks* (2019) & `karpathy/autoresearch` (2026)

### 1.1 *A Recipe for Training Neural Networks* (`https://karpathy.github.io/2019/04/25/recipe/`)

- Author: Andrej Karpathy
- Published: April 25, 2019
- Primary URL: <https://karpathy.github.io/2019/04/25/recipe/>
- Companion open-source skill encoding this recipe: [`../upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/SKILL.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/SKILL.md)

Karpathy frames neural network experimentation around two structural properties (`1) Neural net training is a leaky abstraction` and `2) Neural net training fails silently`), concluding that introducing unverified complexity all at once guarantees silent misconfigurations. His six-stage progression starts with a single fixed random seed, disabled regularization, trivial baselines, and single-batch overfitting before any architectural customization or hyperparameter sweep:

| Stage | Core Objective | Key Experimental Discipline in Karpathy (2019) |
|:---|:---|:---|
| `1. Become one with the data` | Inspect raw examples, distributions, duplicates, and label noise before touching model code | Spend hours scanning examples and outliers; verify raw tensors right before the network input |
| `2. End-to-end skeleton + dumb baselines` | Build trust in the training/eval pipeline with a tiny model (`linear classifier` or tiny ConvNet) | Fix a single random seed, turn off data augmentation, verify init loss (e.g. `-log(1/C)`), run an input-independent zeroed baseline, and overfit a single batch of >= 2 examples to minimum loss |
| `3. Overfit` | Reach low training error using a standard proven backbone | Copy-paste the simplest established architecture (`"don't be a hero"`), add signals one by one (`"complexify only one at a time"`), disable LR decay defaults early |
| `4. Regularize` | Trade training accuracy for validation accuracy only after overfitting works | Add real data first, then augmentation, pretrained weights, smaller input dimensionality, weight decay, and early stopping on validation loss |
| `5. Tune` | Explore model and hyperparameter space | Prefer random search over grid search because neural nets are far more sensitive to a subset of hyperparameters |
| `6. Squeeze out the juice` | Final late-stage gains once architecture and recipe are validated | Ensembling / distillation and extended training schedules |

Verbatim excerpts from <https://karpathy.github.io/2019/04/25/recipe/>:

```text
What we try to prevent very hard is the introduction of a lot of “unverified” complexity at once, which is bound to introduce bugs/misconfigurations that will take forever to find (if ever).

fix random seed. Always use a fixed random seed to guarantee that when you run the code twice you will get the same outcome. This removes a factor of variation and will help keep you sane.

simplify. Make sure to disable any unnecessary fanciness. As an example, definitely turn off any data augmentation at this stage. Data augmentation is a regularization strategy that we may incorporate later, but for now it is just another opportunity to introduce some dumb bug.

input-independent baseline. Train an input-independent baseline, (e.g. easiest is to just set all your inputs to zero). This should perform worse than when you actually plug in your data without zeroing it out. Does it? i.e. does your model learn to extract any information out of the input at all?

overfit one batch. Overfit a single batch of only a few examples (e.g. as little as two). To do so we increase the capacity of our model (e.g. add layers or filters) and verify that we can reach the lowest achievable loss (e.g. zero). ... If they do not, there is a bug somewhere and we cannot continue to the next stage.

don’t be a hero. ... I always advise people to simply find the most related paper and copy paste their simplest architecture that achieves good performance. E.g. if you are classifying images don’t be a hero and just copy paste a ResNet-50 for your first run. You’re allowed to do something more custom later and beat this.

complexify only one at a time. If you have multiple signals to plug into your classifier I would advise that you plug them in one by one and every time ensure that you get a performance boost you’d expect. Don’t throw the kitchen sink at your model at the start.

random over grid search. For simultaneously tuning multiple hyperparameters it may sound tempting to use grid search to ensure coverage of all settings, but keep in mind that it is best to use random search instead.
```

---

### 1.2 `karpathy/autoresearch`: Fixed 5-Minute Budget, Single-File Scope & Simplicity Criterion (2026)

- Upstream repository (external link; declares `## License: MIT` in `README.md` L90–92 without a standalone `LICENSE` file): <https://github.com/karpathy/autoresearch> (Commit `228791fb499afffb54b46200aca536f79142f117`)
- Verified raw files:
  - <https://raw.githubusercontent.com/karpathy/autoresearch/master/README.md>
  - <https://raw.githubusercontent.com/karpathy/autoresearch/master/program.md>
- MIT-licensed `SKILL.md` adaptations vendored locally:
  - [`../upstream-skills/03-zero-ceremony-loops-and-splits/autoresearch/.agents/skills/autoresearch/SKILL.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/autoresearch/.agents/skills/autoresearch/SKILL.md) (`uditgoenka/autoresearch`)
  - [`../upstream-skills/03-zero-ceremony-loops-and-splits/codex-autoresearch/SKILL.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/codex-autoresearch/SKILL.md) (`leo-lilinxiao/codex-autoresearch`)
  - [`../upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/references/experiment-loop.md`](../upstream-skills/03-zero-ceremony-loops-and-splits/AI-Research-SKILLs-experiment-loop/10-optimization/ml-training-recipes/references/experiment-loop.md) (`Orchestra-Research/AI-Research-SKILLs`)

Verbatim design choices (`README.md` L61–65) and `Simplicity criterion` (`program.md` L23, L28–37):

```markdown
# karpathy/autoresearch — README.md (L61-65)
## Design choices
- **Single file to modify.** The agent only touches `train.py`. This keeps the scope manageable and diffs reviewable.
- **Fixed time budget.** Training always runs for exactly 5 minutes, regardless of your specific platform. This means you can expect approx 12 experiments/hour and approx 100 experiments while you sleep.
- **Self-contained.** No external dependencies beyond PyTorch and a few small packages. No distributed training, no complex configs. One GPU, one file, one metric.

# karpathy/autoresearch — program.md (L23, L28-37)
Each experiment runs on a single GPU. The training script runs for a **fixed time budget of 5 minutes** (wall clock training time, excluding startup/compilation). You launch it simply as: `uv run train.py`.

**What you CANNOT do:**
- Modify `prepare.py`. It is read-only. It contains the fixed evaluation, data loading, tokenizer, and training constants (time budget, sequence length, etc).
- Install new packages or add dependencies. You can only use what's already in `pyproject.toml`.
- Modify the evaluation harness. The `evaluate_bpb` function in `prepare.py` is the ground truth metric.

**Simplicity criterion**: All else being equal, simpler is better. A small improvement that adds ugly complexity is not worth it. Conversely, removing something and getting equal or better results is a great outcome — that's a simplification win. When evaluating whether to keep a change, weigh the complexity cost against the improvement magnitude. A 0.001 val_bpb improvement that adds 20 lines of hacky code? Probably not worth it. A 0.001 val_bpb improvement from deleting code? Definitely keep. An improvement of ~0 but much simpler code? Keep.
```

---

## 2. Zachary C. Lipton & Jacob Steinhardt: *Troubling Trends in Machine Learning Scholarship* (ICML 2018 / *CACM* 2019)

- Authors: Zachary C. Lipton (Carnegie Mellon University) & Jacob Steinhardt (UC Berkeley)
- Publication: *ICML 2018: The Debates* & *Communications of the ACM*, Vol. 62, No. 6, pp. 45–53 (June 2019)
- Verified URLs & DOIs:
  - <https://arxiv.org/abs/1807.03341> (`DOI: 10.48550/arXiv.1807.03341`)
  - <https://doi.org/10.1145/3316774>
  - <https://www.approximatelycorrect.com/2018/07/10/troubling-trends-in-machine-learning-scholarship/index.html>

### Four Empirical & Scholarly Pathologies Documented by Lipton & Steinhardt

| Pathology in Lipton & Steinhardt (2018/2019) | Failure Pattern in ML Experimentation | Concrete Remedy Recommended by the Authors |
|:---|:---|:---|
| `1. Explanation vs. Speculation (§3.1)` | Presenting unverified intuitions (such as unmeasured `"internal covariate shift"`) as established causal explanations | Separate untested intuition into an explicit motivation hypothesis or measure the posited quantity directly |
| `2. Failure to Identify Sources of Empirical Gains (§3.2)` | Bundling multiple architectural modifications while gains actually come from hyperparameter tuning or weak baseline tuning (e.g. Melis et al. on LSTMs) | Isolate changes one by one; pair strong tuned baselines with targeted ablations and error analysis answering *what worked and why* |
| `3. Mathiness (§3.3)` | Inserting decorative notation or tangential theorems to intimidate reviewers rather than clarify predictions | Apply the prediction test below; delete ornamental equations that do not constrain system behavior |
| `4. Misuse of Language (§3.4)` | Anthropomorphic labels, overloaded mathematical terms (`"deconvolution"`), and undefined Minsky *suitcase words* | Define operational metrics explicitly and bind claims strictly to measured benchmark distributions |

Verbatim diagnostic test from Lipton & Steinhardt (`arXiv:1807.03341`, `§3.3` & `§5.1`):

```text
Like mathematical theory, mathiness uses a mixture of words and symbols, but instead of making tight links, it leaves ample room for slippage between statements in natural language versus formal language.

When writing, we recommend asking the following question: Would I rely on this explanation for making predictions or for getting a system to work? This can be a good test of whether a theorem is being included to please reviewers or to convey actual insight.
```

---

## 3. Xavier Bouthillier et al.: *Accounting for Variance in Machine Learning Benchmarks* (MLSys 2021)

- Authors: Xavier Bouthillier, Pierre Delaunay, Mirko Bronzi, Assya Trofimov, Brennan Nichyporuk, Justin Szeto, Nazanin Mohammadi Sepahvand, Edward Raff, Kanika Madan, Voleti Vikram, Samira Ebrahimi Kahou, Vincent Michalski, Tal Arbel, Chris Pal, Gaël Varoquaux, Pascal Vincent (Mila / Université de Montréal / INRIA)
- Venue: *Proceedings of Machine Learning and Systems (MLSys 2021)*, Vol. 3, pp. 747–769
- Verified URLs & DOI:
  - <https://arxiv.org/abs/2103.03098> (`DOI: 10.48550/arXiv.2103.03098`)
  - <https://proceedings.mlsys.org/paper_files/paper/2021/hash/0184b0cd3cfb185989f858a1d9f5c1eb-Abstract.html>

Verbatim abstract from `arXiv:2103.03098`:

```text
Strong empirical evidence that one machine-learning algorithm A outperforms another one B ideally calls for multiple trials optimizing the learning pipeline over sources of variation such as data sampling, data augmentation, parameter initialization, and hyperparameters choices. This is prohibitively expensive, and corners are cut to reach conclusions. We model the whole benchmarking process, revealing that variance due to data sampling, parameter initialization and hyperparameter choice impact markedly the results. We analyze the predominant comparison methods used today in the light of this variance. We show a counter-intuitive result that adding more sources of variation to an imperfect estimator approaches better the ideal estimator at a 51 times reduction in compute cost. Building on these results, we study the error rate of detecting improvements, on five different deep-learning tasks/architectures. This study leads us to propose recommendations for performance comparisons.
```

### Methodological Implications for Staged Experimentation

1. `Exhaustive Multi-Factor Re-Sampling Is Compute-Prohibitive`: Bouthillier et al. quantify directly why running full nested re-optimizations across data splits, random seeds, and hyperparameter sweeps on deep learning benchmarks costs orders of magnitude (`51x`+) more compute than practical research budgets permit.
2. `When Variance Accounting Matters vs. When It Burns Budget`: During exploratory iteration (`Pilot` / `Smoke` / hyperparameter sanity checks), fixing a single seed and a single pinned validation split (Karpathy 2019 Step 2) isolates code bugs and large directional effects cheaply. Variance estimation across random perturbations (`3..5` randomized trials varying seed/init/data order) belongs at the final comparison stage (`P0` table lock) when comparing close methods to rule out noise.
3. `Varying Multiple Noise Sources per Trial Beats Varying Seed Alone`: When a final multi-run comparison IS warranted and budget allows, randomizing multiple uncontrolled nuisance factors across those `N` runs yields a less biased uncertainty estimate than repeating identical hyperparameters and split order with `N` weight-init seeds alone.

---

## 4. Joelle Pineau et al.: *Improving Reproducibility in Machine Learning Research* & The ML Reproducibility Checklist (*JMLR* 2021)

- Authors: Joelle Pineau, Philippe Vincent-Lamarre, Koustuv Sinha, Vincent Larivière, Alina Beygelzimer, Florence d'Alché-Buc, Emily Fox, Hugo Larochelle
- Venue: *Journal of Machine Learning Research (JMLR)*, Vol. 22, No. 164, pp. 1–20 (2021)
- Verified URLs & DOI:
  - <https://jmlr.org/papers/v22/20-303.html>
  - <https://arxiv.org/abs/2003.12206> (`DOI: 10.48550/arXiv.2003.12206`)
  - <https://www.cs.mcgill.ca/~jpineau/ReproducibilityChecklist.pdf>

Verbatim abstract from `arXiv:2003.12206` (*JMLR* v22/20-303):

```text
One of the challenges in machine learning research is to ensure that presented and published results are sound and reliable. Reproducibility, that is obtaining similar results as presented in a paper or talk, using the same code and data (when available), is a necessary step to verify the reliability of research findings. Reproducibility is also an important step to promote open and accessible research, thereby allowing the scientific community to quickly integrate new findings and convert ideas to practice. Reproducibility also promotes the use of robust experimental workflows, which potentially reduce unintentional errors. In 2019, the Neural Information Processing Systems (NeurIPS) conference, the premier international conference for research in machine learning, introduced a reproducibility program, designed to improve the standards across the community for how we conduct, communicate, and evaluate machine learning research. The program contained three components: a code submission policy, a community-wide reproducibility challenge, and the inclusion of the Machine Learning Reproducibility checklist as part of the paper submission process. In this paper, we describe each of these components, how it was deployed, as well as what we were able to learn from this initiative.
```

### Core Distinction in the NeurIPS ML Reproducibility Checklist

| Checklist Dimension (`Pineau et al., 2021`) | What Scientific Reproducibility Actually Requires (Disclosure & Exactness) | What Over-Defensive Agents Misread It As (Unrequested Ceremony) |
|:---|:---|:---|
| `Dataset & Splits` | State exact dataset version, sample counts, excluded examples, and exact `train / validation / test` split definition | Rewriting an official benchmark split into `5-fold` or `10-fold` cross-validation without user request |
| `Hyperparameters & Compute` | Record range of hyperparameters considered, criterion for selecting final configuration, GPU type, and runtime | Launching wide grid sweeps or building custom configuration frameworks when asked to run a single parameter setting |
| `Runs & Central Tendency / Variation` | Clearly state number of evaluation runs (`1` or `N`), exact metric definition, and variation statistics *if* multiple runs were executed | Refusing to report or advance from a `seeds=1` exploratory or deterministic run until `5` seeds and `p`-values are computed |
| `Code & Dependencies` | Provide runnable scripts and exact command arguments needed to reproduce the reported table | Adding SHA-256 artifact hash chains, byte-identical kernel locks, or multi-layer wrapper abstractions |

---

## 5. Simon Peyton Jones (2017) & Mensh and Kording (2017): Claim-Centered & Refutable Experiments

### 5.1 Simon Peyton Jones: *How to Write a Great Research Paper*

- Author: Simon Peyton Jones (Microsoft Research, Cambridge)
- Verified URLs & DOI:
  - <https://simon.peytonjones.org/great-research-paper/>
  - <https://drops.dagstuhl.de/entities/document/10.4230/OASIcs.ICCSW.2017.1> (`DOI: 10.4230/OASIcs.ICCSW.2017.1`)

Verbatim principles linking paper structure directly to what experiments to run and keep:

```text
#1 Don't wait: write
Writing papers is a primary mechanism for doing research (not just for reporting it).
Forces us to be clear, focused; Crystallises what we don't understand.

#2 Identify your key idea
Your paper should have just one 'ping': one clear, sharp idea. You may not know exactly what the ping is when you start writing; but you must know when you finish. If you have lots of ideas, write lots of papers.

#4 Nail your contributions to the mast (Contributions should be refutable)
NO:  "We study its properties" / "We have used WizWoz in practice"
YES: "We have built a GUI toolkit in WizWoz, and used it to implement a text editor (Section 5). The result is half the length of the Java version."

#6 Put your readers first
Do not recapitulate your personal journey of discovery. This route may be soaked with your blood, but that is not interesting to the reader. Instead, choose the most direct route to the idea.
```

---

### 5.2 Brett Mensh & Konrad Kording: *Ten Simple Rules for Structuring Papers* (*PLOS Computational Biology*, 2017)

- Authors: Brett Mensh & Konrad Kording
- Venue: *PLOS Computational Biology* 13(9): e1005619 (September 28, 2017; CC-BY Open Access)
- Verified URL & DOI: <https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1005619> (`DOI: 10.1371/journal.pcbi.1005619`)

Verbatim rules governing experimental focus and anti-lab-diary reporting:

```text
Rule 1: Focus your paper on a central contribution, which you communicate in the title
Focus on a single message; papers that simultaneously focus on multiple contributions tend to be less convincing about each and are therefore less memorable.

Rule 3: Stick to the context-content-conclusion (C-C-C) scheme
They do not care about the chronological path by which you reached a result; they just care about the ultimate claim and the logic supporting it.

Rule 4: Optimize your logical flow by avoiding zig-zag and using parallelism
Only the central idea of the paper should be touched upon multiple times. Otherwise, each subject should be covered in only one place in order to minimize the number of subject changes.

Rule 7: Deliver the results as a sequence of statements, supported by figures, that connect logically to support the central contribution
```
