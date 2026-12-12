---
layout: lesson
title: "Week 9: Two Choices with else"
week: 9
release_date: 2027-02-23
---

**Concept:** An `if`/`else` gives the program two paths. Exactly one of them runs, depending on whether the condition is `True` or `False`.

**By the end, you'll be able to:** write an `if`/`else` statement and use a boolean variable as a condition.

## Explain it

The `else` block runs when the `if` condition is `False`. It lines up with the `if` and has its own colon.

```python
score = 72

if score >= 70:
    print("You passed!")
else:
    print("Keep practicing.")
```

A variable can hold a boolean, so you can use it directly as a condition:

```python
is_raining = True

if is_raining:
    print("Take an umbrella.")
else:
    print("Leave the umbrella home.")
```

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="10" spellcheck="false">score = 72

if score >= 70:
    print("You passed!")
else:
    print("Keep practicing.")

is_raining = True

if is_raining:
    print("Take an umbrella.")
else:
    print("Leave the umbrella home.")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

## Try it

1. Change `score` to `50`. Predict which message prints, then run to check.
2. Set `is_raining` to `False`. What prints now?
3. Write an `if`/`else` that prints `Open` when `store_open` is `True` and `Closed` when it's `False`.

<details markdown="1">
<summary>Answers</summary>

```python
score = 50
if score >= 70:
    print("You passed!")
else:
    print("Keep practicing.")   # prints this one

is_raining = False
if is_raining:
    print("Take an umbrella.")
else:
    print("Leave the umbrella home.")   # prints this one

store_open = True
if store_open:
    print("Open")
else:
    print("Closed")
```

</details>
