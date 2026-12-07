# 02 · Class report 🟢

**Track:** JavaScript · **Time:** ~30 min
**You practice:** `if / else if / else`, arrays inside objects, averages, finding the biggest value.

> **Turn autocomplete off** (Copilot, Supermaven, Codeium, AI suggestions) before starting. Plain editor suggestions for variable names are fine.

## Context

A teacher wants a quick report of the class: each student's average and whether they passed.

## Starting data

Copy this into `solution/index.js`:

```js
const students = [
  { name: "Ana", grades: [8, 7.5, 9] },
  { name: "Beto", grades: [5, 6, 4.5] },
  { name: "Caio", grades: [3, 4, 2] },
];
```

## Tasks

1. **`average(grades)`**: receives an array of numbers and returns the average.
   `average([8, 7.5, 9])` → `8.166...`
2. **`status(avg)`**: receives an average and returns a string:
   - `"Approved"` if it is **7 or more**
   - `"Recovery"` if it is **5 or more** (and less than 7)
   - `"Failed"` if it is **less than 5**
3. **`bestStudent(students)`**: returns the **name** of the student with the highest average.
4. Print the report:

```
Ana   | average 8.2 | Approved
Beto  | average 5.2 | Recovery
Caio  | average 3.0 | Failed
Best student: Ana
```

## Rules

- Each task is its own function.
- `status` uses `if / else if / else`. Think about the **order** of the checks.
- Show the average with **one decimal place**. Look up `toFixed`.
- Do not change the `students` array.

## Done when

- [ ] `bun run solution/index.js` prints the report above
- [ ] A student with an average of exactly `7` shows `Approved`, and exactly `5` shows `Recovery`
- [ ] `average([])` does not return `NaN` (decide what makes sense and write a comment explaining it)

## Bonus

Print how many students are in each status: `Approved: 1 | Recovery: 1 | `Failed: 1`.
