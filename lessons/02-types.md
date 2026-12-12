---
layout: lesson
title: "Week 2: Values Have Types"
week: 2
release_date: 2027-01-05
---

**Concept:** Every value has a **type**, such as text (a string) or a whole number (an integer). The type decides what you can do with the value.

**By the end, you'll be able to:** tell text from numbers and predict what happens when you combine them.

## Explain it

Text is written in quotation marks. Numbers are written without them. Python treats them differently:

```python
print(5 + 3)      # 8, because both are numbers
print("5" + "3")  # 53, because both are text, so they join
```

You can't add text and a number directly:

```python
print("I am " + 10)   # error: can't join text and a number
```

Fix it by changing the number into text first:

```python
print("I am " + str(10))   # I am 10
```

## Try it

1. For each value, say whether it's text or a number: `7`, `"seven"`, `"7"`, `7.5`.
2. Print the result of `4 + 4`, then print the result of `"4" + "4"`. Explain the difference.
3. Print `I have 3 pets` by joining text with a number.

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">print(4 + 4)
print("4" + "4")
print("I have " + str(3) + " pets")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Answers</summary>

```python
print(4 + 4)          # 8
print("4" + "4")      # 44
print("I have " + str(3) + " pets")
```

`7` and `7.5` are numbers. `"seven"` and `"7"` are text, because the quotation marks make them text, even though `"7"` looks like a number.

</details>
