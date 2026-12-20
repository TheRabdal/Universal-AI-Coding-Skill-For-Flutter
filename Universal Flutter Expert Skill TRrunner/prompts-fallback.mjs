import { createInterface } from 'readline';
import { fmt, safe, sym } from './ui.mjs';

export function bar(text = '') {
  return `  ${fmt.slate(sym.bar)}  ${text}`;
}

export function header(title) {
  return `  ${fmt.cyan(sym.step)}  ${fmt.bold(safe(title))}`;
}

async function ask(question) {
  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const answer = await new Promise((resolve) => {
    rl.question(question, resolve);
  });
  rl.close();
  return answer.trim();
}

export async function fallbackRadio(items, title, prompt, defaultIndex) {
  console.log(header(title));
  items.forEach((item, index) => {
    const desc = item.desc
      ? ` ${fmt.dim(item.desc)}`
      : '';
    console.log(bar(`${fmt.cyan(`${index + 1})`)} ${fmt.bold(item.label)}${desc}`));
  });
  console.log(bar());

  const answer = await ask(`  ${fmt.slate(sym.end)}  ${prompt}`);
  const index = Number(answer) - 1;
  if (!answer || !Number.isInteger(index) || index < 0 || index >= items.length) {
    return items[defaultIndex];
  }

  return items[index];
}

export async function fallbackCheckbox(items, prompt, selected, emptyInputSelection, selectionName, t) {
  const ids = items.map((item) => item.id);
  console.log(header(prompt));
  items.forEach((item, index) => {
    console.log(bar(`${fmt.cyan(`${index + 1}.`)} ${item.label}`));
  });

  const answer = await ask(`  ${fmt.slate(sym.end)}  ${t.choicePrompt}`);
  const keyword = answer.toLowerCase();
  if (!answer) {
    return emptyInputSelection === 'all'
      ? ids
      : [...selected];
  }

  if (keyword === 'all') {
    return ids;
  }

  if (keyword === 'none') {
    return [];
  }

  const chosen = answer.split(',').map((token) => {
    const index = Number(token.trim()) - 1;
    if (!Number.isInteger(index) || index < 0 || index >= items.length) {
      throw new Error(t.invalidChoice(selectionName, token.trim()));
    }

    return ids[index];
  });
  return ids.filter((id) => chosen.includes(id));
}
