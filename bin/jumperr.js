#!/usr/bin/env node

import { Command } from 'commander';
import { IDES } from '../src/config.js';
import { launchIDE } from '../src/launcher.js';
import { logger } from '../src/utils/logger.js';
import { getLastState } from '../src/state.js';
import { parseGitHubUrl } from '../src/utils/url-parser.js';
import chalk from 'chalk';

const program = new Command();

program
  .name('jumperr')
  .description('The ultimate context-aware IDE jumper.')
  .version('1.1.0')
  .argument('[target]', 'File, Directory, or GitHub URL to open')
  .option('-l, --line <number>', 'Line number')
  .option('-c, --column <number>', 'Column number')
  .option('-p, --prompt <text>', 'Pass a prompt to the agentic IDE')
  .option('--back', 'Jump back to the previous IDE session');

// Dynamically add IDE flags
Object.entries(IDES).forEach(([key, ide]) => {
  program.option(`--${key}`, `Open in ${ide.name}`);
});

program
  .command('list')
  .description('List installations')
  .action(async () => {
    const { findBinary } = await import('../src/utils/path-finder.js');
    console.log(chalk.bold('\nIDE Status:\n'));
    for (const [key, ide] of Object.entries(IDES)) {
      const path = findBinary(ide.binary, ide.macApp);
      const status = path ? chalk.green('✓') : chalk.red('✗');
      console.log(`  ${status} ${chalk.cyan(key.padEnd(15))} ${ide.name}`);
    }
    console.log();
  });

program
  .command('alias')
  .description('Generate shell aliases for quick jumping')
  .action(() => {
    console.log(chalk.bold('\nAdd these to your .zshrc or .bashrc:\n'));
    Object.keys(IDES).forEach(key => {
      const alias = `j${key[0]}${key[1] || ''}`;
      console.log(chalk.cyan(`alias ${alias}='jumperr --${key}'`));
    });
    console.log(chalk.dim('\nExample: jc index.js (Jumps to Cursor)'));
    console.log();
  });

program.action(async (target, options) => {
  if (options.back) {
    const lastState = getLastState();
    if (lastState && IDES[lastState.ide]) {
      logger.info('Jumping back to last session...');
      await launchIDE(IDES[lastState.ide], lastState.file, lastState.line, lastState.column);
      return;
    } else {
      logger.error('No previous session found.');
      return;
    }
  }

  // Find which IDE flag was set
  const selectedIDEKey = Object.keys(IDES).find(key => options[key]);

  if (!selectedIDEKey) {
    logger.warn('Specify an IDE flag (e.g., --cursor). Use --help for details.');
    return;
  }

  const ideConfig = { ...IDES[selectedIDEKey], key: selectedIDEKey };
  
  let filePath = target || '.';
  let line = options.line;
  let column = options.column;

  // Handle GitHub URLs
  if (target && target.startsWith('http')) {
    const parsed = parseGitHubUrl(target);
    if (parsed) {
      filePath = parsed.filePath;
      line = parsed.line || line;
      logger.success('Detected GitHub URL');
    }
  }

  // Handle file:line:column syntax
  if (target && target.includes(':') && !target.startsWith('http')) {
    const parts = target.split(':');
    filePath = parts[0];
    line = parts[1] || line;
    column = parts[2] || column;
  }

  await launchIDE(ideConfig, filePath, line, column, { prompt: options.prompt });
});

program.parse();
