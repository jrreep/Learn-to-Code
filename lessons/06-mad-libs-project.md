---
layout: lesson
title: "Week 6: Project - Mad Libs Story"
week: 6
release_date: 2027-02-02
---

**Concepts used:** sequence, text and number types, variables, expressions, and input.

**By the end, you'll be able to:** combine everything from January into one complete program.

## Your mission

Write a short story that the user completes with their own words, like a Mad Libs game. Then print the finished story.

## Steps

1. Ask the user for a name, an animal, a color, a number, and an action word.
2. Store each answer in its own variable.
3. Print a silly story that uses all the variables.
4. Print a welcome line at the start that explains the game.

## Example

```python
print("Welcome to the Mad Libs Story!")

name = input("Name a person: ")
animal = input("Name an animal: ")
color = input("Name a color: ")
number = input("Name a number: ")
action = input("Name an action word ending in -ing: ")

print("One day, " + name + " found a " + color + " " + animal + ".")
print("It could " + action + " " + number + " times in one minute!")
```

## Challenge

Make the story longer. Can you use the number in a calculation, such as doubling it, and print the result?

## Practice in the browser

Edit the code below and press **Run**. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="8" spellcheck="false">print("Welcome to the Mad Libs Story!")

name = input("Name a person: ")
animal = input("Name an animal: ")
color = input("Name a color: ")
number = input("Name a number: ")
action = input("Name an action word ending in -ing: ")

print("One day, " + name + " found a " + color + " " + animal + ".")
print("It could " + action + " " + number + " times in one minute!")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

<details markdown="1">
<summary>Teacher notes</summary>

Look for: variables with clear names, `input()` for each answer, and `print()` lines that join text with `+`. Common mistakes include missing spaces inside quotes (such as `"found a"`) and forgetting `int()` when the number is used in math. Students who finish early can write a second story or add a number check.

</details>
