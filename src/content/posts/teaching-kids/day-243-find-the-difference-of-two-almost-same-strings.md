---
slug: teaching-kids-day-243-find-the-difference-of-two-almost-same-strings
title: "Find the Difference of Two Almost Same Strings"
description: "How can we find an extra letter when the original letters have been shuffled?"
date: 2021-07-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Strings, Frequency counting, Extra character]
lesson:
  day: 243
  titleZh: "找出两个几乎相同的字符串的差异"
  seconds: 1086
  youtube: "eWPGSVaBUbk"
  bilibili: https://www.bilibili.com/video/BV1ZM4y1K7Bc/
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-difference-of-two-almost-same-strings/
  leetcode: https://leetcode.com/problems/find-the-difference/
  related: [12, 169, 83]
---

How can we find an extra letter when the original letters have been shuffled?

Compare `abb` with `baba`. A set sees the same two letters in both strings, but a count reveals one extra a. Subtract the original frequencies from the new ones to find it.

If exactly one character was added, combining all [character codes](/posts/teaching-kids-day-72-introduction-to-ascii) with XOR cancels the matched copies as well.

Subtracting [counters](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) works even when the extra letter already appeared in the original. This version also shows how many copies were added.

```python
from collections import Counter
extra = Counter("baba") - Counter("abb")
print(dict(extra))  # {'a': 1}
```

Another check is to add the character codes of each word and subtract the smaller total. Every shared copy cancels. This identifies a single extra letter only because the input promises exactly one addition.
