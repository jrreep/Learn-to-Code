---
layout: lesson
title: "Week 4: Expressions and Operators"
week: 4
release_date: 2027-01-19
---

**Concept:** An **expression** is a combination of values and operators, such as `+` or `*`, that produces a result. Expressions follow an order of operations.

**By the end, you'll be able to:** write expressions that compute the right answer, and use parentheses to control the order.

## Explain it

| Symbol | Meaning | Example | Result |
|---|---|---|---|
| `+` | add | `5 + 3` | `8` |
| `-` | subtract | `5 - 3` | `2` |
| `*` | multiply | `5 * 3` | `15` |
| `/` | divide | `10 / 4` | `2.5` |

Multiplication happens before addition, as in school math. Parentheses go first:

```python
print(2 + 3 * 4)     # 14
print((2 + 3) * 4)   # 20
```

Anything after `#` is a **comment**. Python ignores it. It's a note for people reading the code.

## Try it

1. Print the answer to `48 + 27`.
2. Print how many cookies are left if you start with `36` and eat `7`.
3. Print the answer to `(10 + 5) * 3`. Then print `10 + 5 * 3`. Are they the same? Why not?

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">print(48 + 27)
print(36 - 7)
print((10 + 5) * 3)
print(10 + 5 * 3)</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Answers</summary>

```python
print(48 + 27)          # 75
print(36 - 7)           # 29
print((10 + 5) * 3)     # 45
print(10 + 5 * 3)       # 25, because multiply goes first
```

</details>
