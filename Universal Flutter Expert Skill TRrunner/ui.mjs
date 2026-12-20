const env = process.env;
const isTTY = Boolean(process.stdout.isTTY);

function detectColorLevel() {
  if (env.NO_COLOR) {
    return 0;
  }

  if (!isTTY && !env.FORCE_COLOR) {
    return 0;
  }

  const truecolorApps = [
    'vscode',
    'iTerm.app',
    'WezTerm',
    'Hyper',
  ];
  if (/truecolor|24bit/i.test(env.COLORTERM || '') || env.WT_SESSION || truecolorApps.includes(env.TERM_PROGRAM)) {
    return 3;
  }

  return 1;
}

function detectUnicode() {
  if (env.TRRUNNER_ASCII) {
    return false;
  }

  if (process.platform !== 'win32') {
    return env.TERM !== 'linux';
  }

  const unicodeTerms = [
    'xterm-256color',
    'alacritty',
    'rxvt-unicode',
  ];
  return Boolean(env.WT_SESSION || env.CI || env.ConEmuTask || env.TERMINAL_EMULATOR === 'JetBrains-JediTerm' || env.TERM_PROGRAM === 'vscode' || unicodeTerms.includes(env.TERM));
}

export const colorLevel = detectColorLevel();
export const unicode = detectUnicode();

function paint(code) {
  return (text) => {
    if (colorLevel === 0) {
      return String(text);
    }

    return `\x1b[${code}m${text}\x1b[0m`;
  };
}

export const fmt = {
  bold: paint('1'),
  dim: paint('2'),
  inverse: paint('7'),
  green: paint('92'),
  cyan: paint('96'),
  blue: paint('94'),
  magenta: paint('95'),
  yellow: paint('93'),
  red: paint('91'),
  slate: paint('90'),
  white: paint('97'),
};

const UNICODE_SYMBOLS = {
  start: '┌',
  bar: '│',
  end: '└',
  step: '◆',
  done: '◇',
  ok: '✔',
  fail: '✖',
  info: 'ℹ',
  warn: '▲',
  block: '⊘',
  on: '●',
  off: '○',
  checked: '◼',
  unchecked: '◻',
  minus: '−',
  pointer: '›',
  dot: '·',
  line: '─',
  topLeft: '╭',
  topRight: '╮',
  bottomLeft: '╰',
  bottomRight: '╯',
  side: '│',
  spinner: [
    '◒',
    '◐',
    '◓',
    '◑',
  ],
};

const ASCII_SYMBOLS = {
  start: '+',
  bar: '|',
  end: '+',
  step: '*',
  done: 'o',
  ok: '√',
  fail: 'x',
  info: 'i',
  warn: '!',
  block: 'x',
  on: '(*)',
  off: '( )',
  checked: '[x]',
  unchecked: '[ ]',
  minus: '-',
  pointer: '>',
  dot: '-',
  line: '-',
  topLeft: '+',
  topRight: '+',
  bottomLeft: '+',
  bottomRight: '+',
  side: '|',
  spinner: [
    '|',
    '/',
    '-',
    '\\',
  ],
};

export const sym = unicode
  ? UNICODE_SYMBOLS
  : ASCII_SYMBOLS;

const ASCII_TEXT = [
  [/↑\/↓/g, 'Up/Down'],
  [/•/g, '-'],
  [/→/g, '->'],
  [/✖/g, 'x'],
  [/ℹ/g, 'i'],
];

export function safe(text) {
  if (unicode) {
    return String(text);
  }

  return ASCII_TEXT.reduce((result, [pattern, value]) => result.replace(pattern, value), String(text));
}

