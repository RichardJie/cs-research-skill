#!/usr/bin/env node
'use strict';

/**
 * Fast (< 15 ms) zero-dependency PreToolUse prose De-AI & paper-boundaries guard.
 * Supports both:
 *   - Google Antigravity (`payload.toolCall` -> stdout `{"decision":"ask"}` / `{"decision":"deny","reason":"..."}`, exit 0)
 *   - Claude Code (`payload.tool_name` -> stdout `{}` exit 0 / stderr + exit 2)
 */

const fs = require('fs');
const path = require('path');

// ---------------------------------------------------------------------------
// 1. Exemptions & User-Intent Overrides
// ---------------------------------------------------------------------------

const EXEMPT_DIR_RE =
  /(?:^|\/)(?:upstream-skills|curated-guides|nature-figure-skill|node_modules|\.git|tests?|__tests__|fixtures?|test-data)(?:\/|$)/i;

const EXEMPT_META_FILE_RE =
  /(?:^|\/)(?:SKILL\.md|AGENTS\.md|CLAUDE\.md|GEMINI\.md|SOURCES_CATALOG\.md|(?:chinese|english|paper-boundaries|experiment-boundaries|deai|de-ai|slop|banned|humanize|anti-defensive)[^/]*\.md)$/i;

const EXEMPT_TEST_SCRIPT_RE =
  /(?:^|\/)(?:test[_-][^/]+|[^/]+[_-]test\.[^/]+|[^/]+\.(?:test|spec)\.[^/]+)$/i;

const PROSE_EXTS = new Set(['.md', '.mdx', '.txt', '.tex', '.rst']);
const FEISHU_PY_RE = /(?:feishu|lark|wiki|docx)/i;
const PAPER_DRAFT_PATH_RE =
  /(?:paper|manuscript|draft|abstract|intro|introduction|conclusion|related[_-]?work|rebuttal|thesis)/i;

const USER_ALLOW_ALL_RE =
  /(?:(?:测试|演示|举例|示例|保留原文|原样保留|不要改写|跳过检查|test|testing|demo|demonstrate|benchmark|verify|bypass|disable|skip)\s*[^.!?\r\n]{0,28}?(?:ai\s*(?:味|模式|套话|词汇|slop|pattern|buzzword|tell)|de-?ai|enforce-writing|writing[-_ ]?hook|禁用词|反例)|(?:keep|preserve|allow)\s+(?:all\s+)?(?:ai\s+(?:patterns?|buzzwords?|tells?|slop)|original\s+(?:wording|phrasing))|--no-deai|\[skip-deai\]|allow-ai-patterns)/i;

const USER_ALLOW_EMOJI_RE =
  /(?:(?:保留|允许|加上|添加|使用|带|加个)\s*(?:装饰性\s*)?(?:emoji|emojis|表情|图标|callout|高亮块)|(?:emoji|emojis|表情|callout)\s*(?:保留|允许|可以|别删|不要删)|\b(?:keep|allow|include|add|use|preserve|with)\s+(?:decorative\s+)?(?:emojis?|emoticons?|callouts?))/i;

const USER_ALLOW_LIMITATIONS_RE =
  /(?:写一段局限性|补充局限性|专门写不足|limitations?\s+section|add\s+limitations|explicit\s+limitations)/i;

function isExemptPath(filePath) {
  if (!filePath) return false;
  const norm = String(filePath).replace(/\\/g, '/');
  return (
    EXEMPT_DIR_RE.test(norm) ||
    EXEMPT_META_FILE_RE.test(norm) ||
    EXEMPT_TEST_SCRIPT_RE.test(norm)
  );
}

function parseUserOverrides(payload) {
  const text = String(
    payload?.lastUserInput ||
      payload?.user_prompt ||
      payload?.userPrompt ||
      payload?.prompt ||
      ''
  );
  if (!text) {
    return { allowAll: false, allowEmoji: false, allowLimitations: false };
  }
  return {
    allowAll: USER_ALLOW_ALL_RE.test(text),
    allowEmoji: USER_ALLOW_EMOJI_RE.test(text),
    allowLimitations: USER_ALLOW_LIMITATIONS_RE.test(text),
  };
}

// ---------------------------------------------------------------------------
// 2. Engineering Domain Whitelists & Pattern Catalogs (ported from scan_deai.py)
// ---------------------------------------------------------------------------

const ENGINEERING_WHITELIST_RES = [
  /闭环(?:控制|反馈|系统|电路|伺服|回路|环路|增益)/g,
  /(?:变换|转换|旋转|投影|模型|视图|邻接|稀疏|单位|逆|转置|混淆|支持|兼容|兼容性|权限|责任|测试|平台|版本|键盘|像素|点阵|参数|状态|相关性|协方差|权重|注意力|特征|嵌入|词向量|查询|键|值|雅可比|海森|对角|正交|对称|半正定|正定|距离|相似度|转移|核|低秩|随机|分块|系数|单应性|本质|相机|内参|外参)矩阵|矩阵(?:乘法|运算|求逆|分解|转置|范数|维度|元素|补全|近似)/g,
  /(?:第一|第二|第三|第四|BC|编程|函数式|响应式|声明式|命令式|面向对象|逻辑编程|数据库|正则|库恩|科学)范式/g,
  /(?:支架|充电|散热|机箱|物理|桌面|硬件)底座/g,
  /(?:化学|物理|固体|颗粒|溶液)沉淀/g,
  /(?:串口|蓝牙|BLE|UDP|TCP|协议|指令|帧|字节流|网络|硬件|代理|参数)透传|透传(?:模式|通道|协议|参数)/g,
  /(?:降级|超时|异常|错误|默认|fallback)兜底|兜底(?:策略|值|分支|逻辑|返回|配置)/gi,
  /极致(?:低延迟)?(?=.*(?:实测|基准|benchmark))/gi,
];

