# Data modeling 01 · Coffee shop orders 🟢

**Track:** data-modeling · **Time:** ~35 min
**You practice:** entities, fields, types, 1-to-many relationships.

## Context

A coffee shop wants to stop writing orders on paper. Before any code, the data needs a shape.

What the owner said:

> "A customer has a name and a phone. A customer can make many orders. Each order has a date and a status (open, paid, cancelled). An order has one or more products, and each one has a quantity. A product has a name, a price and a category (coffee, snack, drink)."

## Task

In `solution/MODEL.md`:

1. **List the entities** (the "things"). Hint: there are 4, and one of them is not obvious.
2. **For each entity, a table** with field, type and a note:

   | Field | Type | Note |
   |---|---|---|
   | id | integer | unique |
   | ... | ... | ... |

3. **The relationships** in plain words. For example: "one Customer has many Orders".
4. **A diagram** in [Mermaid](https://mermaid.js.org/syntax/entityRelationshipDiagram.html) (`erDiagram`). GitHub draws it on its own.

## Questions to answer at the end

- Why should the **price be saved inside the order item** too, and not only read from the product?
- Why is money **not** a good fit for a decimal number like `6.5` in many languages? What do people use instead?

## Done when

- [ ] Every sentence the owner said maps to a field or a relationship
- [ ] Every field has a type
- [ ] The Mermaid diagram renders on GitHub

## Bonus

Write the same model as TypeScript `type`s in `solution/model.ts`.
