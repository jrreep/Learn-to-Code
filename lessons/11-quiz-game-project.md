---
layout: lesson
title: "Week 11: Project - Quiz Game"
week: 11
release_date: 2027-03-09
---

**Concepts used:** input, variables, comparisons, `if`/`elif`/`else`, and counting a score.

**By the end, you'll be able to:** build a quiz that asks questions, checks answers, keeps score, and gives feedback.

## Your mission

Write a three-question quiz. The program asks each question, checks the answer, adds one point for each correct answer, and ends with a message based on the final score.

## Steps

1. Start the score at `0`.
2. For each question, use `input()` to get the answer, then use `if`/`else` to check it. Add one to the score when the answer is correct.
3. At the end, print the score, such as `Your score is 2 out of 3.`
4. Use `if`/`elif`/`else` to print a final message: `Perfect!` for 3 correct, `Nice work!` for 2, and `Keep practicing!` for anything less.

## Practice in the browser

Edit the code below and press **Run**. The browser will ask each question. Use **Reset** to restore the original.

<div class="py-runner">
  <textarea class="py-code" rows="22" spellcheck="false">print("Welcome to the Quiz!")
score = 0

answer = input("Q1: What is 5 + 3? ")
if answer == "8":
    print("Correct!")
    score = score + 1
else:
    print("Not quite. The answer is 8.")

answer = input("Q2: What color is a clear sky? ")
if answer == "blue":
    print("Correct!")
    score = score + 1
else:
    print("Not quite. The answer is blue.")

answer = input("Q3: How many legs does a spider have? ")
if answer == "8":
    print("Correct!")
    score = score + 1
else:
    print("Not quite. The answer is 8.")

print("Your score is " + str(score) + " out of 3.")

if score == 3:
    print("Perfect!")
elif score == 2:
    print("Nice work!")
else:
    print("Keep practicing!")</textarea>
  <div class="py-buttons">
    <button class="py-run" type="button">Run</button>
    <button class="py-reset" type="button">Reset</button>
  </div>
  <pre class="py-output"></pre>
</div>

## Challenge

Add a fourth question that asks for a number, such as `What is 6 times 7?`. Convert the answer with `int()` before comparing it, and change the final messages to match four questions.

<details markdown="1">
<summary>Teacher notes</summary>

Look for: a score that starts at `0` and goes up only on correct answers, `input()` for every question, and a final message chosen with `if`/`elif`/`else`. Common mistakes include forgetting to indent the lines inside an `if`, using `=` instead of `==` in the check, and comparing a text answer with a number without converting it. Students who finish early can add a question of their own or track a high score.

Note that the answer check is exact. Typing `Blue` won't match `blue`. This is a good opening for a discussion about how programs handle small differences in input.

</details>
