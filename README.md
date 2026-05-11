# 🚀 Jumperr

**Jumperr** is a high-performance CLI tool designed for modern engineers who switch between standard IDEs and next-generation Agentic tools. Stop searching for icons—just jump.

## 🤔 Why Jumperr?

- **Low Memory Footprint**: Instead of leaving multiple heavy IDEs running simultaneously and consuming precious RAM, simply use the CLI to launch the one you need, exactly when you need it.
- **Universal & Generic**: Provides a single, unified interface to interact with *all* your IDEs. No need to remember different CLI commands or behaviors for each editor.

## ⚡️ Quick Start

```bash
# Install globally
npm install -g jumperr

# Jump into Cursor
jumperr index.js:10 --cursor

# Jump back to your previous session
jumperr --back
```

## 🛠 Command Reference

| Command / Flag | Action | Example |
| --- | --- | --- |
| `[target]` | Open a file, folder, or GitHub URL | `jumperr src/app.js` |
| `--{ide}` | Specify the target IDE | `jumperr . --antigravity` |
| `--back` | Return to the previous IDE & position | `jumperr --back` |
| `--prompt` | Send an instruction to an Agentic IDE | `jumperr . --cursor --prompt "refactor"` |
| `list` | Check which IDEs are installed | `jumperr list` |
| `alias` | Generate quick shell shortcuts | `jumperr alias` |
| `--help` | Show all options | `jumperr --help` |

## 🧩 Supported IDEs

Current out-of-the-box support for:
- `antigravity` (Antigravity)
- `cursor` (Cursor)
- `windsurf` (Windsurf)
- `vscode` (VS Code)
- `claude` (Claude Dev)
- `kiro` (Kiro)

## 🌟 Advanced Usage

### GitHub URL Integration
Paste a GitHub link directly from your browser to jump to that file in your local IDE:
```bash
jumperr https://github.com/user/repo/blob/main/src/main.js#L42 --cursor
```

### Shell Aliases
Tired of typing `jumperr --cursor`? Run `jumperr alias` and add the output to your `.zshrc`:
```bash
alias jcu='jumperr --cursor'
alias jan='jumperr --antigravity'
```

### Customization
Create a `~/.jumperrrc` file to override paths or add custom IDE configurations.

---
*Built for the next generation of software engineering.*
