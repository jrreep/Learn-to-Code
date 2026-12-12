---
layout: lesson
title: "Week 1: Instructions Run in Order"
week: 1
release_date: 2026-12-12
---

**Concept:** A program is a list of instructions. The computer follows them in order, one at a time. This is called **sequence**.

**By the end, you'll be able to:** write a short program that prints messages in a specific order.

## Explain it

Python's `print()` instruction shows text on the screen. Put the words inside the parentheses and between quotation marks. Lines run from top to bottom, so the order you write them in is the order they happen.

```python
print("Get up.")
print("Brush your teeth.")
print("Go to school.")
```

Switch two lines and the program does things in a different order. Order matters.

## Try it

1. Print three steps for making a sandwich, in order.
2. Print your name on one line and your favorite food on the next.
3. Predict the output of these lines, then run them to check: `print("B")` then `print("A")`.

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">print("Get the bread.")
print("Add peanut butter.")
print("Close the sandwich.")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Answers</summary>

```python
print("Get the bread.")
print("Add peanut butter.")
print("Close the sandwich.")
print("Your Name")
print("Pizza")
print("B")
print("A")
```

Output: `B` then `A`. Lines run in the order they're written.

</details>
