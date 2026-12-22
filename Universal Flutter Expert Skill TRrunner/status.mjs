import path from 'path';
import { UI_MESSAGES } from './i18n.mjs';
import {
  fmt,
  printEnd,
  printNote,
  printRow,
  printSection,
  shortLabel,
  sym,
} from './ui.mjs';
import { HOME_DIR } from './builder.mjs';
import { ADAPTERS } from './adapters.mjs';
import { isGuardActive } from './guard.mjs';
import { isInstalled } from './targets.mjs';
import { displayPaths } from './paths.mjs';
import { readState } from './anti-ai-rules.mjs';

function printScope(title, root, t) {
  const keys = Object.keys(ADAPTERS);
  let installedCount = 0;

  printSection(title);
  for (const key of keys) {
    const adapter = ADAPTERS[key];
    const found = adapter.paths(root).filter(isInstalled);
    if (found.length === 0) {
      printRow(fmt.slate(sym.off), fmt.slate(shortLabel(adapter.name)), t.statusMissing);
      continue;
    }

    installedCount += 1;
    printRow(
      fmt.green(sym.ok),
      shortLabel(adapter.name),
      displayPaths(root, found.map((entry) => entry.path)),
    );
  }

  console.log(`  ${fmt.slate(sym.bar)}`);
  const summary = installedCount === 0
    ? fmt.yellow(t.statusNone)
    : fmt.cyan(t.statusSummary(installedCount, keys.length));
  console.log(`  ${fmt.slate(sym.bar)}  ${summary}`);
  const state = readState(root);
  if (state.installed) {
    const text = t.antiAiState(state.antiAi, state.lockRules.length > 0, state.antiAiOnly);
    const color = state.antiAi
      ? fmt.magenta
      : fmt.slate;
    console.log(`  ${fmt.slate(sym.bar)}  ${color(text)}`);
  }
  printEnd();
}

export function showStatus(projectRoot, uiLang = 'id') {
  const t = UI_MESSAGES[uiLang] || UI_MESSAGES.en;
  printScope(t.statusProject(projectRoot), projectRoot, t);
  printNote(fmt.cyan(sym.info), t.guardState(isGuardActive()));
  if (path.resolve(projectRoot) === path.resolve(HOME_DIR)) {
    return;
  }

  printScope(t.statusGlobal(HOME_DIR), HOME_DIR, t);
}
