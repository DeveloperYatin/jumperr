import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';

export function findBinary(name, macAppPath) {
  // 1. Check if it's in the PATH
  try {
    const whichPath = execSync(`which ${name}`, { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
    if (whichPath) return whichPath;
  } catch (e) {
    // Not in PATH
  }

  // 2. Check standard macOS Application paths if provided
  if (process.platform === 'darwin' && macAppPath) {
    const searchPaths = [
      path.join('/Applications', macAppPath),
      path.join(process.env.HOME, 'Applications', macAppPath)
    ];

    for (const appPath of searchPaths) {
      if (fs.existsSync(appPath)) {
        // Try to find the CLI binary inside the app bundle
        // Most VS Code forks follow this structure:
        const cliName = name || macAppPath.replace('.app', '').toLowerCase();
        const internalBinary = path.join(appPath, 'Contents/Resources/app/bin', cliName);
        
        if (fs.existsSync(internalBinary)) {
          return internalBinary;
        }
        return appPath; // Fallback to the .app itself
      }
    }
  }

  return null;
}

export function isMacApp(pathStr) {
  return pathStr.endsWith('.app');
}
