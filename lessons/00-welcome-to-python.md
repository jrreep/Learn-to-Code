---
layout: lesson
title: "Week 0: Welcome to Python"
week: 0
release_date: 2026-12-12
---

**Concept:** Programming languages are tools for giving a computer instructions. The ideas carry across languages, even when the spelling changes.

**By the end, you'll be able to:** explain what Python is, where it's used, and why small details like punctuation and spaces matter.

## What is Python?

Python is a programming language. A programming language is a set of words and symbols that people use to give instructions to a computer. Python was made to be easy to read, so it's a popular first language.

Python is one of the most widely used programming languages in the world. Professionals use it to build websites, analyze data, create games, and control robots. Because so many people use it, you'll find help almost anywhere you look.

## Where you'll use Python

- **PyBricks:** lets you program LEGO hubs in Python. You'll use it for our FLL robot in August.
- **The SPIKE app:** LEGO's coding app. It has block-based coding, and it also has a Python option for the SPIKE Prime hub.

Both of these run the same basic kind of Python you'll learn here, so the skills carry over.

## Where to find help

- **Python's official tutorial** at docs.python.org, written for beginners.
- **PyBricks documentation** at pybricks.com, with examples for every robot command.
- **Your teacher.** Asking questions is part of programming, and everyone gets stuck.

## How Python runs your code

Python is an **interpreted** language. That means a program called the interpreter reads your code one line at a time and carries out each instruction as it goes. If it reaches a line it doesn't understand, it stops and shows an error message.

Python is also **dynamically typed**. A "type" is the kind of thing a value is, like text or a number. In Python, a variable can hold any kind of value, and the value tells Python what type it is:

```python
box = "hello"   # text
print(box)
box = 42        # now a number
print(box)
```

You don't need to label the type ahead of time. Python figures it out from the value.

## Punctuation matters

Python is very picky about symbols. One missing character can stop the whole program.

```python
print("Hello")    # works
print("Hello)     # error: the quotation mark is missing
print("Hello"     # error: the parenthesis is missing
```

Python uses:
- `" "` or `' '` to start and end text
- `( )` around what you give to a command
- `=` to store a value in a variable
- `#` to start a comment, which Python ignores

## Spaces matter too

Spaces around most symbols are optional, and Python ignores them:

```python
print(2+3)
print( 2 + 3 )
```

Both lines print `5`. But spaces inside quotation marks are part of the text, so `"Hi there"` and `"Hithere"` print differently. Later in the course, you'll see that the spaces at the start of a line also matter a lot.

## Try it

1. Print a sentence that says what you hope to build with Python.
2. Find the error: `print("Robots are cool)`. Fix it.
3. Print `10 + 5` in two ways: once with spaces and once without. Do the results match?

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">print("Hello! I am learning Python.")
print("I want to build a robot.")
print(10 + 5)</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Answers</summary>

```python
print("I want to build a robot that can sort LEGO bricks.")
print("Robots are cool")
print(10 + 5)
print(10+5)
```

Both print `15`. The spaces do not change the answer.

</details>
