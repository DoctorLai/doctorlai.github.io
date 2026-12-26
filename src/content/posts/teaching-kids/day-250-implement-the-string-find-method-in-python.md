---
slug: teaching-kids-day-250-implement-the-string-find-method-in-python
title: "Implement the String Find Method in Python"
description: "Where is the last possible starting point for a substring?"
date: 2021-07-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Substring search, Linear search, Python]
lesson:
  day: 250
  titleZh: "字符串查找字符的线性算法"
  seconds: 343
  youtube: "vKrqJmstPSQ"
  bilibili: https://www.bilibili.com/video/BV1Eo4y1Q7DY/
  helloacm: https://helloacm.com/teaching-kids-programming-implement-the-string-find-method-in-python/
  practice: https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/
  related: [415, 565]
---

Where is the last possible starting point for a substring?

In `banana`, the three-letter pattern `ana` fits at indices 1 and 3. A first-match search returns 1. A loop that misses `len(text) - len(pattern)` would overlook a match at the very end.

Test an empty pattern too. Python's `find` returns zero for that case and -1 for an absent nonempty pattern.

To report [overlapping matches](/posts/teaching-kids-day-341-repeated-k-length-substrings-sliding-window), advance just one character after each starting position. Moving by the whole pattern length would miss the second `ana`.

```python
text, pattern = "banana", "ana"
starts = range(len(text) - len(pattern) + 1)
print([i for i in starts if text.startswith(pattern, i)])  # [1, 3]
```

Try `aaab` with pattern `aab`. The first attempt matches two a's before failing. Starting again at index 1 finds the answer, whereas skipping both matched letters loses it.
