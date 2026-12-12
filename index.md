---
layout: default
license: MIT
title: Home
---

<h1>Learn Python</h1>

<p>Each week introduces one idea. Work through the lessons in order.</p>

{% assign lessons = site.pages | where_exp: "p", "p.path contains 'lessons/'" | sort: "week" %}
<ol class="lesson-list" start="0">
{% for lesson in lessons %}
  <li value="{{ lesson.week }}">
    <a href="{{ site.baseurl }}{{ lesson.url }}">{{ lesson.title }}</a>
  </li>
{% endfor %}
</ol>
