import { createInterface, emitKeypressEvents } from 'readline';
import { UI_MESSAGES } from './i18n.mjs';

export const fmt = {
  bold:   (t) => `\x1b[1m${t}\x1b[0m`,
  dim:    (t) => `\x1b[2m${t}\x1b[0m`,
  italic: (t) => `\x1b[3m${t}\x1b[0m`,
  underline: (t) => `\x1b[4m${t}\x1b[0m`,
  green:  (t) => `\x1b[92m${t}\x1b[0m`,
  cyan:   (t) => `\x1b[96m${t}\x1b[0m`,
  blue:   (t) => `\x1b[94m${t}\x1b[0m`,
  magenta:(t) => `\x1b[95m${t}\x1b[0m`,
  yellow: (t) => `\x1b[93m${t}\x1b[0m`,
  red:    (t) => `\x1b[91m${t}\x1b[0m`,
  slate:  (t) => `\x1b[90m${t}\x1b[0m`,
  white:  (t) => `\x1b[97m${t}\x1b[0m`,
  bgBlackBright: (t) => `\x1b[100m${t}\x1b[0m`,
};

const stripAnsi = (str) => str.replace(/\x1b\[[0-9;]*m/g, '');

export function printCard(lines, borderColor = fmt.cyan) {
  const maxLen = Math.max(54, ...lines.map((l) => stripAnsi(l).length));
  const innerWidth = maxLen + 4;
  console.log(borderColor(`  ╭${'═'.repeat(innerWidth)}╮`));
  for (const line of lines) {
    const visibleLen = stripAnsi(line).length;
    const rightPad = ' '.repeat(Math.max(0, innerWidth - visibleLen - 2));
    console.log(`${borderColor('  │')}  ${line}${rightPad}${borderColor('│')}`);
  }
  console.log(borderColor(`  ╰${'═'.repeat(innerWidth)}╯`));
}

export function showWelcome(version) {
  console.log('');
  printCard([
    `${fmt.bold(fmt.cyan('TRrunner'))} ${fmt.magenta(`v${version}`)}`,
    fmt.dim('Universal AI Coding Skill for Flutter'),
    fmt.slate('Clean code  •  Anti-slop  •  Security  •  Strict execution'),
  ]);
  console.log('');
}

export function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function renderProgressBar(current, total, width = 20) {
  const ratio = Math.min(1, Math.max(0, current / total));
  const filled = Math.round(ratio * width);
  const bar = `${fmt.green('█'.repeat(filled))}${fmt.slate('▓'.repeat(width - filled))}`;
  const pct = String(Math.round(ratio * 100)).padStart(3, ' ');
  return `${bar} ${fmt.dim(`${pct}%`)}`;
}

export async function showLoadingStep(text, durationMs = 380, step = 1, total = 1) {
  const frames = ['⠋', '⠙', '⠹', '⠸', '⠼', '⠴', '⠦', '⠧', '⠇', '⠏'];
  let i = 0;
  const start = Date.now();
  const bar = renderProgressBar(step, total);
  return new Promise((resolve) => {
    const timer = setInterval(() => {
      const frame = frames[i++ % frames.length];
      process.stdout.write(`\r\x1b[2K  ${fmt.slate('│')}  ${fmt.cyan(frame)} ${bar}  ${text}...`);
      if (Date.now() - start >= durationMs) {
        clearInterval(timer);
        process.stdout.write(`\r\x1b[2K  ${fmt.slate('│')}  ${fmt.green('✔')} ${bar}  ${text}\n`);
        resolve();
      }
    }, 60);
  });
}

export async function selectRadioItem(items, {
  title,
  prompt,
  defaultIndex = 0,
  controlsHint,
  uiLang = 'id',
} = {}) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const input = process.stdin;
  const output = process.stdout;

  if (!input.isTTY || !output.isTTY || typeof input.setRawMode !== 'function') {
    console.log(`  ${fmt.cyan('◆')}  ${fmt.bold(title)}`);
    items.forEach((item, index) => {
      const desc = item.desc ? ` ${fmt.dim(item.desc)}` : '';
      console.log(`  ${fmt.slate('│')}  ${fmt.cyan(`${index + 1})`)} ${fmt.bold(item.label)}${desc}`);
    });
    console.log(`  ${fmt.slate('│')}`);

    const rl = createInterface({ input, output });
    const answer = (await new Promise((resolve) => {
      rl.question(`  ${fmt.slate('└')}  ${prompt}`, resolve);
    })).trim();
    rl.close();

    if (!answer) return items[defaultIndex];
    const index = Number(answer) - 1;
    if (Number.isInteger(index) && index >= 0 && index < items.length) {
      return items[index];
    }
    return items[defaultIndex];
  }

  return new Promise((resolve) => {
    let activeIndex = defaultIndex;
    let rendered = false;
    const wasRaw = input.isRaw;
    const hint = controlsHint || t.radioControls;

    const draw = () => {
      const lines = [
        `  ${fmt.magenta('◆')}  ${fmt.bold(fmt.cyan(title))}`,
        ...items.map((item, index) => {
          const isActive = index === activeIndex;
          const cursor = isActive ? fmt.cyan('›') : ' ';
          const bullet = isActive ? fmt.green('●') : fmt.slate('○');
          const label = isActive ? fmt.bold(fmt.white(item.label)) : item.label;
          const desc = item.desc ? ` ${fmt.dim(item.desc)}` : '';
          return `  ${fmt.slate('│')}  ${cursor} ${bullet} ${label}${desc}`;
        }),
        `  ${fmt.slate('└')}  ${fmt.slate(hint)}`,
      ];

      if (rendered) output.write(`\x1b[${lines.length}A`);
      for (const line of lines) output.write(`\r\x1b[2K${line}\n`);
      rendered = true;
    };

    const finish = (result) => {
      input.removeListener('keypress', onKeypress);
      input.setRawMode(Boolean(wasRaw));
      input.pause();
      if (rendered) {
        const totalLines = items.length + 2;
        output.write(`\x1b[${totalLines}A`);
        for (let i = 0; i < totalLines; i++) output.write('\r\x1b[2K\n');
        output.write(`\x1b[${totalLines}A`);
      }
      if (result) {
        output.write(`  ${fmt.green('✔')}  ${fmt.bold(fmt.cyan(title))} ${fmt.slate('·')} ${fmt.yellow(result.label)}\n  ${fmt.slate('│')}\n`);
      }
      output.write('\x1b[?25h');
      resolve(result);
    };

    const onKeypress = (character, key) => {
      if ((key && key.ctrl && key.name === 'c') || (key && key.name === 'escape')) {
        finish(null);
        return;
      }
      if (key && (key.name === 'return' || key.name === 'enter')) {
        finish(items[activeIndex]);
        return;
      }
      if (key && key.name === 'up') {
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        draw();
        return;
      }
      if (key && key.name === 'down') {
        activeIndex = (activeIndex + 1) % items.length;
        draw();
        return;
      }
      if (!/^[1-9]$/.test(character || '')) {
        return;
      }
      const idx = Number(character) - 1;
      if (idx >= items.length) {
        draw();
        return;
      }
      activeIndex = idx;
      finish(items[activeIndex]);
    };

    emitKeypressEvents(input);
    input.setRawMode(true);
    input.resume();
    input.on('keypress', onKeypress);
    output.write('\x1b[?25l');
    draw();
  });
}

