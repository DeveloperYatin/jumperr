import fs from 'fs';
import path from 'path';
import os from 'os';

export const SUPPORTED_IDES = {
  antigravity: {
    name: 'Antigravity',
    binary: 'antigravity',
    macApp: 'Antigravity.app',
    installUrl: 'https://antigravity.ai',
    description: 'The powerful agentic AI coding assistant.',
    promptFlag: '--command'
  },
  cursor: {
    name: 'Cursor',
    binary: 'cursor',
    macApp: 'Cursor.app',
    installUrl: 'https://cursor.com',
    description: 'The AI Code Editor.',
    promptFlag: '--command'
  },
  windsurf: {
    name: 'Windsurf',
    binary: 'windsurf',
    macApp: 'Windsurf.app',
    installUrl: 'https://codeium.com/windsurf',
    description: 'The first agentic IDE.',
    promptFlag: '--command'
  },
  vscode: {
    name: 'VS Code',
    binary: 'code',
    macApp: 'Visual Studio Code.app',
    installUrl: 'https://code.visualstudio.com',
    description: 'Visual Studio Code.'
  },
  claude: {
    name: 'Claude Dev',
    binary: 'claude',
    installUrl: 'https://claude.ai',
    description: 'Claude Dev environment.'
  },
  kiro: {
    name: 'Kiro',
    binary: 'kiro',
    macApp: 'Kiro.app',
    installUrl: 'https://kiro.ai',
    description: 'Kiro agentic tool.'
  }
};

export function loadConfig() {
  const configPath = path.join(os.homedir(), '.jumperrrc');
  let config = { ...SUPPORTED_IDES };

  if (fs.existsSync(configPath)) {
    try {
      const userConfig = JSON.parse(fs.readFileSync(configPath, 'utf8'));
      config = { ...config, ...userConfig };
    } catch (e) {
      console.error('Error parsing .jumperrrc');
    }
  }

  return config;
}

export const IDES = loadConfig();
