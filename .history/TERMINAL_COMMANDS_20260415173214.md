# 💻 TERMINAL COMMANDS QUICK REFERENCE

## Current Project Status

**Location**: `c:\Users\DELL\Desktop\kittu\`
**Server**: Running on `http://localhost:5175/`
**Status**: ✅ Active and ready

---

## 🚀 Essential Commands

### Start Development Server
```bash
npm run dev
```
- Starts on `http://localhost:5175/`
- Auto-refreshes on file changes
- Shows errors in terminal & browser console

### Build for Production
```bash
npm run build
```
- Creates optimized `dist/` folder
- Minifies code and assets
- Ready for deployment

### Preview Production Build
```bash
npm run preview
```
- Tests production build locally
- Shows how site looks on production server
- Run after `npm run build`

### Stop Development Server
```bash
Ctrl+C
```
- Press Ctrl and C together in terminal
- Stops the running server

---

## 📦 Package Management

### Install Dependencies
```bash
npm install
```
- Only needed after clone or updating package.json
- Installs all packages listed in package.json

### Install New Package
```bash
npm install package-name
```
- Installs a new npm package
- Adds to package.json automatically

### Update All Packages
```bash
npm update
```
- Updates all packages to latest compatible version
- Be careful - may introduce breaking changes

### Check Outdated Packages
```bash
npm outdated
```
- Shows which packages have newer versions
- Use before running npm update

---

## 🔍 Code Quality

### Run Linter
```bash
npm run lint
```
- Checks code for style issues
- Follows ESLint configuration
- Shows warnings and errors

### Check TypeScript
```bash
npx tsc --noEmit
```
- Checks TypeScript without compiling
- Shows type errors
- Good for development

### Format Code (If Prettier installed)
```bash
npx prettier --write .
```
- Formats all code files
- Follows prettier configuration
- Makes code consistent

---

## 🐛 Troubleshooting Commands

### Clear Node Modules & Reinstall
```bash
rm -r node_modules package-lock.json
npm install
```
- Completely fresh install
- Fixes many dependency issues
- Takes a few minutes

### Clear npm Cache
```bash
npm cache clean --force
```
- Clears npm cache
- Good if downloads are corrupted
- Safe to run anytime

### Check Node Version
```bash
node --version
npm --version
```
- Verify Node and npm are installed
- Check versions
- Ensure compatibility

### Find What's Using a Port
```bash
netstat -ano | findstr :5175
```
- Shows process using port 5175
- Helps if port already in use

---

## 📂 File Management

### List Files in Directory
```bash
dir
```
- Shows all files in current directory
- Windows command

### List Files (Linux/Mac style)
```bash
ls -la
```
- Shows all files with details
- Works on all systems

### Change Directory
```bash
cd path/to/directory
cd ..              # Go up one level
cd ~               # Go to home directory
```
- Navigate to different folders

### Print Working Directory
```bash
pwd
```
- Shows current directory path
- Helpful to know where you are

### Create New File
```bash
echo > filename.txt
```
- Creates new empty file
- Or use VS Code editor

### Delete File/Folder
```bash
rm filename.txt
rmdir folder_name
rm -r folder_name  # Delete with contents
```
- Be careful - no undo!

---

## 🌐 Git Commands (If Using Version Control)

### Initialize Git
```bash
git init
```
- Creates .git folder
- Only needed once per project

### Check Git Status
```bash
git status
```
- Shows modified files
- Shows staged files
- Shows untracked files

### Add Files to Staging
```bash
git add .          # Add all files
git add filename   # Add specific file
```
- Prepares files for commit

### Commit Changes
```bash
git commit -m "Description of changes"
```
- Saves files with message
- Local save only

### Push to Remote (GitHub)
```bash
git push origin main
```
- Uploads commits to GitHub
- Requires git remote

### Pull Latest Changes
```bash
git pull origin main
```
- Downloads latest changes
- Merges with local code

---

## 📊 Information Commands

### Check Project Size
```bash
du -sh node_modules
du -sh .
du -sh dist        # After building
```
- Shows folder sizes
- Helpful for understanding storage