const ZH_AI_SLOP_LITERALS = [
  ['旨在', '直接写「用于」「负责」或具体行为'],
  ['赋能', '写清提供的具体功能或接口，删掉「赋能」'],
  ['闭环', '描述实际流程或反馈机制，不用管理黑话「闭环」'],
  ['抓手', '写出具体入口、工具或脚本'],
  ['底座', '写出具体基础模块或依赖库'],
  ['生态位', '删除抽象比喻，直说职责'],
  ['矩阵', '改为具体列表或组件集合（数学/工程矩阵已自动豁免）'],
  ['范式', '改为具体方法、协议或架构名（数据库/编程范式已自动豁免）'],
  ['底层逻辑', '直接写实现机制或核心规则'],
  ['新质', '删除宣传大词，直陈事实'],
  ['沉淀', '改为「保留」「归档」或「写入某文件」'],
  ['拉通', '改为「连通」或说明具体同步接口'],
  ['组合拳', '直接列出具体措施'],
  ['多措并举', '直接列出具体改动'],
  ['多维发力', '删除套话，写具体改动点'],
  ['降本增效', '给出具体耗时、体积或开销对比'],
  ['保驾护航', '写清具体校验、重试或异常捕获机制'],
  ['全方位', '列清实际覆盖的平台或范围'],
  ['全链路', '写清涉及的具体步骤或模块'],
  ['一站式', '列清脚本实际执行的步骤'],
  ['深度融合', '写清模块如何调用或共享数据'],
  ['系统性重塑', '写清重构模块及接口变更'],
  ['全面赋能', '删除黑话，写清具体能力'],
  ['颠覆性', '删除夸饰词，陈述具体差异'],
  ['划时代', '删除夸饰词'],
  ['史诗级', '删除夸饰词'],
  ['高光时刻', '删除抒情套话'],
  ['完美融合', '改为「结合」或写清集成方式'],
  ['前所未有', '删除夸张词'],
  ['至关重要', '删除空泛强调，写明具体约束或后果'],
  ['不可或缺', '写清依赖关系，不用形容词硬夸'],
  ['深远意义', '删掉拔高评价，陈述实际影响'],
  ['令人叹为观止', '删除宣传语'],
  ['凸显', '删掉拔高尾巴，直陈因果'],
  ['彰显', '删掉拔高尾巴，只留具体事实'],
  ['折射出', '删掉假深刻推论'],
  ['浓墨重彩', '删除比喻套话'],
  ['熠熠生辉', '删除比喻套话'],
  ['显著提升', '补上实测前后数值对比；无数据则只写具体改动'],
  ['显著降低', '补上实测前后数值对比；无数据则只写具体改动'],
  ['大幅提升', '补上实测前后数值对比；无数据则只写具体改动'],
  ['总而言之', '删掉套话总结，直接落结论'],
  ['综上所述', '删掉套话总结，直接陈述结论'],
  ['归根结底', '删掉升维外壳，直说原因'],
  ['毋庸置疑', '删掉断言标签'],
  ['不言而喻', '删掉断言标签'],
  ['众所周知', '删掉套话开头'],
  ['值得一提的是', '删掉过渡外壳，直接写事实'],
  ['值得注意的是', '删掉过渡外壳；风险提示请直接写「注意：」'],
  ['细思极恐', '删掉表演式洞察'],
  ['令人深思', '删除空洞情绪词'],
  ['发人深省', '删除空洞情绪词'],
  ['未来可期', '删除口号结尾，停在最后一条具体事实'],
  ['前景广阔', '删除口号结尾'],
  ['拭目以待', '删除口号结尾'],
  ['未来已来', '删除口号结尾'],
  ['携手共创', '删除口号结尾'],
  ['绝绝子', '删除平台套路词'],
];

