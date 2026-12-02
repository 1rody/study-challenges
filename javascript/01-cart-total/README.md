# 01 · Cart total 🟢

**Track:** JavaScript · **Time:** ~25 min
**You practice:** functions, arrays, objects, `for...of` or `reduce`, formatting money.

## Context

A small coffee shop needs to show the cart total on its site, with prices in Brazilian reais (`R$ 12,50`, not `12.5`).

## Starting data

Copy this into `solution/index.js`:

```js
const cart = [
  { name: "Espresso", price: 6.5, quantity: 2 },
  { name: "Cappuccino", price: 12, quantity: 1 },
  { name: "Pão de queijo", price: 4.25, quantity: 3 },
];
```

## Tasks

1. **`formatBRL(value)`**: receives a number and returns a string in reais.
   `formatBRL(6.5)` → `"R$ 6,50"`
2. **`itemTotal(item)`**: returns `price * quantity` for one item.
3. **`cartTotal(cart)`**: returns the sum of every item total.
4. Print the receipt:

```
2x Espresso ........ R$ 13,00
1x Cappuccino ...... R$ 12,00
3x Pão de queijo ... R$ 12,75
TOTAL: R$ 37,75
```

(The dots don't need to line up perfectly.)

## Rules

- Each task is its own function. No logic loose outside functions, except the final print.
- Do not change the `cart` array.
- No libraries.

## Hint

Look up `Intl.NumberFormat` with `"pt-BR"` and `currency: "BRL"`. Note: it may print a special space between `R$` and the number. That is fine.

## Done when

- [ ] `bun run solution/index.js` prints the receipt above
- [ ] An empty cart prints `TOTAL: R$ 0,00` without crashing
- [ ] Function and variable names are in English and spelled correctly

## Bonus

Add `discount(total, percent)` and print a line with 10% off.