export function stripAnsi(text) {
  return String(text).replace(/\x1b\[[0-9;]*m/g, '');
}

export function padVisible(text, width) {
  const gap = Math.max(0, width - stripAnsi(text).length);
  return `${text}${' '.repeat(gap)}`;
}

const LOGO = [
  '▀█▀ █▀█ █▀█ █ █ █▄ █ █▄ █ █▀▀ █▀█',
  ' █  █▀▄ █▀▄ █▄█ █ ▀█ █ ▀█ ██▄ █▀▄',
];

const GRADIENT_STOPS = [
  [34, 211, 238],
  [129, 140, 248],
  [232, 121, 249],
];

const BAND_COLORS = [
  fmt.cyan,
  fmt.blue,
  fmt.magenta,
];

function mix(from, to, ratio) {
  return from.map((value, index) => Math.round(value + (to[index] - value) * ratio));
}

function gradientColor(position) {
  const scaled = position * (GRADIENT_STOPS.length - 1);
  const index = Math.min(Math.floor(scaled), GRADIENT_STOPS.length - 2);
  return mix(GRADIENT_STOPS[index], GRADIENT_STOPS[index + 1], scaled - index);
}

function truecolor(text, position) {
  const [red, green, blue] = gradientColor(position);
  return `\x1b[1;38;2;${red};${green};${blue}m${text}\x1b[0m`;
}

export function gradient(line) {
  if (colorLevel === 3) {
    return [...line]
      .map((char, index) => truecolor(char, index / Math.max(1, line.length - 1)))
      .join('');
  }

  const size = Math.ceil(line.length / BAND_COLORS.length);
  return BAND_COLORS
    .map((color, index) => fmt.bold(color(line.slice(index * size, (index + 1) * size))))
    .join('');
}

export function printCard(lines, borderColor = fmt.cyan) {
  const content = lines.map(safe);
  const innerWidth = Math.max(54, ...content.map((line) => stripAnsi(line).length)) + 4;
  const edge = sym.line.repeat(innerWidth);
  console.log(borderColor(`  ${sym.topLeft}${edge}${sym.topRight}`));
  for (const line of content) {
    console.log(`${borderColor(`  ${sym.side}`)}  ${padVisible(line, innerWidth - 2)}${borderColor(sym.side)}`);
  }

  console.log(borderColor(`  ${sym.bottomLeft}${edge}${sym.bottomRight}`));
}

export function showWelcome(version, t) {
  console.log('');
  if (unicode) {
    LOGO.forEach((line) => console.log(`  ${gradient(line)}`));
  } else {
    console.log(`  ${gradient('T R r u n n e r')}`);
  }

  console.log('');
  const badge = fmt.inverse(fmt.bold(fmt.cyan(' TRrunner ')));
  console.log(`  ${fmt.slate(sym.start)}  ${badge} ${fmt.magenta(`v${version}`)} ${fmt.slate(sym.dot)} ${fmt.bold(t.tagline)}`);
  console.log(`  ${fmt.slate(sym.bar)}  ${fmt.slate(safe(t.pillars))}`);
  console.log(`  ${fmt.slate(sym.bar)}`);
}

export function shortLabel(name) {
  return name.split(' (')[0];
}

export function printLine(text = '') {
  if (!text) {
    console.log(`  ${fmt.slate(sym.bar)}`);
    return;
  }

  console.log(`  ${fmt.slate(sym.bar)}  ${safe(text)}`);
}

export function printSection(title) {
  console.log(`  ${fmt.cyan(sym.step)}  ${fmt.bold(safe(title))}`);
}

export function printDetail(key, value) {
  printLine(`${fmt.dim(padVisible(key, 11))} ${value}`);
}

export function printRow(icon, label, detail = '') {
  printLine(`${icon} ${padVisible(label, 28)} ${fmt.dim(detail)}`);
}

export function printNote(icon, text) {
  console.log(`  ${icon} ${safe(text)}`);
}

export function printEnd() {
  console.log(`  ${fmt.slate(sym.end)}`);
  console.log('');
}

export function printCancelled(text) {
  console.log(`  ${fmt.slate(sym.end)}  ${fmt.yellow(`${sym.fail} ${safe(text)}`)}`);
  console.log('');
}