const ZH_SLOP_HINTS = new Map(ZH_AI_SLOP_LITERALS);
const ZH_SLOP_FAST_RE = new RegExp(
  ZH_AI_SLOP_LITERALS.map(([w]) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')
);

const ZH_AI_SLOP_REGEXES = [
  [
    'zh-copula-role',
    /(?:扮演着?|发挥着?)[^。！？\r\n]{0,12}(?:角色|作用)/,
    '回避「是/负责」：直接写出模块具体职责',
  ],
  [
    'zh-copula-carrier',
    /作为[^。！？\r\n]{0,14}(?:重要|核心|关键)?(?:载体|基石|支柱|引擎)/,
    '回避「是」：直接说明它是什么',
  ],
  [
    'zh-foundation-cliche',
    /(?:奠定了|打下了)(?:坚实|良好|重要|稳固)?的?基础/,
    '删掉升华尾巴，停在具体事实上',
  ],
  [
    'zh-era-opener',
    /在当今[^，。！？\r\n]{0,14}(?:时代|背景|浪潮)/,
    '删掉宏大时代开场，直接进入正题',
  ],
];

const EN_AI_SLOP_WORDS = [
  'delve',
  'delves',
  'delving',
  'delved',
  'tapestry',
  'testament',
  'underscore',
  'underscores',
  'underscoring',
  'underscored',
  'leverage',
  'leverages',
  'leveraging',
  'leveraged',
  'utilize',
  'utilizes',
  'utilizing',
  'utilized',
  'multifaceted',
  'interplay',
  'seamless',
  'seamlessly',
  'streamline',
  'streamlines',
  'streamlined',
  'streamlining',
  'holistic',
  'holistically',
  'synergy',
  'synergies',
  'empower',
  'empowers',
  'empowering',
  'empowered',
  'harness',
  'harnesses',
  'harnessing',
  'pivotal',
  'paramount',
  'groundbreaking',
  'game-changer',
  'game-changing',
  'cutting-edge',
  'unprecedented',
  'transformative',
  'revolutionary',
  'vibrant',
  'breathtaking',
  'nestled',
  'foster',
  'fosters',
  'fostering',
  'showcase',
  'showcases',
  'showcasing',
  'realm',
  'realms',
  'bedrock',
  'meticulous',
  'meticulously',
  'elevate',
  'elevates',
  'elevating',
  'boasts',
];

const EN_AI_SLOP_WORD_RE = new RegExp(
  '(?<![A-Za-z0-9_/-])\\b(?:' +
    EN_AI_SLOP_WORDS.map((w) => w.replace(/-/g, '\\-')).join('|') +
    ')\\b(?![A-Za-z0-9_/-])',
  'i'
);

const EN_AI_SLOP_PHRASE_RE =
  /\b(?:in today'?s (?:fast-paced|ever-evolving|evolving|digital|landscape)|ever-evolving landscape|evolving landscape|digital landscape|serves as a|stands as a|it'?s worth noting|it is worth noting|it'?s important to note|needless to say|at the end of the day|let'?s dive in|i hope this helps)\b/i;

const NEGATION_PIVOT_PATTERNS = [
  [
    'zh-neg-bushi-ershi',
    /(?:绝|从来都|并|根本|压根)?不是[^。！？\r\n]{1,42}[，,；;]?\s*而是/,
    '禁用「不是…而是…」假对比：删掉否定半句，直接正面陈述它是什么',
  ],
  [
    'zh-neg-bingfei-ershi',
    /并非(?:只是?)?[^。！？\r\n]{1,42}[，,；;]?\s*(?:而是|更是)/,
    '禁用「并非…而是…」假对比：直接正面陈述事实',
  ],
  [
    'zh-neg-bujin-geng',
    /不仅(?:仅|只)?(?:是)?[^。！？\r\n]{1,42}[，,；;]?\s*(?:更|而且|还)/,
    '禁用「不仅…更/而且…」卖点递进：拆成平直陈述句',
  ],
  [
    'zh-neg-yuqishuo',
    /与其说[^。！？\r\n]{1,42}[，,；;]?\s*不如说/,
    '禁用「与其说…不如说…」：直接写后者',
  ],
  [
    'zh-neg-buzaiyu',
    /不在于[^。！？\r\n]{1,42}[，,；;]?\s*而在于/,
    '禁用「不在于…而在于…」：直接写关键机制',
  ],
  [
    'en-neg-not-only-but',
    /\bnot\s+(?:just|only|merely|simply)\b[^.!?\r\n]{1,65}\b(?:but(?:\s+also)?|it'?s|they'?re)\b/i,
    "Direct-statement rule: drop 'not just/only ... but ...' and state what it IS",
  ],
  [
    'en-neg-not-about',
    /\bnot\s+about\b[^.!?\r\n]{1,45}\b(?:it'?s|this\s+is)\s+about\b/i,
    "Direct-statement rule: replace 'not about X, it's about Y' with affirmative Y",
  ],
  [
    'en-neg-its-not-but',
    /\b(?:it'?s|this\s+is|that'?s)\s+not\s+(?:just\s+|about\s+)?[^.!?\r\n]{1,45}[,;—-]\s*(?:but|it'?s|rather)\b/i,
    "Direct-statement rule: replace 'it's not X, but Y' with affirmative Y",
  ],
];

// Ported verbatim from scan_deai.py DECORATIVE_EMOJI_RE (preserves →←↑↓, ±×÷≤≥≠°·•, box drawing)
const DECORATIVE_EMOJI_RE =
  /[\u{1F300}-\u{1F5FF}\u{1F600}-\u{1F64F}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FAFF}\u2600-\u26FF\u2700-\u27BF\u231A-\u231B\u23E9-\u23F3\u23F8-\u23FA\u25AA-\u25AB\u25FB-\u25FE\u2934-\u2935\u2B05-\u2B07\u2B1B-\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]\uFE0F?/u;

const FEISHU_CALLOUT_RE = /<callout(?:\s+[^>]*?\bemoji\s*=|\s*>)/i;

const PAPER_BOUNDARIES_PATTERNS = [
  [
    'paper-zh-regrettably',
    /遗憾的是/,
    '违反 paper-boundaries（发布会原则）：删除「遗憾的是」自我削弱表达，改为正面说明适用条件或权衡',
  ],
  [
    'paper-zh-undeniable-flaw',
    /不可否认[^。！？\r\n]{0,15}不足/,
    '违反 paper-boundaries：禁止用「不可否认…不足」替审稿人总结缺陷，聚焦已验证优势与精确边界',
  ],
  [
    'paper-zh-severe-flaw',
    /存在严重不足/,
    '违反 paper-boundaries：禁止使用「存在严重不足」自我否定本文方法',
  ],
  [
    'paper-zh-lag-behind',
    /仍明显落后(?:于)?/,
    '违反 paper-boundaries：禁止使用「仍明显落后」直接认输，改写比较口径或阐明目标权衡',
  ],
  [
    'paper-zh-limited-effect',
    /效果(?:十分|非常)?有限/,
    '违反 paper-boundaries：禁止将结果主动归纳为「效果十分有限」，直接陈述受支撑结论与条件',
  ],
  [
    'paper-en-unfortunately',
    /\bUnfortunately,\s+(?:our|the\s+proposed|we\b|this\s+(?:method|approach|model|framework))/i,
    "Violates paper-boundaries (Press-Conference Principle): remove 'Unfortunately, our...' self-undermining concession and state operating trade-offs affirmatively",
  ],
  [
    'paper-en-severe-limitations',
    /\bsuffers\s+from\s+(?:severe|major|significant|critical|serious)\s+(?:limitations|drawbacks|shortcomings|weaknesses)\b/i,
    "Violates paper-boundaries: remove 'suffers from severe/major limitations'; bound claims precisely without attacking your own method",
  ],
  [
    'paper-en-fails-to-outperform',
    /\bfails\s+to\s+outperform\b/i,
    "Violates paper-boundaries: replace 'fails to outperform' defeat framing with target-regime or trade-off analysis",
  ],
];

// ---------------------------------------------------------------------------
// 3. Line-Preserving Markdown & LaTeX Masking (`maskProse`)
// ---------------------------------------------------------------------------

const FENCE_OPEN_RE = /^[ \t]*(`{3,}|~{3,})/;
const TABLE_SEP_RE = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)+\|?\s*$/;
const HR_RE = /^\s*(?:[-*_]\s*){3,}$/;

function blankKeepNewlines(str) {
  return str.replace(/[^\r\n]/g, ' ');
}

function maskInlineBackticks(line) {
  if (!line.includes('`')) return line;
  const chars = Array.from(line);
  const n = chars.length;
  let i = 0;
  while (i < n) {
    if (chars[i] === '`') {
      let j = i;
      while (j < n && chars[j] === '`') j++;
      const ticks = j - i;
      let k = j;
      let closed = -1;
      while (k < n) {
        if (chars[k] === '`') {
          let m = k;
          while (m < n && chars[m] === '`') m++;
          if (m - k === ticks) {
            closed = m;
            break;
          }
          k = m;
        } else {
          k++;
        }
      }
      if (closed !== -1) {
        for (let p = i; p < closed; p++) chars[p] = ' ';
        i = closed;
        continue;
      }
    }
    i++;
  }
  return chars.join('');
}

/**
 * Masks code blocks, YAML frontmatter, comments, inline code, LaTeX math,
 * URLs, file paths, HTML tags, and engineering domain whitelists while
 * preserving exact 1-based line numbers.
 */
function maskProse(text, options = {}) {
  const { isTex = false, oldText = null } = options;
  const rawLines = String(text || '').split(/\r?\n/);

  const oldTrimmedSet =
    typeof oldText === 'string' && oldText.length > 0
      ? new Set(
          oldText
            .split(/\r?\n/)
            .map((l) => l.trim())
            .filter(Boolean)
        )
      : null;

  // Step 1: Blank YAML frontmatter (at line 1) and fenced code blocks line-by-line
  const stageLines = rawLines.slice();
  let inFrontmatter = false;
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;

  for (let idx = 0; idx < stageLines.length; idx++) {
    const line = stageLines[idx];
    const trimmed = line.trim();

    if (!isTex && idx === 0 && trimmed === '---') {
      inFrontmatter = true;
      stageLines[idx] = '';
      continue;
    }
    if (inFrontmatter) {
      stageLines[idx] = '';
      if (trimmed === '---' || trimmed === '...') {
        inFrontmatter = false;
      }
      continue;
    }

    if (!inFence) {
      const fm = FENCE_OPEN_RE.exec(line);
      if (fm) {
        inFence = true;
        fenceChar = fm[1][0];
        fenceLen = fm[1].length;
        stageLines[idx] = '';
        continue;
      }
    } else {
      stageLines[idx] = '';
      if (
        trimmed.length >= fenceLen &&
        trimmed.split('').every((ch) => ch === fenceChar)
      ) {
        inFence = false;
        fenceChar = '';
        fenceLen = 0;
      }
      continue;
    }

    if (!isTex && (TABLE_SEP_RE.test(line) || HR_RE.test(line))) {
      stageLines[idx] = '';
    }
  }

  let joined = stageLines.join('\n');

  // Step 2: Blank multi-line HTML comments & LaTeX comments
  joined = joined.replace(/<!--[\s\S]*?-->/g, blankKeepNewlines);
  if (isTex) {
    joined = joined.replace(/(?<!\\)%[^\r\n]*/g, blankKeepNewlines);
  }

  // Step 3: Blank multi-line LaTeX display math & code/diagram environments
  joined = joined.replace(/\$\$[\s\S]*?\$\$/g, blankKeepNewlines);
  joined = joined.replace(/\\\[[\s\S]*?\\\]/g, blankKeepNewlines);
  joined = joined.replace(/\\\([\s\S]*?\\\)/g, blankKeepNewlines);
  joined = joined.replace(
    /\\begin\{(equation|align|alignat|gather|multline|flalign|eqnarray|math|displaymath|tikzpicture|pgfpicture|lstlisting|verbatim|minted|algorithmic)(\*?)\}[\s\S]*?\\end\{\1\2\}/g,
    blankKeepNewlines
  );

  const afterBlocks = joined.split('\n');
  const preHtmlTagLines = new Array(afterBlocks.length);
  const maskedLines = new Array(afterBlocks.length);

  for (let idx = 0; idx < afterBlocks.length; idx++) {
    // Delta exemption for edit_file / Edit: skip lines identically present in Target
    if (oldTrimmedSet && oldTrimmedSet.has(rawLines[idx].trim())) {
      preHtmlTagLines[idx] = '';
      maskedLines[idx] = '';
      continue;
    }

    let line = maskInlineBackticks(afterBlocks[idx]);
    // Save snapshot prior to generic HTML-tag stripping so `<callout emoji=...>` is visible
    preHtmlTagLines[idx] = line;

    // Inline LaTeX math `$...$`
    line = line.replace(/(?<!\\)\$[^$\r\n]+\$/g, blankKeepNewlines);

    // Non-prose LaTeX commands (\cite, \ref, \label, \usepackage, \url, \texttt, etc.)
    line = line.replace(
      /\\(?:cite[a-zA-Z*]*|ref|eqref|autoref|cref|Cref|pageref|label|usepackage|documentclass|bibliographystyle|bibliography|input|include|includegraphics|url|texttt|verb)(?:\[[^\]]*\])*\{[^}\r\n]*\}/g,
      blankKeepNewlines
    );
    line = line.replace(/\\href\{[^}\r\n]*\}/g, blankKeepNewlines);

    // HTML tags
    line = line.replace(/<\/?[A-Za-z][^>\r\n]*>/g, blankKeepNewlines);

    // Markdown images & link target URLs (keep visible `[link text]`)
    line = line.replace(/!\[[^\]]*\]\([^)\r\n]*\)/g, blankKeepNewlines);
    line = line.replace(
      /(\[[^\]]*\])(\([^)\r\n]+\))/g,
      (_, textPart, urlPart) => textPart + blankKeepNewlines(urlPart)
    );

    // Bare URLs & Windows/Unix file paths
    line = line.replace(/https?:\/\/[^\s)>\]"']+/g, blankKeepNewlines);
    line = line.replace(
      /(?<![\u4e00-\u9fffA-Za-z0-9])(?:[A-Za-z]:\\[^\s,，。；;)]+|\/(?:[A-Za-z0-9._-]+\/)+[A-Za-z0-9._-]*)/g,
      blankKeepNewlines
    );

    // Chinese & bilingual engineering whitelists
    for (const wlRe of ENGINEERING_WHITELIST_RES) {
      wlRe.lastIndex = 0;
      line = line.replace(wlRe, blankKeepNewlines);
    }

    maskedLines[idx] = line;
  }

  return { rawLines, preHtmlTagLines, maskedLines };
}