### List Ports in Use
```bash
netstat -ano
```
- Shows all network connections
- Helps debug port conflicts

### Check System Info
```bash
node --version
npm --version
npx --version
python --version   # If using Python
```
- Verify installed versions

---

## 🔧 Advanced Commands

### Run Vite with Custom Port
```bash
npm run dev -- --port 3000
```
- Runs on port 3000 instead of 5175
- Useful if port is in use

### Build with Source Maps
```bash
npm run build -- --sourcemap
```
- Includes source maps in build
- Helpful for debugging production

### Preview with Host
```bash
npm run preview -- --host
```
- Allows other devices to access server
- Useful for mobile testing on LAN

### Check Disk Space
```bash
df -h
```
- Shows disk space available
- Good before large builds

### Find Files by Name
```bash
find . -name "mockData.ts"
find . -name "*.tsx"
```
- Searches for files
- * is wildcard

---

## 📝 Often-Used Command Sequences

### Full Rebuild (Clean Install)
```bash
rm -r node_modules package-lock.json
npm install
npm run build
```
- Complete fresh rebuild
- Takes 2-5 minutes

### Development Cycle
```bash
npm run dev       # Start server
# Make changes...
npm run lint      # Check code
npm run build     # Test build
```
- Typical development workflow

### Pre-Deployment Checklist
```bash
npm run lint      # Check code quality
npm run build     # Build for production
npm run preview   # Preview build locally
# Test everything...
# Then deploy dist/ folder
```
- Verify before deploying

---

## 🎯 Command Tips & Tricks

### Run Multiple Commands
```bash
npm run build && npm run preview
```
- Runs second command if first succeeds
- Useful for chaining commands

### Run Command in Background
```bash
npm run dev &
```
- Runs command without blocking terminal
- Use `fg` to bring to foreground

### Suppress Output
```bash
npm run build > /dev/null 2>&1
```
- Hides all output
- Useful in scripts

### Time Command Execution
```bash
time npm run build
```
- Shows how long command took
- Helps optimize

### Copy Command Output
```bash
npm run dev 2>&1 | tee output.log
```
- Saves output to file and shows it
- Useful for debugging

---

## ❌ Commands to AVOID

```
❌ npm install -g packages     (Global install not recommended)
❌ npm audit fix               (May cause breaking changes)
❌ rm -rf /                    (Would delete everything!)
❌ npm publish                 (Unless you own the package)
❌ git push --force            (Unless you know what you're doing)
```

---

## 🆘 If Command Doesn't Work

1. **Check spelling**: Commands are case-sensitive
2. **Are you in right directory?**: Use `pwd` to check
3. **Is Node installed?**: Run `node --version`
4. **Is npm installed?**: Run `npm --version`
5. **Try again**: Sometimes it fails randomly

---

## 📖 Get Help on Any Command

```bash
npm help                       # General npm help
npm help install               # Help on specific command
npm list                       # List all installed packages
npm info package-name          # Info about a package
npx -h                        # Help on npx
node -h                       # Help on node
```

---

## 🚀 QUICK COMMAND GUIDE

| Task | Command |
|------|---------|
| Start dev server | `npm run dev` |
| Build for production | `npm run build` |
| Preview prod build | `npm run preview` |
| Check code quality | `npm run lint` |
| Check types | `npx tsc --noEmit` |
| Install package | `npm install pkg-name` |
| Stop server | `Ctrl+C` |
| View directory | `dir` or `ls` |
| Change directory | `cd path` |
| Check version | `npm --version` |

---

## 💡 Terminal Tips

1. **Use Tab to autocomplete** - Start typing, press Tab
2. **Use Up/Down arrows** - Navigate command history
3. **Ctrl+C** - Stop running command
4. **Ctrl+L** - Clear terminal
5. **Copy paste** - Right-click in terminal for paste

---

## 🎉 YOU'RE READY!

All commands you need are listed here. Bookmark this page for quick reference!

Most important commands:
- `npm run dev` - Start development
- `npm run build` - Create production build
- `npm run lint` - Check code quality

That's it! These 3 commands cover 95% of development needs.

---

**Remember**: If something breaks, just run `npm install` and start over!
