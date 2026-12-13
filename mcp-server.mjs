#!/usr/bin/env node

import { createInterface } from 'readline';
import { TOOLS, runTool } from './mcp-tools.mjs';
import { loadVersion } from './builder.mjs';

const SERVER_NAME = 'trrunner';
const PROTOCOL_VERSION = '2025-06-18';

function send(payload) {
  process.stdout.write(`${JSON.stringify(payload)}\n`);
}

function sendResult(id, result) {
  send({
    jsonrpc: '2.0',
    id,
    result,
  });
}

function sendError(id, code, message) {
  send({
    jsonrpc: '2.0',
    id,
    error: {
      code,
      message,
    },
  });
}

function buildInitializeResult(params) {
  const requested = params && typeof params.protocolVersion === 'string'
    ? params.protocolVersion
    : PROTOCOL_VERSION;

  return {
    protocolVersion: requested,
    capabilities: {
      tools: {},
    },
    serverInfo: {
      name: SERVER_NAME,
      version: loadVersion(),
    },
    instructions: 'Gunakan tool trrunner_* untuk membaca aturan, membangun bundel .trrunner, dan memeriksa adapter. Semua tool bersifat read-only.',
  };
}

function findTool(name) {
  return TOOLS.find((tool) => tool.name === name);
}

function formatResult(value) {
  if (typeof value === 'string') {
    return value;
  }

  return JSON.stringify(value, null, 2);
}

async function handleToolsCall(id, params) {
  const name = params && params.name;
  const tool = findTool(name);
  if (!tool) {
    sendError(id, -32602, `Tool tidak dikenal: ${name}`);
    return;
  }

  const args = params.arguments || {};
  try {
    const data = await runTool(name, args);
    sendResult(id, {
      content: [
        {
          type: 'text',
          text: formatResult(data),
        },
      ],
    });
  } catch (error) {
    sendResult(id, {
      content: [
        {
          type: 'text',
          text: `Gagal menjalankan ${name}: ${error.message}`,
        },
      ],
      isError: true,
    });
  }
}

async function handleMessage(raw) {
  let message;
  try {
    message = JSON.parse(raw);
  } catch (error) {
    sendError(null, -32700, 'JSON tidak valid.');
    return;
  }

  const id = message.id;
  const method = message.method;
  const params = message.params;

  if (method === 'initialize') {
    sendResult(id, buildInitializeResult(params));
    return;
  }

  if (method === 'notifications/initialized') {
    return;
  }

  if (method === 'ping') {
    sendResult(id, {});
    return;
  }

  if (method === 'tools/list') {
    sendResult(id, { tools: TOOLS });
    return;
  }

  if (method === 'tools/call') {
    await handleToolsCall(id, params);
    return;
  }

  if (id === undefined || id === null) {
    return;
  }

  sendError(id, -32601, `Method tidak dikenal: ${method}`);
}

const input = createInterface({
  input: process.stdin,
  crlfDelay: Infinity,
});

input.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) {
    return;
  }

  handleMessage(trimmed).catch((error) => {
    sendError(null, -32603, error.message);
  });
});

input.on('close', () => {
  process.exit(0);
});