// ---------------------------------------------------------------------------
// 4. Hard-Deny Prose Scanner (`scanProse`)
// ---------------------------------------------------------------------------

function excerpt(rawLine, index, matchLen) {
  const s = String(rawLine || '');
  const start = Math.max(0, index - 18);
  const end = Math.min(s.length, index + matchLen + 18);
  let out = s.slice(start, end).trim();
  if (start > 0) out = '...' + out;
  if (end < s.length) out = out + '...';
  return out;
}

function scanProse(text, options = {}) {
  const {
    sourceLabel = 'document',
    isTex = false,
    checkPaperBoundaries = false,
    oldText = null,
    allowEmoji = false,
    allowLimitations = false,
  } = options;

  if (!text || !text.trim()) return [];

  const { rawLines, preHtmlTagLines, maskedLines } = maskProse(text, {
    isTex,
    oldText,
  });

  const violations = [];
  const englishEmDashes = [];

  for (let i = 0; i < maskedLines.length; i++) {
    const lineNo = i + 1;
    const raw = rawLines[i];
    const preTag = preHtmlTagLines[i];
    const masked = maskedLines[i];

    // 3d. Feishu `<callout emoji=...>` wrapper (checked before HTML tag stripping)
    if (!allowEmoji && preTag && FEISHU_CALLOUT_RE.test(preTag)) {
      const m = FEISHU_CALLOUT_RE.exec(preTag);
      violations.push({
        line: lineNo,
        rule: 'feishu-callout',
        match: m[0],
        snippet: excerpt(raw, m.index, m[0].length),
        hint: '禁止在飞书文档中使用 `<callout emoji=...>` 顶部摘要/元数据卡片，请直接写正文段落或普通表格',
      });
    }

    if (!masked || !masked.trim()) continue;

    // 1a. Tier-1 Chinese AI buzzwords
    if (ZH_SLOP_FAST_RE.test(masked)) {
      for (const [term, hint] of ZH_AI_SLOP_LITERALS) {
        const idx = masked.indexOf(term);
        if (idx !== -1) {
          violations.push({
            line: lineNo,
            rule: `zh-slop:${term}`,
            match: term,
            snippet: excerpt(raw, idx, term.length),
            hint: ZH_SLOP_HINTS.get(term) || hint,
          });
          break;
        }
      }
    }

    for (const [ruleName, pat, hint] of ZH_AI_SLOP_REGEXES) {
      const m = pat.exec(masked);
      if (m) {
        violations.push({
          line: lineNo,
          rule: ruleName,
          match: m[0],
          snippet: excerpt(raw, m.index, m[0].length),
          hint,
        });
      }
    }

    // 1b. Tier-1 English AI buzzwords & boilerplate phrases
    const enWordMatch = EN_AI_SLOP_WORD_RE.exec(masked);
    if (enWordMatch) {
      violations.push({
        line: lineNo,
        rule: `en-slop:${enWordMatch[0].toLowerCase()}`,
        match: enWordMatch[0],
        snippet: excerpt(raw, enWordMatch.index, enWordMatch[0].length),
        hint: `Replace AI buzzword '${enWordMatch[0]}' with a concrete verb or verifiable fact`,
      });
    } else {
      const enPhraseMatch = EN_AI_SLOP_PHRASE_RE.exec(masked);
      if (enPhraseMatch) {
        violations.push({
          line: lineNo,
          rule: 'en-slop-phrase',
          match: enPhraseMatch[0],
          snippet: excerpt(raw, enPhraseMatch.index, enPhraseMatch[0].length),
          hint: `Remove AI filler phrase '${enPhraseMatch[0]}' and state the point directly`,
        });
      }
    }

    // 2. Negation-pivot false contrasts (ZH & EN)
    for (const [ruleName, pat, hint] of NEGATION_PIVOT_PATTERNS) {
      const m = pat.exec(masked);
      if (m) {
        violations.push({
          line: lineNo,
          rule: ruleName,
          match: m[0],
          snippet: excerpt(raw, m.index, m[0].length),
          hint,
        });
        break;
      }
    }

    // 3a. Double Chinese em-dash `——`
    const zhDashIdx = masked.indexOf('——');
    if (zhDashIdx !== -1) {
      violations.push({
        line: lineNo,
        rule: 'em-dash-zh',
        match: '——',
        snippet: excerpt(raw, zhDashIdx, 2),
        hint: '正文禁止使用破折号「——」，请改用逗号、句号、冒号或全角括号',
      });
    } else {
      // 3b. Collect single English em-dashes `—` (deny when >= 2 across prose)
      let searchPos = 0;
      while (true) {
        const pos = masked.indexOf('—', searchPos);
        if (pos === -1) break;
        englishEmDashes.push({ line: lineNo, col: pos, raw });
        searchPos = pos + 1;
      }
    }

    // 3c. Decorative emojis
    if (!allowEmoji) {
      const em = DECORATIVE_EMOJI_RE.exec(masked);
      if (em) {
        violations.push({
          line: lineNo,
          rule: 'decorative-emoji',
          match: em[0],
          snippet: excerpt(raw, em.index, em[0].length),
          hint: '禁止在标题、列表、正文或提交说明中添加装饰性 Emoji，请改用纯文本标签',
        });
      }
    }

    // 4. `paper-boundaries` self-undermining concessions (.tex and paper-draft .md)
    if (checkPaperBoundaries && !allowLimitations) {
      for (const [ruleName, pat, hint] of PAPER_BOUNDARIES_PATTERNS) {
        const m = pat.exec(masked);
        if (m) {
          violations.push({
            line: lineNo,
            rule: ruleName,
            match: m[0],
            snippet: excerpt(raw, m.index, m[0].length),
            hint,
          });
          break;
        }
      }
    }
  }

  if (englishEmDashes.length >= 2) {
    const first = englishEmDashes[0];
    violations.push({
      line: first.line,
      rule: 'em-dash-cluster',
      match: `— (${englishEmDashes.length}x)`,
      snippet: excerpt(first.raw, first.col, 1),
      hint: `Detected ${englishEmDashes.length} prose em-dashes ('—'); replace em-dashes with periods, commas, colons, or parentheses`,
    });
  }

  violations.sort((a, b) => a.line - b.line);
  return violations.map((v) => ({ ...v, sourceLabel }));
}

