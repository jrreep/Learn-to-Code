---
layout: lesson
title: "Week 10: More Than Two Choices with elif"
week: 10
release_date: 2027-03-02
---

**Concept:** When there are more than two possibilities, Python checks the conditions in order. It runs the first block whose condition is `True`, then skips the rest.

**By the end, you'll be able to:** write an `if`/`elif`/`else` chain and explain why the order of the conditions matters.

## Explain it

`elif` is short for "else if." Use it when you have several choices:

```python
grade = 85

if grade >= 90:
    print("A")
elif grade >= 80:
    print("B")
elif grade >= 70:
    print("C")
else:
    print("Keep trying")
```

Python checks `grade >= 90` first. It's `False`, so it checks `grade >= 80`. That's `True`, so it prints `B` and skips everything else, even though `grade >= 70` is also `True`.

Order matters. If the checks were in the wrong order, the first `True` check would win, even when a more specific one should have matched.

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="12" spellcheck="false">grade = 85

if grade >= 90:
    print("A")
elif grade >= 80:
    print("B")
elif grade >= 70:
    print("C")
else:
    print("Keep trying")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

## Try it

1. Predict the output for `grade = 95`, then `grade = 65`, then `grade = 70`. Run each to check.
2. Move the `grade >= 70` check to the top of the chain and set `grade = 95`. What prints, and why is it wrong?
3. Write an `if`/`elif`/`else` chain for `temperature`. Print `Hot` above 80, `Warm` from 60 to 80, and `Cold` below 60.

<details markdown="1">
<summary>Answers</summary>

```python
grade = 95   # prints A
grade = 65   # prints Keep trying
grade = 70   # prints C

# Question 2: with the check order reversed and grade = 95,
# the first check (grade >= 70) is True, so it prints "C".
# The correct answer "A" never gets a chance to run.

temperature = 72
if temperature > 80:
    print("Hot")
elif temperature >= 60:
    print("Warm")
else:
    print("Cold")
```

</details>
