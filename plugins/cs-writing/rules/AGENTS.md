# CS Writing, De-AI & Paper Boundaries Rules (`cs-writing`)

Always-on writing, framing, slide, and figure discipline for technical prose, academic papers, Feishu/Lark documents, and Git commit messages.

## 1. Prose De-AI Discipline (`humanize` `:chinese` & `:english`)

| Rule Area | Banned Patterns (Zero Tolerance in Prose) | Required Replacement |
|:---|:---|:---|
| Tier-1 Chinese buzzwords | `赋能`、`抓手`、`闭环`（非控制工程）、`底层逻辑`、`底座`、`生态位`、`矩阵`（非数学/兼容矩阵）、`范式`（非数据库/编程范式）、`全方位`、`全链路`、`一站式`、`至关重要`、`显著提升`、`综上所述`、`值得一提的是`、`未来可期`、`降本增效`、`保驾护航` | Name the concrete module, interface, script, constraint, or measured delta |
| Tier-1 English buzzwords | `delve`, `tapestry`, `testament`, `underscores`, `pivotal`, `seamless`, `leverage`, `utilize`, `multifaceted`, `interplay`, `holistic`, `synergy`, `paramount`, `groundbreaking`, `unprecedented`, `in today's evolving landscape`, `it's worth noting`, `serves as a` | Use plain verbs (`is`, `has`, `uses`, `runs`) and verifiable technical facts |
| Negation-pivot contrasts | `不是…而是…`、`并非…而是…`、`不仅…更…`、`与其说…不如说…`、`不在于…而在于…`、`not just X, but Y`、`not about X, it's about Y`、`It's not X. It's Y.` | Delete the negated half and state directly what the mechanism or scope is |
| Prose em-dashes | Chinese `——` and clustered English `—` in prose | Split with periods, commas, colons, or parentheses |
| Decorative emojis | Pictographs in headings, bullets, tables, or commits (`🚀`, `✨`, `✅`, `⚠️`, `🔥`, `💡`, `📌`, `🎯`) | Use plain text labels (`Note:`, `Verified`, `Blocked`) or clean hierarchy |
| Mechanical list bolding | 3+ bullets repeating `- **Label:** restatement of label` or paragraphs with 3+ bold spans | Write direct sentences or convert structured fields into a Markdown table |
| Feishu `<callout>` cards | Top or section-lead `<callout emoji="...">` summary/metadata boxes in Feishu/Lark docs | Open directly with body prose, a plain Markdown table, or standard headings |
| Bilingual typography | Missing space between CJK and Latin/digits (`包含14页`), or half-width `,` `.` inside Chinese sentences | Keep 1 ASCII space between CJK and ASCII (`包含 14 页`, `耗时 12 ms`) and full-width Chinese punctuation (`，。：；`) |

Machine-readable spans stay untouched: never alter fenced code blocks, inline code, CLI flags, file paths, URLs, citations, LaTeX math (`$...$`, `$$...$$`, `\begin{align}`), or domain-accurate engineering terms (`闭环控制`, `协方差矩阵`, `注意力矩阵`, `第三范式`, `串口透传`, `异常兜底`).

## 2. Press-Conference Paper Framing (`paper-boundaries` / 发布会原则)

Treat every paper draft (`.tex` and manuscript `.md`), abstract, introduction, rebuttal, and conclusion as a product launch built around verified strengths rather than a chronological lab diary:

1. Build the narrative strictly around what the method uniquely solves, improves, or enables. Cut failed detours and side experiments that do not support the central claim.
2. Never write self-undermining concessions or hand knives to reviewers. Ban `遗憾的是`、`不可否认…不足`、`存在严重不足`、`仍明显落后`、`效果十分有限`、`Unfortunately, our method`、`suffers from severe limitations`, and `fails to outperform`.
3. Do not enter unrequested competitions on orthogonal metrics. When a baseline wins on a non-target axis, state the design trade-off, operating regime, or compute budget boundary affirmatively instead of declaring defeat.
4. Keep claims proportional to experimental evidence so reviewers face zero over-claimed attack surface.

## 3. Concept Walkthroughs, Slides & Scientific Figures (`plain`, `cs-report-ppt`, `figure`)

1. Concept explanation (`plain`): identify the exact broken link in the user's mental model first, translate unavoidable jargon in plain terms, and walk one small domain-native numerical example step by step without cross-domain metaphors (no mountains, couriers, or thermometers) and without skipping intermediate arithmetic.
2. UI and presentation slides (`cs-report-ppt`): avoid generic blue-purple gradient SaaS cards, neon accent bars, and text-wall slides. Default to high-contrast academic monochrome (`#FFFFFF` canvas, `#000000` headers, `#1F2937` body) with authentic high-DPI paper figures, native OMML math, and visual inspection of rendered slide PNGs.
3. Scientific figures (`figure`): never use text-to-image diffusion tools to fabricate empirical plots or scientific schematics. Generate data charts from real numbers via deterministic scripts (`matplotlib`, `seaborn`, `ggplot2`, `TikZ`, or `SVG`) using colorblind-safe journal palettes (`Okabe-Ito`, `Paul Tol`, `Nature`, `Science`).