// ---------------------------------------------------------------------------
// 5. Extractors for Feishu Python Scripts, Shell Commands & MCP Calls
// ---------------------------------------------------------------------------

const PY_STRING_LITERAL_RE =
  /(?:[rRuUbBfF]{0,2})(?:"""([\s\S]*?)"""|'''([\s\S]*?)'''|"((?:\\.|[^"\\\r\n])*)"|'((?:\\.|[^'\\\r\n])*)')/g;

function extractPythonStringLiterals(pyCode) {
  const results = [];
  if (!pyCode) return results;
  PY_STRING_LITERAL_RE.lastIndex = 0;
  let m;
  while ((m = PY_STRING_LITERAL_RE.exec(pyCode)) !== null) {
    const body = m[1] ?? m[2] ?? m[3] ?? m[4] ?? '';
    if (!body || body.length < 2) continue;
    const prefixLines = pyCode.slice(0, m.index).split(/\r?\n/).length;
    results.push({ value: body, startLine: prefixLines });
  }
  return results;
}

function scanFeishuPython(newCode, oldCode, filePath, overrides) {
  const oldSet = oldCode
    ? new Set(extractPythonStringLiterals(oldCode).map((x) => x.value))
    : null;
  const literals = extractPythonStringLiterals(newCode);
  const allViolations = [];
  const label = path.basename(filePath);

  for (const lit of literals) {
    if (oldSet && oldSet.has(lit.value)) continue;
    // Skip short ASCII identifiers, dict keys, MIME types, or API routes
    if (
      lit.value.length < 32 &&
      /^[\x20-\x7E]+$/.test(lit.value) &&
      !/<callout/i.test(lit.value) &&
      !/\s/.test(lit.value.trim())
    ) {
      continue;
    }
    const hits = scanProse(lit.value, {
      sourceLabel: label,
      isTex: false,
      checkPaperBoundaries: false,
      oldText: oldCode,
      allowEmoji: overrides.allowEmoji,
      allowLimitations: overrides.allowLimitations,
    });
    for (const h of hits) {
      allViolations.push({
        ...h,
        line: lit.startLine + h.line - 1,
      });
    }
  }
  return allViolations;
}

