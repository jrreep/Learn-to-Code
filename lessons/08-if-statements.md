---
layout: lesson
title: "Week 8: Making Decisions with if"
week: 8
release_date: 2027-02-16
---

**Concept:** A **conditional** runs a block of code only when a condition is `True`. Otherwise, the program skips that block.

**By the end, you'll be able to:** write an `if` statement and predict when its code runs.

## Explain it

An `if` statement has three parts: the word `if`, a condition that is `True` or `False`, and a colon `:` at the end of the line. The code that runs when the condition is `True` goes on the next lines, indented by four spaces.

```python
temperature = 85

if temperature > 80:
    print("It is hot today!")

print("Have a great day.")
```

The line `print("Have a great day.")` is not indented, so it always runs. The indented line runs only when the condition is `True`.

Indentation is part of the code in Python. If the indentation is wrong, the program won't run. Remember the Week 0 lesson about spaces and punctuation: this is where they matter most.

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">temperature = 85

if temperature > 80:
    print("It is hot today!")

print("Have a great day.")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

## Try it

1. Change `temperature` to `60`. Predict what prints, then run it to check.
2. Write an `if` statement that prints `Bring a jacket!` when `temperature` is less than `50`.
3. Write an `if` statement that prints `Great job!` when `score` is at least `90`. Start with `score = 95`.

<details markdown="1">
<summary>Answers</summary>

```python
temperature = 60
if temperature > 80:
    print("It is hot today!")
print("Have a great day.")
# Only "Have a great day." prints.

if temperature < 50:
    print("Bring a jacket!")

score = 95
if score >= 90:
    print("Great job!")
```

</details>
