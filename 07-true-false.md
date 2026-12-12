---
layout: lesson
title: "Week 7: True or False"
week: 7
release_date: 2027-02-09
---

**Concept:** A **boolean** is a value that is either `True` or `False`. Comparisons ask a question and produce a boolean answer.

**By the end, you'll be able to:** compare values and predict whether the answer is `True` or `False`.

## Explain it

A comparison asks whether a statement is true:

| Operator | Meaning | Example | Result |
|---|---|---|---|
| `==` | equal to | `5 == 5` | `True` |
| `!=` | not equal to | `5 != 3` | `True` |
| `<` | less than | `2 < 9` | `True` |
| `>` | greater than | `2 > 9` | `False` |
| `<=` | less than or equal to | `4 <= 4` | `True` |
| `>=` | greater than or equal to | `4 >= 6` | `False` |

Be careful: one `=` stores a value in a variable, and two `==` compare two values. This is one of the most common mistakes in Python.

```python
score = 10        # store 10 in score
print(score == 10)  # compare: True
```

You can combine two comparisons with `and`. Both parts must be `True` for the whole thing to be `True`:

```python
print(5 > 3 and 2 < 4)   # True
print(5 > 3 and 2 > 4)   # False
```

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">print(5 > 3)
print(2 == 2)
print(10 != 10)
print(7 <= 6)</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

## Try it

1. Predict whether each line prints `True` or `False`, then run them to check: `8 > 12`, `12 == 12`, `3 != 4`.
2. Is 20 between 10 and 30? Write one line using `and` to answer it.
3. Explain in your own words why `=` and `==` do different jobs.

<details markdown="1">
<summary>Answers</summary>

```python
print(8 > 12)            # False
print(12 == 12)          # True
print(3 != 4)            # True
print(10 < 20 and 20 < 30)   # True
```

Answer 3: One `=` stores a value in a name, such as `score = 10`. Two `==` check whether two values are the same, and give `True` or `False`.

</details>
