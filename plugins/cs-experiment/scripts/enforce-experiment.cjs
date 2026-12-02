#!/usr/bin/env node
'use strict';

// Fast (<1ms JS runtime, zero top-level require) PreToolUse gate for CS/ML experimentation.
// Dual-harness compatible:
//   - Antigravity (`payload.toolCall`): stdout `{"decision":"ask"}` or `{"decision":"deny","reason":"..."}`, exit 0
//   - Claude Code (`payload.tool_name`): stdout `{}`, exit 0 (allow) or stderr reason + exit 2 (deny)

function evaluatePayload(payload) {
  if (!payload || typeof payload !== 'object') {
    return { isClaude: false, allowed: true, reason: null };
  }

  const isClaude = Boolean(!payload.toolCall && typeof payload.tool_name === 'string');
  const toolName = isClaude
    ? String(payload.tool_name || '')
    : String(payload.toolCall?.name || '');
  const args = isClaude
    ? (payload.tool_input || {})
    : (payload.toolCall?.args || {});

  if (!toolName || typeof args !== 'object' || args === null) {
    return { isClaude, allowed: true, reason: null };
  }

  let cachedOverrides = null;
  const getOverrides = () => {
    if (!cachedOverrides) {
      cachedOverrides = computeUserOverrides(payload);
    }
    return cachedOverrides;
  };

  if (toolName === 'run_command' || toolName === 'Bash') {
    const cmd = String(args.CommandLine ?? args.command ?? '').trim();
    if (!cmd) {
      return { isClaude, allowed: true, reason: null };
    }
    const reason = checkCommand(cmd, getOverrides);
    return { isClaude, allowed: !reason, reason };
  }

  if (toolName === 'write_file' || toolName === 'Write') {
    const filePath = String(args.Path ?? args.TargetFile ?? args.file_path ?? args.path ?? '');
    const content = String(args.Content ?? args.CodeContent ?? args.content ?? '');
    const reason = checkFileChange(filePath, '', content, false, getOverrides);
    return { isClaude, allowed: !reason, reason };
  }

  if (toolName === 'edit_file' || toolName === 'Edit' || toolName === 'MultiEdit') {
    const filePath = String(args.Path ?? args.TargetFile ?? args.file_path ?? args.path ?? '');
    const pairs = extractEditPairs(args);
    for (const [oldText, newText] of pairs) {
      const reason = checkFileChange(filePath, oldText, newText, true, getOverrides);
      if (reason) {
        return { isClaude, allowed: false, reason };
      }
    }
    return { isClaude, allowed: true, reason: null };
  }

  return { isClaude, allowed: true, reason: null };
}

function emitDecision({ isClaude, allowed, reason }) {
  if (allowed) {
    if (isClaude) {
      process.stdout.write('{}\n');
    } else {
      process.stdout.write('{"decision":"ask"}');
    }
    process.exit(0);
  }
  if (isClaude) {
    process.stderr.write(reason + '\n');
    process.exit(2);
  } else {
    process.stdout.write(JSON.stringify({ decision: 'deny', reason }));
    process.exit(0);
  }
}

function extractEditPairs(args) {
  if (Array.isArray(args.edits)) {
    return args.edits.map((e) => [
      String(e?.old_string ?? ''),
      String(e?.new_string ?? ''),
    ]);
  }
  if (Array.isArray(args.ReplacementChunks)) {
    return args.ReplacementChunks.map((c) => [
      String(c?.TargetContent ?? ''),
      String(c?.ReplacementContent ?? ''),
    ]);
  }
  return [[
    String(args.Target ?? args.old_string ?? ''),
    String(args.Replacement ?? args.new_string ?? ''),
  ]];
}

// ---------------------------------------------------------------------------
// User-Intent Override Detection (negation-aware)
// ---------------------------------------------------------------------------

