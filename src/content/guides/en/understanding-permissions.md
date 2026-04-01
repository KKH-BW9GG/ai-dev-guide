---
title: "Understanding AI Tool Permissions"
description: "What to look for when AI coding tools ask for your permission before running commands or modifying files"
lang: en
tags: ["Beginner", "Security"]
order: 6
publishedAt: "2026-04-02"
---

## Why Does AI Ask for Permission?

AI coding tools create files, edit code, and run commands on your computer. If they did everything without asking, that would be dangerous. So before important operations, they ask: "Can I do this?"

This isn't the AI being hesitant — it's a **safety mechanism**.

## Basic Permission Patterns

### File Creation & Editing

```
AI wants to create src/components/Button.tsx
[Allow] [Deny]
```

What to check:
- **File path** — Is it being created in the right folder?
- **File name** — Will it overwrite an existing file?
- **Changes** — If a diff is shown, review what's being changed

### Command Execution

```
AI wants to run the following command:
npm install react-router-dom
[Allow] [Deny]
```

What to check:
- **What the command does** — Installing a package? Deleting files?
- **Scope of impact** — Just this project? Or the whole system?

## Command Risk Reference

When AI tries to run these commands, here's how much attention they deserve.

### Safe to Allow

| Command | What it does |
|---------|-------------|
| `npm install package-name` | Adds a package |
| `npm run dev` | Starts the dev server |
| `npm run build` | Builds the app |
| `npx create-xxx` | Scaffolds a new project |
| `git status` | Checks change status (read-only) |
| `git diff` | Shows differences (read-only) |
| `ls`, `cat`, `pwd` | Views files (read-only) |

### Worth a Quick Check

| Command | Why |
|---------|-----|
| `git commit` | Check what's being committed |
| `git push` | Sends to remote. Harder to undo |
| `npm install -g xxx` | Installs system-wide |
| `chmod` | Changes file permissions |

### Think Twice

| Command | Risk |
|---------|------|
| `rm -rf` | Permanently deletes files/folders. No recovery |
| `git reset --hard` | Discards all uncommitted changes |
| `git push --force` | Overwrites remote history. Especially dangerous in teams |
| `curl xxx \| sh` | Downloads and immediately runs a script from the internet |
| `sudo xxx` | Runs with admin privileges. Can modify system files |

## What to Do When You're Unsure

### 1. Ask the AI

If a permission dialog doesn't make sense, deny it and ask:

```
What were you trying to do just now? Why is it necessary?
```

AI will happily explain.

### 2. Search the Command

If you don't recognize a command, search it on Google. You'll find explanations quickly.

### 3. When in Doubt, Deny

Denying won't break anything. The AI will either suggest an alternative approach or explain why the operation is needed.

## Permission Mode Settings

Claude Code lets you configure permission levels.

| Mode | Behavior |
|------|----------|
| Confirmation mode (default) | Asks before every important operation |
| Auto-allow mode | Auto-allows reads, asks for writes |

As a beginner, **stick with confirmation mode**. It's also great training for understanding what's happening under the hood.

## Principles to Remember

1. **Read operations are generally safe** — viewing files, checking status
2. **Write operations deserve a review** — check the diff for file changes
3. **Delete and execute operations need caution** — especially irreversible ones
4. **Asking "why?" is the right move** — "Why do you need this?" is a valid question
5. **Denying is always OK** — AI will find another way

## Next Steps

- [AI Isn't Magic — What It Can't Do](/en/guides/ai-limitations/) — Setting the right expectations
- [Writing a CLAUDE.md](/en/guides/claude-md/) — Teaching AI your project's rules
