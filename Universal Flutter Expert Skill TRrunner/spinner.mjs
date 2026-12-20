import { fmt, safe, sym } from './ui.mjs';

const isTTY = Boolean(process.stdout.isTTY);

export function restoreCursor() {
  if (isTTY) {
    process.stdout.write('\x1b[?25h');
  }
}

process.on('exit', restoreCursor);

export function spinner(text) {
  const frames = sym.spinner;
  let frame = 0;
  let timer = null;
  let label = text;
  const render = () => {
    process.stdout.write(`\r\x1b[2K  ${fmt.magenta(frames[frame])}  ${safe(label)}`);
    frame = (frame + 1) % frames.length;
  };

  if (isTTY) {
    process.stdout.write('\x1b[?25l');
    render();
    timer = setInterval(render, 90);
  }

  const finish = (line) => {
    clearInterval(timer);
    if (isTTY) {
      process.stdout.write('\r\x1b[2K');
      restoreCursor();
    }

    if (line) {
      console.log(line);
    }
  };

  return {
    update: (next) => {
      label = next;
    },
    stop: (message) => finish(message ? `  ${fmt.green(sym.done)}  ${safe(message)}` : ''),
    fail: (message) => finish(`  ${fmt.red(sym.fail)}  ${safe(message)}`),
    clear: () => finish(''),
  };
}