const EN_NEGATED_OVERRIDE_RE =
  /\b(?:no|not|never|without|avoid|ban|block|stop|prevent|forbid|skip|don'?t|do\s+not)\b[^.!?\n,;，；。！？]{0,48}?\b(?:k[-_]?folds?|\d+\s*[-_]?folds?|cross[-_\s]?val\w*|groupkfold|stratifiedkfold|repeated(?:stratified)?kfold|loocv|leave[-_\s]?one[-_\s]?out|multi[-_\s]?seeds?|seeds?\s*=\s*\d+|[2-9]\s+seeds?|mean\s*(?:\+-|±|\+\/-)\s*std|error\s*bars?|p[-_\s]?values?|confidence\s+intervals?|statistical\s+significance)\b/gi;

const ZH_NEGATED_OVERRIDE_RE =
  /(?:不要|不用|不跑|不做|不加|禁止|严禁|禁跑|禁做|无需|无须|别跑|别用|别做|拒绝|防止)[^。！？\n，,；;]{0,28}?(?:[kK\d二三四五六七八九十多]\s*折|交叉验证|留一法|多种子|多\s*seeds?|多个\s*seeds?|[2-9三四五六七八九十]\s*个?\s*(?:随机)?(?:种子|seeds?)|均值(?:标准差|方差)|标准差|误差棒|置信区间|显著性(?:检验)?)/gi;

const KFOLD_OVERRIDE_RE =
  /(?:\b(?:k[-_]?folds?|\d+\s*[-_]?folds?|cross[-_\s]?val(?:idation|idate)?|groupkfold|stratifiedkfold|repeated(?:stratified)?kfold|loocv|leave[-_\s]?one[-_\s]?out)\b|(?:[kK\d二三四五六七八九十多]\s*折|交叉验证|留一法))/i;

const MULTISEED_OVERRIDE_RE =
  /(?:\b(?:multi[-_\s]?seeds?|seeds?\s*=\s*(?:[2-9]|\d{2,})|[2-9]\s+seeds?|mean\s*(?:\+-|±|\+\/-)\s*std|error\s*bars?|p[-_\s]?values?|confidence\s+intervals?|statistical\s+significance)\b|(?:多种子|多\s*seeds?|多个\s*seeds?|[2-9三四五六七八九十]\s*个?\s*(?:随机)?(?:种子|seeds?)|均值(?:标准差|方差)|标准差|误差棒|置信区间|显著性(?:检验)?))/i;

function resolveUserPromptText(payload) {
  const direct = String(
    payload?.lastUserInput ??
      payload?.user_prompt ??
      payload?.userPrompt ??
      payload?.prompt ??
      ''
  ).trim();
  if (direct) {
    return direct;
  }
  const transcriptPath = String(payload?.transcript_path ?? '').trim();
  if (!transcriptPath) {
    return '';
  }
  try {
    const fs = require('fs');
    const stat = fs.statSync(transcriptPath);
    if (!stat.isFile() || stat.size === 0) {
      return '';
    }
    const readSize = Math.min(stat.size, 16384);
    const buf = Buffer.alloc(readSize);
    const fd = fs.openSync(transcriptPath, 'r');
    try {
      fs.readSync(fd, buf, 0, readSize, stat.size - readSize);
    } finally {
      fs.closeSync(fd);
    }
    const lines = buf.toString('utf8').split(/\r?\n/).reverse();
    for (const line of lines) {
      if (!line.trim()) continue;
      try {
        const entry = JSON.parse(line);
        const role = entry?.role ?? entry?.message?.role ?? entry?.type;
        if (role === 'user' || role === 'human') {
          const content = entry?.message?.content ?? entry?.content ?? entry?.text ?? '';
          if (typeof content === 'string' && content.trim()) {
            return content.trim();
          }
          if (Array.isArray(content)) {
            const joined = content
              .map((c) => (typeof c === 'string' ? c : c?.text || ''))
              .join(' ')
              .trim();
            if (joined) return joined;
          }
        }
      } catch {
        // Ignore truncated leading JSONL line
      }
    }
  } catch {
    // Ignore unreadable transcript
  }
  return '';
}

function computeUserOverrides(payload) {
  const rawPrompt = resolveUserPromptText(payload);
  if (!rawPrompt) {
    return { allowKFold: false, allowMultiSeed: false };
  }
  const scrubbed = rawPrompt
    .replace(EN_NEGATED_OVERRIDE_RE, ' ')
    .replace(ZH_NEGATED_OVERRIDE_RE, ' ');
  return {
    allowKFold: KFOLD_OVERRIDE_RE.test(scrubbed),
    allowMultiSeed: MULTISEED_OVERRIDE_RE.test(scrubbed),
  };
}

// ---------------------------------------------------------------------------
// Detectors & Code Sanitizers
// ---------------------------------------------------------------------------

const INSPECTED_EXT_RE = /\.(py|sh|bash|ps1)$/i;
const EXEMPT_PATH_RE =
  /(?:^|[/\\])(?:upstream-skills|curated-guides|tests?|__tests__|testing)[/\\]|(?:^|[/\\])(?:test_[^/\\]+|[^/\\]+_test|conftest)\.(?:py|sh|bash|ps1)$|(?:^|[/\\])enforce-[^/\\]+$/i;

const KFOLD_CALL_RE =
  /\b(?:KFold|StratifiedKFold|GroupKFold|StratifiedGroupKFold|RepeatedKFold|RepeatedStratifiedKFold|LeaveOneOut|cross_val_score|cross_validate|cross_val_predict)\s*\(/g;

const KFOLD_FLAG_RE =
  /--(?:k[-_]?folds?|n[-_]?splits|num[-_]?folds)(?:=|\s+)(?:[2-9]|\d{2,})\b/gi;

const SEED_LIST_ASSIGN_RE =
  /\b(?:seeds|seed_list|random_seeds|run_seeds|SEEDS|SEED_LIST|RANDOM_SEEDS|RUN_SEEDS)\s*=\s*[\[(]\s*\d+\s*,\s*\d+/g;

const PY_FOR_SEED_LIST_RE =
  /\bfor\s+(?:seed|random_seed|run_seed)\s+in\s+(?:\[[^\]]*,[^\]]*\]|\([^)]*,[^)]*\)|range\s*\(\s*(?:[2-9]|\d{2,})\s*\))/g;

