---
layout: lesson
title: "Week 5: Getting Input from the User"
week: 5
release_date: 2027-01-26
---

**Concept:** A program can ask the user for a value and store it. Input always arrives as text, so you sometimes need to **convert** it to a number before doing math.

**By the end, you'll be able to:** ask questions, convert answers to numbers, and use them in calculations.

## Explain it

`input()` waits for the user to type something and press Enter. The answer is stored as text.

```python
name = input("What is your name? ")
print("Hello, " + name + "!")
```

To do math with the answer, convert it to a whole number with `int()`:

```python
age = int(input("How old are you? "))
print("Next year you will be " + str(age + 1))
```

Notice `str()` changes the number back into text so it can join with other text. This connects to Week 2.

## Try it

1. Ask for the user's favorite color and print a sentence that uses it.
2. Ask for two numbers and print their sum.
3. Ask for the user's birth year and print their age, assuming it's 2026.

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">name = input("What is your name? ")
print("Hello, " + name + "!")

age = int(input("How old are you? "))
print("Next year you will be " + str(age + 1))</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Answers</summary>

```python
color = input("What is your favorite color? ")
print("Wow, " + color + " is a great color!")

first = int(input("First number: "))
second = int(input("Second number: "))
print(first + second)

birth_year = int(input("What year were you born? "))
print("You are " + str(2026 - birth_year) + " years old.")
```

</details>
