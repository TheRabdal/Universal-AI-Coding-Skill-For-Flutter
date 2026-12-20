import { emitKeypressEvents } from 'readline';
import { UI_MESSAGES } from './i18n.mjs';
import { fmt, safe, sym } from './ui.mjs';
import {
  bar,
  fallbackCheckbox,
  fallbackRadio,
  header,
} from './prompts-fallback.mjs';

const KEY_RULES = [
  [
    (key) => key.name === 'escape' || (key.ctrl && key.name === 'c'),
    'cancel',
  ],
  [
    (key) => key.name === 'return' || key.name === 'enter',
    'submit',
  ],
  [
    (key) => key.name === 'up' || key.name === 'k',
    'up',
  ],
  [
    (key) => key.name === 'down' || key.name === 'j',
    'down',
  ],
  [
    (key) => key.name === 'space' || key.character === ' ',
    'toggle',
  ],
  [
    (key) => key.character.toLowerCase() === 'a',
    'all',
  ],
  [
    (key) => /^[1-9]$/.test(key.character),
    'digit',
  ],
];

function messages(uiLang) {
  return UI_MESSAGES[uiLang] || UI_MESSAGES.en;
}

function isInteractive() {
  const input = process.stdin;
  return Boolean(input.isTTY && process.stdout.isTTY && typeof input.setRawMode === 'function');
}

function keyAction(key) {
  const rule = KEY_RULES.find(([test]) => test(key));
  return rule
    ? rule[1]
    : null;
}

function footer(text) {
  return `  ${fmt.cyan(sym.end)}  ${fmt.dim(safe(text))}`;
}

function printAnswer(title, value) {
  if (value === null) {
    console.log(`  ${fmt.red(sym.fail)}  ${fmt.dim(safe(title))}`);
    return;
  }

  console.log(`  ${fmt.green(sym.done)}  ${fmt.dim(safe(title))}`);
  console.log(bar(fmt.white(safe(value))));
  console.log(bar());
}

function createFrame(output) {
  let height = 0;
  const clear = () => {
    if (height === 0) {
      return;
    }

    output.write(`\x1b[${height}A\r\x1b[J`);
    height = 0;
  };

  return {
    draw: (lines) => {
      clear();
      output.write(`${lines.join('\n')}\n`);
      height = lines.length;
    },
    clear,
  };
}

function listen(onKey) {
  const input = process.stdin;
  const wasRaw = Boolean(input.isRaw);
  emitKeypressEvents(input);
  input.setRawMode(true);
  input.resume();
  process.stdout.write('\x1b[?25l');

  return new Promise((resolve) => {
    const done = (value) => {
      input.removeListener('keypress', handler);
      input.setRawMode(wasRaw);
      input.pause();
      process.stdout.write('\x1b[?25h');
      resolve(value);
    };
    const handler = (character, key = {}) => {
      onKey({
        character: character || '',
        name: key.name || '',
        ctrl: Boolean(key.ctrl),
      }, done);
    };
    input.on('keypress', handler);
  });
}

function describe(item, isActive) {
  if (!item.desc || !isActive) {
    return '';
  }

  return ` ${fmt.slate(sym.dot)} ${fmt.dim(safe(item.desc))}`;
}

function radioLine(item, isActive) {
  if (isActive) {
    return bar(`${fmt.green(sym.on)} ${fmt.bold(fmt.white(item.label))}${describe(item, true)}`);
  }

  return bar(`${fmt.slate(sym.off)} ${fmt.dim(item.label)}`);
}

export async function selectRadioItem(items, {
  title,
  prompt,
  defaultIndex = 0,
  uiLang = 'id',
} = {}) {
  if (!isInteractive()) {
    return fallbackRadio(items, title, prompt, defaultIndex);
  }

  const t = messages(uiLang);
  const frame = createFrame(process.stdout);
  let active = defaultIndex;
  const move = (step) => {
    active = (active + step + items.length) % items.length;
    render();
  };
  const render = () => frame.draw([
    header(title),
    ...items.map((item, index) => radioLine(item, index === active)),
    footer(t.radioControls),
  ]);

  render();
  const result = await listen((key, done) => {
    const handlers = {
      cancel: () => done(null),
      submit: () => done(items[active]),
      up: () => move(-1),
      down: () => move(1),
      digit: () => {
        const index = Number(key.character) - 1;
        if (index < items.length) {
          done(items[index]);
        }
      },
    };
    const handle = handlers[keyAction(key)];
    if (handle) {
      handle();
    }
  });

  frame.clear();
  printAnswer(title, result ? result.label : null);
  return result;
}

function checkboxLine(item, isActive, isChecked) {
  const box = isChecked
    ? fmt.green(sym.checked)
    : fmt.slate(sym.unchecked);
  const label = isActive
    ? fmt.bold(fmt.white(item.label))
    : item.label;
  const pointer = isActive
    ? fmt.cyan(sym.pointer)
    : ' ';
  return bar(`${pointer} ${box} ${label}${describe(item, isActive)}`);
}

export async function selectCheckboxItems(items, {
  initiallySelected = [],
  prompt,
  emptyInputSelection = [],
  selectionName = 'item',
  uiLang = 'id',
} = {}) {
  const t = messages(uiLang);
  const ids = items.map((item) => item.id);
  const selected = new Set(initiallySelected);
  if (!isInteractive()) {
    return fallbackCheckbox(items, prompt, selected, emptyInputSelection, selectionName, t);
  }

  const frame = createFrame(process.stdout);
  let active = 0;
  const render = () => frame.draw([
    header(prompt),
    ...items.map((item, index) => checkboxLine(item, index === active, selected.has(item.id))),
    footer(`${t.selectedCount(selected.size, selectionName)} • ${t.checkboxControls}`),
  ]);
  const move = (step) => {
    active = (active + step + items.length) % items.length;
    render();
  };
  const toggle = () => {
    const id = ids[active];
    const exists = selected.has(id);
    selected.delete(id);
    if (!exists) {
      selected.add(id);
    }

    render();
  };
  const toggleAll = () => {
    const isFull = selected.size === items.length;
    selected.clear();
    if (!isFull) {
      ids.forEach((id) => selected.add(id));
    }

    render();
  };

  render();
  const result = await listen((key, done) => {
    const handlers = {
      cancel: () => done(null),
      submit: () => done(ids.filter((id) => selected.has(id))),
      up: () => move(-1),
      down: () => move(1),
      toggle,
      all: toggleAll,
    };
    const handle = handlers[keyAction(key)];
    if (handle) {
      handle();
    }
  });

  frame.clear();
  printAnswer(prompt, result ? t.selectedCount(result.length, selectionName) : null);
  return result;
}