const PY_FOR_SEED_RANGE2_RE =
  /\bfor\s+(?:seed|random_seed|run_seed)\s+in\s+range\s*\(\s*(\d+)\s*,\s*(\d+)/g;

const SH_FOR_SEED_RE =
  /\bfor\s+\$?(?:seed|random_seed)\s+in\b|\bforeach\s*\(\s*\$(?:seed|random_seed)\s+in\b/gi;

const MULTISEED_FLAG_RE =
  /--(?:seeds|num[-_]?seeds|n[-_]?seeds)(?:=|\s+)(?:[2-9]|\d{2,})\b|--(?:seeds|seed[-_]?list)(?:=|\s+)\d+\s*,\s*\d+|\bseed=\d+\s*,\s*\d+/gi;

const DISTINCT_SEED_ARG_RE =
  /(?:--(?:random[-_]?)?seed(?:=|\s+)|\bseed=)(\d+)\b/gi;

const VENV_RE =
  /(?:^|[;&|\r\n]\s*|\b)(?:(?:["']?[^\s"';&|]*[/\\])?(?:python\S*|py)(?:\.exe)?["']?\s+(?:-\S+\s+)*-m\s+venv\b|uv\s+venv\b|virtualenv\s+(?!-(?:h|-help|-version)\b)\S+|conda\s+create\b[^\r\n;|&]*(?:-p|--prefix)(?:=|\s+)["']?\.(?:[/\\]|["']|\s|$))/im;

function stripHashComment(line) {
  let inSingle = false;
  let inDouble = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '\\' && (inSingle || inDouble)) {
      i++;
      continue;
    }
    if (ch === "'" && !inDouble) {
      inSingle = !inSingle;
    } else if (ch === '"' && !inSingle) {
      inDouble = !inDouble;
    } else if (ch === '#' && !inSingle && !inDouble) {
      return line.slice(0, i);
    }
  }
  return line;
}

function cleanCode(text, ext) {
  if (!text) return '';
  let work = text;
  if (ext === '.py') {
    work = work.replace(
      /^[ \t]*(?:"""[\s\S]*?"""|'''[\s\S]*?''')/gm,
      (m) => m.replace(/[^\r\n]/g, ' ')
    );
  }
  return work
    .split(/\r?\n/)
    .map(stripHashComment)
    .join('\n');
}

function findKFoldHits(code) {
  const hits = [];
  for (const re of [KFOLD_CALL_RE, KFOLD_FLAG_RE]) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(code)) !== null) {
      hits.push(m[0].trim());
    }
  }
  return hits;
}

