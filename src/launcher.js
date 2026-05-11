import { execa } from 'execa';
import { spawn } from 'child_process';
import { findBinary, isMacApp } from './utils/path-finder.js';
import { logger } from './utils/logger.js';
import { saveState } from './state.js';
import path from 'path';
import fs from 'fs';

export async function launchIDE(ideConfig, file, line, column, options = {}) {
  const binaryPath = findBinary(ideConfig.binary, ideConfig.macApp);

  if (!binaryPath) {
    logger.help(ideConfig.name, ideConfig.installUrl);
    return;
  }

  let args = ['--new-window'];
  
  if (!file || file === '.') {
    args.push(path.resolve('.'));
  } else {
    const absolutePath = path.resolve(file);
    if (line) {
      args.push('-g', `${absolutePath}:${line}${column ? ':' + column : ''}`);
    } else {
      args.push(absolutePath);
    }
  }

  if (options.prompt && ideConfig.promptFlag) {
    args.push(ideConfig.promptFlag, options.prompt);
  }

  try {
    logger.premium(`Jumping into ${ideConfig.name}...`);
    
    saveState({ ide: ideConfig.key, file, line, column });

    if (isMacApp(binaryPath)) {
      logger.info(`Using 'open' for ${binaryPath}`);
      await execa('open', ['-n', '-a', binaryPath, '--args', ...args]);
    } else {
      logger.info(`Spawning binary: ${binaryPath} with args: ${args.join(' ')}`);
      const out = fs.openSync('./jumperr-debug.log', 'a');
      const err = fs.openSync('./jumperr-debug.log', 'a');
      
      const subprocess = spawn(binaryPath, args, {
        detached: true,
        stdio: ['ignore', out, err]
      });
      subprocess.unref();
    }
    
    logger.success(`Successfully launched ${ideConfig.name}`);
  } catch (error) {
    logger.error(`Failed to launch ${ideConfig.name}: ${error.message}`);
  }
}
