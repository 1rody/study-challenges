# study-challenges

> **Training repository.** Short coding challenges I solve to practice fundamentals and learn new tools. This is study code, not a product.

## What this is

A place to train on purpose instead of only building projects. It covers code **and** the engineering around it: documentation, folder structure and data modeling. Each challenge is a small, focused exercise with a clear goal, and every solution is written by me, by hand.

The goal is simple: **get better at programming logic, state and testing**, and go from the basics into more advanced JavaScript, TypeScript, Next.js, Java and Python.

## Who does what

| | Role |
|---|---|
| **Me (Rody)** | Solve each challenge on my own, push the solution, fix what the review points out. |
| **Claude (AI tutor)** | Picks the next challenge based on my level, writes the prompt, and reviews my solution. **Claude does not write the solutions.** |

The AI is used as a teacher, not as a code generator. If a solution in this repo exists, I wrote it.

## How a challenge works

1. A folder is created with a `README.md`: the prompt, a **Toolbox** with the language features to use (each with a small example), the rules and a "done when" checklist.
2. I write my code in the `solution/` folder inside it.
3. I commit with a message like `javascript/01: solve cart total`.
4. The solution gets reviewed. Fixes go in a new commit, so the history shows the improvement.

**Rhythm:** one challenge every other day, 20 to 40 minutes each.
**Levels:** 🟢 light · 🟡 medium · 🔴 hard. Everything starts at 🟢.

## Tracks

| Folder | Topic | Status |
|---|---|---|
| [`javascript/`](javascript) | Plain JS: functions, arrays, objects, strings | 🟢 In progress |
| [`typescript/`](typescript) | Types, unions, generics | Next |
| [`nextjs/`](nextjs) | App Router basics: routes, layouts, server vs client | Next |
| [`java/`](java) | OOP, exceptions, collections, then Spring Boot | Planned |
| [`python/`](python) | Basics, then small scripts | Planned |
| [`docs/`](docs) | READMEs, comments, ADRs, commit messages | 🟢 In progress |
| [`structure/`](structure) | Folders, naming, `.gitignore` | 🟢 In progress |
| [`data-modeling/`](data-modeling) | Entities, fields, types, relationships | 🟢 In progress |

## Challenges

| # | Challenge | Track | Level | Status |
|---|---|---|---|---|
| 01 | [Cart total](javascript/01-cart-total) | JavaScript | 🟢 | In review |
| 02 | [Class report](javascript/02-class-report) | JavaScript | 🟢 | In review |
| 03 | [Product search](javascript/03-product-search) | JavaScript | 🟢 | To do |
| 01 | [README rewrite](docs/01-readme-rewrite) | Docs | 🟢 | To do |
| 01 | [Organize the mess](structure/01-organize-the-mess) | Structure | 🟢 | To do |
| 01 | [Coffee shop orders](data-modeling/01-coffee-shop-orders) | Data modeling | 🟢 | To do |

## Running

- **JavaScript / TypeScript:** `bun run solution/index.js` (or `index.ts`) inside the challenge folder.
- **Next.js:** each Next challenge has its own setup steps in its README.
- **Java:** `javac *.java && java Main` inside `solution/`.
- **Docs, structure, data modeling:** the answer is a Markdown file in `solution/`. Nothing to run.