function findMultiSeedHits(code, ext) {
  const hits = [];
  const regexes = ext === '.py'
    ? [SEED_LIST_ASSIGN_RE, PY_FOR_SEED_LIST_RE, MULTISEED_FLAG_RE]
    : [SEED_LIST_ASSIGN_RE, SH_FOR_SEED_RE, MULTISEED_FLAG_RE];

  for (const re of regexes) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(code)) !== null) {
      hits.push(m[0].trim());
    }
  }

  if (ext === '.py') {
    PY_FOR_SEED_RANGE2_RE.lastIndex = 0;
    let m;
    while ((m = PY_FOR_SEED_RANGE2_RE.exec(code)) !== null) {
      if (Number(m[2]) - Number(m[1]) >= 2) {
        hits.push(m[0].trim());
      }
    }
  } else {
    const distinctSeeds = collectDistinctSeeds(code);
    if (distinctSeeds.length >= 2) {
      hits.push(`--seed [${distinctSeeds.slice(0, 4).join(', ')}]`);
    }
  }

  return hits;
}

function collectDistinctSeeds(text) {
  const seen = new Set();
  DISTINCT_SEED_ARG_RE.lastIndex = 0;
  let m;
  while ((m = DISTINCT_SEED_ARG_RE.exec(text)) !== null) {
    seen.add(m[1]);
  }
  return Array.from(seen);
}

// ---------------------------------------------------------------------------
// File Write / Edit Gate
// ---------------------------------------------------------------------------

function checkFileChange(filePath, oldText, newText, isEdit, getOverrides) {
  if (!filePath) {
    return null;
  }
  const extMatch = INSPECTED_EXT_RE.exec(filePath);
  if (!extMatch || EXEMPT_PATH_RE.test(filePath)) {
    return null;
  }

  const ext = '.' + extMatch[1].toLowerCase();
  const newClean = cleanCode(newText, ext);
  if (!newClean.trim()) {
    return null;
  }

  let targetSlice = newClean;
  let oldClean = '';

  if (isEdit) {
    oldClean = cleanCode(oldText, ext);
    const oldCounts = new Map();
    for (const line of oldClean.split('\n')) {
      const key = line.trim();
      if (key) {
        oldCounts.set(key, (oldCounts.get(key) || 0) + 1);
      }
    }
    const addedLines = [];
    for (const line of newClean.split('\n')) {
      const key = line.trim();
      if (!key) continue;
      const prev = oldCounts.get(key) || 0;
      if (prev > 0) {
        oldCounts.set(key, prev - 1);
      } else {
        addedLines.push(line);
      }
    }
    if (addedLines.length === 0) {
      return null;
    }
    targetSlice = addedLines.join('\n');
  }

  const venvMatch = VENV_RE.exec(targetSlice);
  if (venvMatch && (!isEdit || !VENV_RE.test(oldClean))) {
    return formatVenvDeny(venvMatch[0].trim());
  }

  const kfoldAdded = findKFoldHits(targetSlice);
  if (kfoldAdded.length > 0) {
    const netIncrease = !isEdit || findKFoldHits(newClean).length > findKFoldHits(oldClean).length;
    if (netIncrease && !getOverrides().allowKFold) {
      return formatKFoldDeny(kfoldAdded[0]);
    }
  }

  const seedAdded = findMultiSeedHits(targetSlice, ext);
  if (
    ext !== '.py' &&
    isEdit &&
    seedAdded.length === 0 &&
    collectDistinctSeeds(newClean).length >= 2 &&
    collectDistinctSeeds(newClean).length > collectDistinctSeeds(oldClean).length
  ) {
    const allSeeds = collectDistinctSeeds(newClean);
    seedAdded.push(`--seed [${allSeeds.slice(0, 4).join(', ')}]`);
  }
  if (seedAdded.length > 0) {
    const netIncrease =
      !isEdit || findMultiSeedHits(newClean, ext).length > findMultiSeedHits(oldClean, ext).length;
    if (netIncrease && !getOverrides().allowMultiSeed) {
      return formatMultiSeedDeny(seedAdded[0]);
    }
  }

  return null;
}

// ---------------------------------------------------------------------------
// Shell Command Gate (`run_command` / `Bash`)
// ---------------------------------------------------------------------------

const SAFE_SEGMENT_RE =
  /^\s*(?:git\s+(?:status|diff|log|add|commit|push|pull|fetch|branch|checkout|switch|tag|show|remote)|rg|grep|Select-String|echo|Write-Output)\b/i;

