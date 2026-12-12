---
layout: lesson
title: "Week 3: Variables Store Values"
week: 3
release_date: 2027-01-12
---

**Concept:** A **variable** is a named box that holds a value. You can read the value, and you can change it later.

**By the end, you'll be able to:** create variables, use them, and update them.

## Explain it

In Python, the `=` sign stores a value in a name. It doesn't mean "equals" the way it does in math.

```python
pet = "dog"
print(pet)

pet = "cat"
print(pet)
```

Variables can hold numbers too:

```python
apples = 5
apples = apples + 2
print(apples)   # 7
```

Good names describe what they hold, use lowercase letters, and use underscores for spaces, like `favorite_color`. Names can't start with a number.

## Try it

1. Create a variable called `color` that holds your favorite color. Print it.
2. Create a variable called `score` set to `0`. Add `10` to it and print the result.
3. Create `first_name` and `last_name`, then print them together with a space between.

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">color = "blue"
print(color)

score = 0
score = score + 10
print(score)</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Answers</summary>

```python
color = "blue"
print(color)

score = 0
score = score + 10
print(score)

first_name = "Alex"
last_name = "Smith"
print(first_name + " " + last_name)
```

</details>
