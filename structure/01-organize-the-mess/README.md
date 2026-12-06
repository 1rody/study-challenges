# Structure 01 · Organize the mess 🟢

**Track:** structure · **Time:** ~25 min
**You practice:** naming, grouping files, `.gitignore`.

## Context

A small Java school project was committed like this:

```
Trabalho Final/
├── Main.java
├── Main.class
├── aluno.java
├── Aluno copy.java
├── Professor.java
├── professor.class
├── TurmaService.java
├── notas antigas.txt
├── .idea/
│   └── workspace.xml
├── out/
│   └── production/Main.class
└── trabalho.iml
```

## Task

In `solution/ANSWER.md`, write:

1. **The new tree**, using a code block like the one above. Use:
   - a root folder name in `kebab-case` (no spaces);
   - a `src/` folder with `entities/` and `services/` inside;
   - class files in `PascalCase` (the file name must match the class name).
2. **The list of files to delete**, and one line on **why** for each.
3. **The `.gitignore`** for this project.
4. **Three rules** you will follow from now on, one line each.

## Done when

- [ ] No compiled files, IDE files or duplicates in the new tree
- [ ] Every name follows the same convention
- [ ] You can explain why `aluno.java` breaks if the class inside is `Aluno`

## Bonus

Look at your `ucsal` repo and list the 3 changes that would make the biggest difference.
