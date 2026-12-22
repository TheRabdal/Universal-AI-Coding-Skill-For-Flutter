const SAFE_TOOLS = [
  'agent',
  'ask_question',
  'ask_user',
  'activate_skill',
  'complete_task',
  'enter_plan_mode',
  'exit_plan_mode',
  'invoke_sub_agent',
  'invoke_subagent',
  'question',
  'report_intent',
  'skill',
  'spawn_agent',
  'subagent',
  'task',
  'todowrite',
  'update_plan',
  'update_topic',
  'write_todos',
];
const READ_WORDS = [
  'diagnostics',
  'fetch',
  'find',
  'get',
  'glob',
  'grep',
  'list',
  'ls',
  'query',
  'read',
  'resolve',
  'search',
  'view',
];
const CHANGE_WORDS = [
  'append',
  'apply',
  'copy',
  'create',
  'delete',
  'edit',
  'exec',
  'execute',
  'insert',
  'install',
  'move',
  'patch',
  'put',
  'remove',
  'rename',
  'replace',
  'run',
  'save',
  'send',
  'set',
  'update',
  'write',
];
const TERMINAL_WORDS = [
  'bash',
  'cmd',
  'command',
  'exec',
  'execute',
  'program',
  'powershell',
  'pwsh',
  'run',
  'shell',
  'terminal',
];

function wordsOf(name) {
  return name
    .replace(/([a-z])([A-Z])/g, '$1_$2')
    .toLowerCase()
    .split(/[^a-z]+/)
    .filter(Boolean);
}

function hasWord(words, list) {
  return words.some((word) => list.includes(word));
}

function toolKind(name) {
  const words = wordsOf(name);
  if (SAFE_TOOLS.includes(words.join('_')) || SAFE_TOOLS.includes(name.toLowerCase())) {
    return 'read';
  }

  if (hasWord(words, READ_WORDS) && !hasWord(words, CHANGE_WORDS)) {
    return 'read';
  }

  return hasWord(words, TERMINAL_WORDS)
    ? 'terminal'
    : 'change';
}

module.exports = { toolKind };
