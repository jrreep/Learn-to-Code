# Python Lessons

A website for teaching Python to 4th graders, one concept per week.

## Viewing the site

After GitHub Pages is turned on (Settings > Pages > Deploy from branch > main), the site is at:
`https://jrreep.github.io/Learn-to-Code`

## Adding or editing a lesson

1. Create a file in `lessons/` named with the week number and a short name, such as `07-if-statements.md`.
2. Start the file with this header, changing the values:

```
---
layout: lesson
title: "Week 7: If Statements"
week: 7
---
```

3. Write the lesson using this order:
   - A **Concept** line in bold, explaining the idea in plain words
   - A short goal ("By the end, you'll be able to...")
   - An explanation with small examples in code blocks
   - A **Try it** section with 2 to 3 exercises
   - Answers inside a collapsed block:

```
<details markdown="1">
<summary>Answers</summary>

(answers here)

</details>
```

## Making changes safely

Use a branch and a pull request for every change:

1. Create a branch (for example, `add-week-7`).
2. Make your changes and commit them.
3. Open a pull request and ask a teammate to review it.
4. Merge into `main` once it looks right. The site updates in about a minute.

## Editing without installing anything

You can edit any file in the GitHub website: open the file, click the pencil icon, make changes, and commit to a new branch.

## Local preview (optional)

Editing on GitHub is enough for most changes. To preview on your own computer, install Jekyll and run `bundle exec jekyll serve` from the project folder.

## License

This repository is licensed under the MIT License. See [LICENSE](LICENSE) for the full text.

You may use, copy, modify, and share the lessons and code, including in other classes, as long as the copyright notice is kept. The software is provided without warranty.

Before publishing, replace `[Your Name or School Name]` in `LICENSE` with the copyright holder's name.

## Scheduled release

Each lesson has a `release_date` in its header. The site is rebuilt every Tuesday at 5:00 AM Eastern and on every change to `main`. During the build, any lesson whose `release_date` is later than today is left out of the site, so it stays hidden until its date arrives.

To release a lesson early, change its `release_date` to today's date or earlier and commit. To delay one, move the date later.

Times are Eastern. GitHub's scheduler runs in UTC, so the workflow checks the Eastern clock and proceeds only when it's 5:00 AM there. This handles daylight saving time automatically.

**Setup:** in Settings > Pages, set **Source** to **GitHub Actions** (not "Deploy from a branch").
