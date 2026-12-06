# Docs 01 · README rewrite 🟢

**Track:** docs · **Time:** ~30 min
**You practice:** writing a README a stranger can understand in 30 seconds.

## Context

This is a README written in a hurry. It has typos, template leftovers and no structure. Nobody visiting the repo understands what the project is or how to run it.

```md
# my project
Welcome to my project build with the best technologies!
an simple app that help people make his linktree, made with nextjs, lucide icons and modern clean stacks.

## Getting Started
First, run the development server:
npm run dev
# or
yarn dev
# or
pnpm dev

Learn more about Next.js at nextjs.org
```

## Task

Rewrite it in `solution/README.md`, **in English**, with these sections in this order:

1. **Title + one sentence** saying what the project does and for whom.
2. **Screenshot** (use a placeholder: `![screenshot](docs/screenshot.png)`).
3. **Features**: 3 bullets, each starting with a verb.
4. **Tech stack**: a short list.
5. **Getting started**: install and run, with the **one** package manager the project uses (pick `bun`).
6. **Status**: active, paused or archived, and one line on what comes next.

## Rules

- No "best technologies", "modern", "clean" or other words that say nothing.
- No template leftovers.
- Zero typos. Read it out loud before committing.
- Max 40 lines.

## Done when

- [ ] Someone who never saw the project knows what it is after reading the first 2 lines
- [ ] The commands in "Getting started" are copy-pasteable
- [ ] No typos

## Bonus

Apply the same structure to the real README of one of your public repos.
