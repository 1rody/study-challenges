# 03 · Product search 🟢

**Track:** JavaScript · **Time:** ~35 min
**You practice:** `filter`, `find`, `map`, `includes`, `toLowerCase`, `sort`.

> Autocomplete **off**. Everything you need is in the **Toolbox** below.

## Context

The coffee shop menu now has a search box. You write the logic behind it: search by name, filter by category, find one product and list the cheapest first.

## Starting data

Copy this into `solution/index.js`:

```js
const products = [
  { id: 1, name: "Espresso", category: "coffee", price: 6.5, available: true },
  { id: 2, name: "Iced Latte", category: "coffee", price: 14, available: true },
  { id: 3, name: "Pão de queijo", category: "snack", price: 4.25, available: false },
  { id: 4, name: "Brownie", category: "snack", price: 9, available: true },
  { id: 5, name: "Orange Juice", category: "drink", price: 8, available: true },
  { id: 6, name: "Mocha", category: "coffee", price: 12, available: false },
];
```

## Toolbox

Each tool with a tiny example that has **nothing to do** with the challenge. Your job is to figure out how to combine them.

### `array.filter(fn)`: keep only some items

Runs `fn` on each item. Keeps the item if `fn` returns `true`. Returns a **new array** (the original does not change).

```js
const ages = [12, 20, 15, 30];
const adults = ages.filter((age) => age >= 18);
// adults -> [20, 30]
```

### `array.find(fn)`: get the first match

Like `filter`, but returns **one item** (the first that matches), not an array. If nothing matches, returns `undefined`.

```js
const users = [{ id: 7, name: "Lia" }, { id: 9, name: "Rui" }];
const user = users.find((u) => u.id === 9);
// user -> { id: 9, name: "Rui" }
users.find((u) => u.id === 99); // -> undefined
```

### `array.map(fn)`: transform every item

Returns a new array with the **same size**, where each item is what `fn` returned.

```js
const prices = [10, 20];
const doubled = prices.map((p) => p * 2);
// doubled -> [20, 40]

const cities = [{ name: "Salvador" }, { name: "Recife" }];
const names = cities.map((c) => c.name);
// names -> ["Salvador", "Recife"]
```

### `string.toLowerCase()`: everything in small letters

```js
"HeLLo".toLowerCase(); // -> "hello"
```

Useful so that `"MOCHA"`, `"mocha"` and `"Mocha"` count as the same search.

### `string.includes(text)`: does it contain this?

Returns `true` or `false`. It is **case sensitive**.

```js
"Salvador".includes("vad"); // -> true
"Salvador".includes("VAD"); // -> false  (that's why toLowerCase exists)
```

### `[...array].sort((a, b) => a.x - b.x)`: order by a number

`sort` **changes the original array**. To avoid that, copy it first with `[...array]` (spread).

`a.x - b.x` sorts from smallest to biggest. `b.x - a.x` sorts from biggest to smallest.

```js
const scores = [{ v: 30 }, { v: 10 }, { v: 20 }];
const ordered = [...scores].sort((a, b) => a.v - b.v);
// ordered -> [{ v: 10 }, { v: 20 }, { v: 30 }]
// scores is still [30, 10, 20]
```

### `===`: strict equal

Always use `===` to compare (not `==`). `"5" == 5` is `true`, `"5" === 5` is `false`.

## Tasks

1. **`searchByName(products, text)`**: returns the products whose name contains `text`, **ignoring upper/lower case**.
   `searchByName(products, "LATTE")` → only the Iced Latte.
2. **`byCategory(products, category)`**: returns the products of that category that are **available**.
   `byCategory(products, "coffee")` → Espresso and Iced Latte (Mocha is not available).
3. **`findById(products, id)`**: returns one product, or the text `"Product not found"` if it does not exist.
4. **`cheapestFirst(products)`**: returns a copy ordered by price, cheapest first. The original must not change.
5. **`menuLines(products)`**: returns an array of strings like `"Espresso - R$ 6,50"`. Reuse `formatBRL` from challenge 01.

At the end, print the result of each one with `console.log`.

## Rules

- No `for` loops in this challenge. Only the array methods from the Toolbox.
- Every function returns something. None of them prints by itself.
- Do not change `products`.

## Done when

- [ ] `searchByName(products, "o")` returns 4 products (check which ones)
- [ ] `findById(products, 99)` returns `"Product not found"`
- [ ] After `cheapestFirst`, `products[0]` is still the Espresso
- [ ] `bun run solution/index.js` runs with no red errors

## Bonus

Write `search(products, text, category)` that combines tasks 1 and 2: search by name **inside** one category, only available items, cheapest first. Hint: methods can be chained, like `array.filter(...).filter(...)`.