export async function selectCheckboxItems(items, {
  initiallySelected = [],
  prompt,
  emptyInputSelection = [],
  selectionName = 'item',
  uiLang = 'id',
} = {}) {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  const input = process.stdin;
  const output = process.stdout;
  const ids = items.map((item) => item.id);
  const selected = new Set(initiallySelected);

  if (!input.isTTY || !output.isTTY || typeof input.setRawMode !== 'function') {
    console.log(fmt.dim(prompt));
    items.forEach((item, index) => {
      console.log(`  ${index + 1}. ${item.label}`);
    });

    const rl = createInterface({ input, output });
    const answer = (await new Promise((resolve) => {
      rl.question(t.choicePrompt, resolve);
    })).trim();
    rl.close();

    if (!answer) return emptyInputSelection === 'all' ? ids : [...selected];
    if (answer.toLowerCase() === 'all') return ids;
    if (answer.toLowerCase() === 'none') return [];

    const chosen = new Set();
    for (const token of answer.split(',')) {
      const index = Number(token.trim()) - 1;
      if (index < 0 || index >= items.length || !Number.isInteger(index)) {
        throw new Error(t.invalidChoice(selectionName, token.trim()));
      }
      chosen.add(ids[index]);
    }
    return ids.filter((id) => chosen.has(id));
  }

  return new Promise((resolve) => {
    let activeIndex = 0;
    let rendered = false;
    const wasRaw = input.isRaw;

    const draw = () => {
      const activeDesc = items[activeIndex]?.desc || '';
      const lines = [
        `  ${fmt.magenta('◆')}  ${fmt.bold(fmt.cyan(prompt))}`,
        ...items.map((item, index) => {
          const isActive = index === activeIndex;
          const isChecked = selected.has(item.id);
          const marker = isActive ? fmt.cyan('›') : ' ';
          const checkbox = isChecked ? fmt.green('[✓]') : fmt.slate('[ ]');
          const label = isActive ? fmt.bold(fmt.white(item.label)) : item.label;
          return `  ${fmt.slate('│')}  ${marker} ${checkbox} ${label}`;
        }),
        `  ${fmt.slate('│')}  ${fmt.cyan('ℹ')} ${fmt.dim(activeDesc)}`,
        `  ${fmt.slate('└')}  ${fmt.slate(`${t.selectedCount(selected.size, selectionName)} • ${t.checkboxControls}`)}`,
      ];

      if (rendered) output.write(`\x1b[${lines.length}A`);
      for (const line of lines) output.write(`\r\x1b[2K${line}\n`);
      rendered = true;
    };

    const finish = (result) => {
      input.removeListener('keypress', onKeypress);
      input.setRawMode(Boolean(wasRaw));
      input.pause();
      if (rendered) {
        const totalLines = items.length + 3;
        output.write(`\x1b[${totalLines}A`);
        for (let i = 0; i < totalLines; i++) output.write('\r\x1b[2K\n');
        output.write(`\x1b[${totalLines}A`);
      }
      if (result !== null) {
        output.write(`  ${fmt.green('✔')}  ${fmt.bold(fmt.cyan(prompt))} ${fmt.slate('·')} ${fmt.yellow(t.selectedCount(result.length, selectionName))}\n`);
      }
      output.write('\x1b[?25h');
      resolve(result);
    };

    const toggleSelection = () => {
      const idToToggle = ids[activeIndex];
      if (selected.has(idToToggle)) {
        selected.delete(idToToggle);
        return;
      }
      selected.add(idToToggle);
    };

    const toggleAll = () => {
      if (selected.size === items.length) {
        selected.clear();
        return;
      }
      ids.forEach((id) => selected.add(id));
    };

    const onKeypress = (character, key) => {
      if ((key && key.ctrl && key.name === 'c') || (key && key.name === 'escape')) {
        finish(null);
        return;
      }
      if (key && (key.name === 'return' || key.name === 'enter')) {
        finish([...selected]);
        return;
      }
      if (key && key.name === 'up') {
        activeIndex = (activeIndex - 1 + items.length) % items.length;
        draw();
        return;
      }
      if (key && key.name === 'down') {
        activeIndex = (activeIndex + 1) % items.length;
        draw();
        return;
      }
      if ((key && key.name === 'space') || character === ' ') {
        toggleSelection();
        draw();
        return;
      }
      if ((character || '').toLowerCase() === 'a') {
        toggleAll();
        draw();
        return;
      }
    };

    emitKeypressEvents(input);
    input.setRawMode(true);
    input.resume();
    input.on('keypress', onKeypress);
    output.write('\x1b[?25l');
    draw();
  });
}
