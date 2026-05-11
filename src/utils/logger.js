import chalk from 'chalk';

export const logger = {
  info: (msg) => console.log(chalk.blue('ℹ ') + msg),
  success: (msg) => console.log(chalk.green('✔ ') + msg),
  warn: (msg) => console.log(chalk.yellow('⚠ ') + msg),
  error: (msg) => {
    console.log(chalk.red('✖ ') + chalk.bold.red('Error: ') + msg);
  },
  premium: (msg) => {
    console.log(chalk.magenta('✧ ') + chalk.italic.magenta(msg));
  },
  help: (ide, installUrl) => {
    console.log('\n' + chalk.bgRed.white.bold(' ACTION REQUIRED '));
    console.log(chalk.red(`We couldn't find ${chalk.bold(ide)} on your system.`));
    console.log(`\nTo fix this:`);
    console.log(`${chalk.dim('1.')} Ensure ${ide} is installed.`);
    console.log(`${chalk.dim('2.')} Export the path to its CLI in your shell config (e.g., .zshrc or .bashrc).`);
    if (installUrl) {
      console.log(`${chalk.dim('3.')} Download it here: ${chalk.underline.cyan(installUrl)}`);
    }
    console.log('\n');
  }
};
