---
slug: teaching-kids-day-59-re-implement-the-zip-and-zip-longest-function-in-python
title: "Re-implement the zip and zip_longest Function in Python"
description: "What should happen when two iterators have different lengths?"
date: 2021-01-17
updated: 2026-12-28
tags: [Teaching Kids Programming, Python, Iterators, zip, zip_longest]
lesson:
  day: 59
  titleZh: "Python中zip和zip_longest的实现"
  seconds: 880
  youtube: "cfkE5X-o1WY"
  bilibili: https://www.bilibili.com/video/BV17T4y1K7oR/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-and-re-implement-the-zip-and-zip_longest-function-in-python/
  practice: https://leetcode.com/problems/merge-strings-alternately/
  related: [60, 278, 679]
---

What should happen when two iterators have different lengths?

Pair `[1, 2, 3]` with `['a']`. Ordinary `zip` stops after `(1, 'a')`. The longest version must keep taking numbers and fill the missing letters until both iterators finish.

Use a private sentinel for exhaustion. If `None` is a legitimate item, treating it as the end marker would lose a pair.

Here the first pair contains a real `None`; only the later pairs need a substitute. Making the fill value visible helps check which iterator actually ran out.

```python
from itertools import zip_longest
pairs = zip_longest([1, 2, 3], [None], fillvalue="-")
print(list(pairs))  # [(1, None), (2, '-'), (3, '-')]
```

Alternating the letters of `abc` and `XY` should give `aXbYc`. Using an empty string as the fill value keeps the final c without adding an extra visible character.
