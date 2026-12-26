---
slug: teaching-kids-day-423-words-that-can-be-typed-using-a-single-keyboard-row-hash-set
title: "Words That Can Be Typed using a Single Keyboard Row (Hash Set)"
description: "Can a whole word be typed without leaving one keyboard row?"
date: 2022-03-13
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Keyboard rows, Hash sets, Strings]
lesson:
  day: 423
  titleZh: "使用单个键盘行敲入的单词(哈希集)"
  seconds: 679
  youtube: "tH-DJ2y_1qg"
  bilibili: https://www.bilibili.com/video/BV1Wa411b7qz/
  xigua: https://www.ixigua.com/7074626771911442957
  helloacm: https://helloacm.com/teaching-kids-programming-words-that-can-be-typed-using-a-single-keyboard-row-hash-set/
  leetcode: https://leetcode.com/problems/keyboard-row/
  related: [242, 323]
---

Can a whole word be typed without leaving one keyboard row?

Store the letters of each row in a set. The lowercase letters of `Tree` all belong to the top row, whereas `Train` also needs letters from other rows.

Test whether the word's [letter set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) is a subset of any row. A repeated letter should make no difference to that decision.

A word that uses one row should pass at least one subset test. This also accepts repeated letters and words beginning with a capital.

```python
rows = [set(s) for s in ("qwertyuiop", "asdfghjkl", "zxcvbnm")]
words = ["Tree", "Train", "Alaska"]
accepted = [w for w in words if any(set(w.lower()) <= row for row in rows)]
print(accepted)  # ['Tree', 'Alaska']
```

Look up the row of the first letter, then check every remaining letter against that one row. On `type` they all belong to the top row. Appending an s gives a failure on the last check.