function isPureNonExecCommand(cmd) {
  if (/\$\(/.test(cmd)) {
    return false;
  }
  const segments = cmd.split(/(?:&&|\|\||;|\||\r?\n)/).filter((s) => s.trim().length > 0);
  return segments.length > 0 && segments.every((seg) => SAFE_SEGMENT_RE.test(seg));
}

function checkCommand(cmd, getOverrides) {
  if (isPureNonExecCommand(cmd)) {
    return null;
  }

  const cleaned = cleanCode(cmd, '.sh');
  if (!cleaned.trim()) {
    return null;
  }

  const venvMatch = VENV_RE.exec(cleaned);
  if (venvMatch) {
    return formatVenvDeny(venvMatch[0].trim());
  }

  KFOLD_FLAG_RE.lastIndex = 0;
  const kfoldFlag = KFOLD_FLAG_RE.exec(cleaned);
  const kfoldInline =
    /\b(?:KFold|StratifiedKFold|GroupKFold|StratifiedGroupKFold|RepeatedKFold|RepeatedStratifiedKFold|LeaveOneOut|cross_val_score|cross_validate)\b/.exec(
      cleaned
    );
  const kfoldHit = kfoldFlag ? kfoldFlag[0].trim() : kfoldInline ? kfoldInline[0].trim() : null;
  if (kfoldHit && !getOverrides().allowKFold) {
    return formatKFoldDeny(kfoldHit);
  }

  MULTISEED_FLAG_RE.lastIndex = 0;
  const msFlag = MULTISEED_FLAG_RE.exec(cleaned);
  SH_FOR_SEED_RE.lastIndex = 0;
  const shLoop = SH_FOR_SEED_RE.exec(cleaned);
  const psRangeSeed =
    /(?:\b1\.\.[2-9]\b|\{\d+\.\.[2-9]\d*\}|@?\(\s*\d+\s*,\s*\d+[^)]*\)\s*\|\s*(?:ForEach-Object|foreach|%)\b)[\s\S]*--(?:seed|random[-_]?seed)\b/i.exec(
      cleaned
    );
  const distinctSeeds = collectDistinctSeeds(cleaned);

  let msHit = null;
  if (msFlag) {
    msHit = msFlag[0].trim();
  } else if (shLoop) {
    msHit = shLoop[0].trim();
  } else if (psRangeSeed) {
    msHit = psRangeSeed[0].slice(0, 48).trim();
  } else if (distinctSeeds.length >= 2) {
    msHit = `--seed {${distinctSeeds.slice(0, 4).join(', ')}}`;
  }

  if (msHit && !getOverrides().allowMultiSeed) {
    return formatMultiSeedDeny(msHit);
  }

  return null;
}

function formatKFoldDeny(snippet) {
  return (
    `[cs-experiment] Blocked unrequested k-fold cross-validation (\`${snippet}\`). ` +
    `Use the single fixed train/val/test holdout split by default; run k-fold CV only when the user explicitly requests cross-validation or a tiny-N clinical/tabular benchmark mandates it.`
  );
}

function formatMultiSeedDeny(snippet) {
  return (
    `[cs-experiment] Blocked premature multi-seed sweep (\`${snippet}\`). ` +
    `Default to a single fixed seed (\`--seed 42\` / \`seeds=1\`) during pilot runs, tuning, baseline reproduction, and ablations until P0 main-table lock or explicit user request.`
  );
}

function formatVenvDeny(snippet) {
  return (
    `[cs-experiment] Blocked local workspace virtualenv creation (\`${snippet}\`). ` +
    `Activate an existing centralized Conda environment instead of creating \`venv\`/\`.venv\`/\`conda -p ./env\` folders inside the project directory.`
  );
}

if (require.main === module) {
  let raw = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', (chunk) => {
    raw += chunk;
  });
  process.stdin.on('end', () => {
    try {
      const trimmed = (raw || '').trim();
      if (!trimmed) {
        return emitDecision({ isClaude: false, allowed: true, reason: null });
      }
      const payload = JSON.parse(trimmed);
      return emitDecision(evaluatePayload(payload));
    } catch {
      return emitDecision({ isClaude: false, allowed: true, reason: null });
    }
  });
} else {
  module.exports = { evaluatePayload };
}