function extractLarkCliTexts(cmd) {
  const snippets = [];
  // Match --title / --markdown / --content / --body (excluding --markdown-file / --content-file)
  const flagRe =
    /--(?:title|markdown|content|body)(?!-file)\b(?:\s+|=)(?:@'([\s\S]*?)'@|@"([\s\S]*?)"@|"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|([^\s"';|&]+))/gi;
  let m;
  while ((m = flagRe.exec(cmd)) !== null) {
    const val = (m[1] ?? m[2] ?? m[3] ?? m[4] ?? m[5] ?? '').replace(
      /\\(["'nrt])/g,
      (_, c) => (c === 'n' ? '\n' : c === 'r' ? '\r' : c === 't' ? '\t' : c)
    );
    if (val.trim()) snippets.push(val);
  }
  // Also catch bash heredocs passed to lark-cli
  const heredocRe = /<<-?\s*['"]?([A-Za-z0-9_]+)['"]?\r?\n([\s\S]*?)\r?\n\s*\1\b/g;
  while ((m = heredocRe.exec(cmd)) !== null) {
    if (m[2] && m[2].trim()) snippets.push(m[2]);
  }
  return snippets;
}

function extractGitCommitMessages(cmd) {
  const msgs = [];
  // Heredoc commit messages: git commit -m "$(cat <<'EOF' ... EOF)"
  const heredocRe = /<<-?\s*['"]?([A-Za-z0-9_]+)['"]?\r?\n([\s\S]*?)\r?\n\s*\1\b/g;
  let m;
  let matchedHeredoc = false;
  while ((m = heredocRe.exec(cmd)) !== null) {
    if (m[2] && m[2].trim()) {
      msgs.push(m[2]);
      matchedHeredoc = true;
    }
  }
  if (matchedHeredoc) return msgs;

  const optRe =
    /(?:^|\s)(?:-[a-zA-Z]*m|--message)(?:\s+|=)(?:"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)')/g;
  while ((m = optRe.exec(cmd)) !== null) {
    const rawMsg = m[1] ?? m[2] ?? '';
    if (rawMsg.includes('$(cat')) continue;
    const unescaped = rawMsg.replace(/\\(["'\\])/g, '$1');
    if (unescaped.trim()) msgs.push(unescaped);
  }
  return msgs;
}

const MCP_DOC_WRITE_RE =
  /(?:(?:create|update|write|append|edit|overwrite).*(?:doc|docx|page|note|wiki)|(?:doc|docx|page|note|wiki).*(?:create|update|write|append|edit|overwrite))/i;

const MCP_SKIP_KEY_RE =
  /^(?:id|.*_id|token|.*_token|url|.*_url|path|file_path|folder|space|parent|type|mime|format|lang|mode|perm|revision|version)$/i;

function collectMcpStrings(obj, out = [], depth = 0) {
  if (depth > 6 || obj == null) return out;
  if (typeof obj === 'string') {
    if (obj.trim()) out.push(obj);
    return out;
  }
  if (Array.isArray(obj)) {
    for (const item of obj) collectMcpStrings(item, out, depth + 1);
    return out;
  }
  if (typeof obj === 'object') {
    for (const [k, v] of Object.entries(obj)) {
      if (MCP_SKIP_KEY_RE.test(k)) continue;
      collectMcpStrings(v, out, depth + 1);
    }
  }
  return out;
}

// ---------------------------------------------------------------------------
// 6. Top-Level Payload Evaluator
// ---------------------------------------------------------------------------

function formatDenyReason(violations) {
  const top = violations.slice(0, 3);
  const details = top
    .map(
      (v) =>
        `L${v.line} [${v.rule}] "${v.match}" (${v.snippet}) -> ${v.hint}`
    )
    .join(' | ');
  const more =
    violations.length > 3 ? ` (+${violations.length - 3} more)` : '';
  return `[cs-writing] Blocked prose De-AI / paper-boundaries violation in ${top[0].sourceLabel}: ${details}${more}`;
}

function evaluateFilePairs(filePath, pairs, isEdit, overrides) {
  if (!filePath || isExemptPath(filePath)) return null;
  const ext = path.extname(filePath).toLowerCase();
  const label = path.basename(filePath);

  if (PROSE_EXTS.has(ext)) {
    const isTex = ext === '.tex';
    const checkPaperBoundaries = isTex || PAPER_DRAFT_PATH_RE.test(filePath);
    const hits = [];
    for (const { oldText, newText } of pairs) {
      hits.push(
        ...scanProse(newText, {
          sourceLabel: label,
          isTex,
          checkPaperBoundaries,
          oldText: isEdit ? oldText : null,
          allowEmoji: overrides.allowEmoji,
          allowLimitations: overrides.allowLimitations,
        })
      );
    }
    return hits.length > 0 ? formatDenyReason(hits) : null;
  }

  if (ext === '.py' && FEISHU_PY_RE.test(filePath)) {
    const hits = [];
    for (const { oldText, newText } of pairs) {
      hits.push(
        ...scanFeishuPython(
          newText,
          isEdit ? oldText : null,
          filePath,
          overrides
        )
      );
    }
    return hits.length > 0 ? formatDenyReason(hits) : null;
  }

  return null;
}

function evaluateCommand(cmd, overrides) {
  if (!cmd || !cmd.trim()) return null;

  // 1. lark-cli docs / wiki writes
  if (
    /\blark-cli(?:\.exe)?\b[\s\S]*?\b(?:docs|wiki)\s+\+(?:create|overwrite|update|append|insert)\b/i.test(
      cmd
    )
  ) {
    const snippets = extractLarkCliTexts(cmd);
    const hits = [];
    for (const s of snippets) {
      hits.push(
        ...scanProse(s, {
          sourceLabel: 'lark-cli docs/wiki',
          isTex: false,
          checkPaperBoundaries: false,
          allowEmoji: overrides.allowEmoji,
          allowLimitations: overrides.allowLimitations,
        })
      );
    }
    if (hits.length > 0) return formatDenyReason(hits);
  }

  // 2. git commit -m
  if (
    /\bgit\s+(?:-[^\s]+\s+(?:[^\s-][^\s]*\s+)?)*commit\b/.test(cmd) &&
    /(?:^|\s)(?:-[a-zA-Z]*m|--message)\b/.test(cmd)
  ) {
    const msgs = extractGitCommitMessages(cmd);
    const hits = [];
    for (const msg of msgs) {
      hits.push(
        ...scanProse(msg, {
          sourceLabel: 'git commit -m',
          isTex: false,
          checkPaperBoundaries: false,
          allowEmoji: overrides.allowEmoji,
          allowLimitations: overrides.allowLimitations,
        })
      );
    }
    if (hits.length > 0) return formatDenyReason(hits);
  }

  return null;
}

function evaluateMcpCall(mcpToolName, mcpArgs, overrides) {
  if (!mcpToolName || !MCP_DOC_WRITE_RE.test(mcpToolName)) return null;
  let parsed = mcpArgs;
  if (typeof parsed === 'string') {
    try {
      parsed = JSON.parse(parsed);
    } catch {
      parsed = { content: parsed };
    }
  }
  const strings = collectMcpStrings(parsed);
  const hits = [];
  for (const s of strings) {
    hits.push(
      ...scanProse(s, {
        sourceLabel: `mcp:${mcpToolName}`,
        isTex: false,
        checkPaperBoundaries: false,
        allowEmoji: overrides.allowEmoji,
        allowLimitations: overrides.allowLimitations,
      })
    );
  }
  return hits.length > 0 ? formatDenyReason(hits) : null;
}

function evaluatePayload(payload) {
  const isClaude = Boolean(
    payload && typeof payload.tool_name === 'string' && !payload.toolCall
  );
  const harness = isClaude ? 'claude' : 'antigravity';

  if (!payload || typeof payload !== 'object') {
    return { harness, decision: 'allow', reason: null };
  }

  const overrides = parseUserOverrides(payload);
  if (overrides.allowAll) {
    return { harness, decision: 'allow', reason: null };
  }

  const toolName = isClaude
    ? String(payload.tool_name || '')
    : String(payload.toolCall?.name || '');
  const args = isClaude
    ? payload.tool_input || {}
    : payload.toolCall?.args || {};

  let denyReason = null;

  if (toolName === 'write_file' || toolName === 'Write') {
    const filePath =
      args.Path || args.file_path || args.path || args.TargetFile || '';
    const content =
      typeof args.Content === 'string'
        ? args.Content
        : typeof args.content === 'string'
          ? args.content
          : '';
    denyReason = evaluateFilePairs(
      filePath,
      [{ oldText: '', newText: content }],
      false,
      overrides
    );
  } else if (
    toolName === 'edit_file' ||
    toolName === 'Edit' ||
    toolName === 'MultiEdit'
  ) {
    const filePath =
      args.Path || args.file_path || args.path || args.TargetFile || '';
    let pairs = [];
    if (toolName === 'MultiEdit' && Array.isArray(args.edits)) {
      pairs = args.edits.map((e) => ({
        oldText: String(e?.old_string ?? ''),
        newText: String(e?.new_string ?? ''),
      }));
    } else if (Array.isArray(args.ReplacementChunks)) {
      pairs = args.ReplacementChunks.map((c) => ({
        oldText: String(c?.TargetContent ?? ''),
        newText: String(c?.ReplacementContent ?? ''),
      }));
    } else {
      pairs = [
        {
          oldText: String(args.Target ?? args.old_string ?? ''),
          newText: String(args.Replacement ?? args.new_string ?? ''),
        },
      ];
    }
    denyReason = evaluateFilePairs(filePath, pairs, true, overrides);
  } else if (toolName === 'run_command' || toolName === 'Bash') {
    const cmd = String(args.CommandLine || args.command || '');
    denyReason = evaluateCommand(cmd, overrides);
  } else if (toolName === 'call_mcp_tool' || /^mcp__/i.test(toolName)) {
    const mcpName =
      toolName === 'call_mcp_tool'
        ? String(args.ToolName || args.toolName || args.name || '')
        : toolName;
    const mcpArgs =
      toolName === 'call_mcp_tool'
        ? args.Arguments ?? args.arguments ?? {}
        : args;
    denyReason = evaluateMcpCall(mcpName, mcpArgs, overrides);
  }

  return {
    harness,
    decision: denyReason ? 'deny' : 'allow',
    reason: denyReason,
  };
}

// ---------------------------------------------------------------------------
// 7. CLI Entrypoint
// ---------------------------------------------------------------------------

function emitResult(result) {
  if (result.harness === 'claude') {
    if (result.decision === 'deny') {
      process.stderr.write(`${result.reason}\n`);
      process.exit(2);
    }
    process.stdout.write('{}\n');
    process.exit(0);
  }

  if (result.decision === 'deny') {
    process.stdout.write(
      JSON.stringify({ decision: 'deny', reason: result.reason })
    );
    process.exit(0);
  }
  process.stdout.write(JSON.stringify({ decision: 'ask' }));
  process.exit(0);
}

if (require.main === module) {
  const runRaw = (rawText) => {
    try {
      const trimmed = String(rawText || '').trim();
      if (!trimmed) {
        return emitResult({
          harness: 'antigravity',
          decision: 'allow',
          reason: null,
        });
      }
      const payload = JSON.parse(trimmed);
      return emitResult(evaluatePayload(payload));
    } catch {
      return emitResult({
        harness: 'antigravity',
        decision: 'allow',
        reason: null,
      });
    }
  };

  try {
    // Fast synchronous fd 0 read (< 10 ms total CLI startup + execution on pipes)
    const syncBuf = fs.readFileSync(0, 'utf8');
    runRaw(syncBuf);
  } catch (err) {
    if (err && (err.code === 'EAGAIN' || err.code === 'EWOULDBLOCK')) {
      let raw = '';
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        clearTimeout(safetyTimer);
        runRaw(raw);
      };
      const safetyTimer = setTimeout(finish, 1500);
      if (typeof safetyTimer.unref === 'function') safetyTimer.unref();
      process.stdin.setEncoding('utf8');
      process.stdin.on('data', (chunk) => {
        raw += chunk;
      });
      process.stdin.on('end', finish);
      process.stdin.on('error', finish);
    } else {
      runRaw('');
    }
  }
} else {
  module.exports = {
    evaluatePayload,
    scanProse,
    maskProse,
    isExemptPath,
  };
}
