---
slug: teaching-kids-day-376-check-if-all-as-appears-before-all-bs-itertools-groupby
title: "Check if All A's Appears Before All B's (itertools.groupby)"
description: "A run of a's is allowed before a run of b's, but can we ever go back?"
date: 2022-01-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Python, Strings, itertools.groupby, Run lengths]
lesson:
  day: 376
  titleZh: "字符串A在B前算法(itertools.groupby分组)"
  seconds: 740
  youtube: "yhPMPE5-H2c"
  bilibili: https://www.bilibili.com/video/BV1Rr4y1m796/
  xigua: https://www.ixigua.com/7049014370461827621
  helloacm: https://helloacm.com/teaching-kids-programming-check-if-all-as-appears-before-all-bs-itertools-groupby/
  leetcode: https://leetcode.com/problems/check-if-all-as-appears-before-all-bs/
  related: [154, 136]
---

A run of a's is allowed before a run of b's, but can we ever go back?

Group `aaabb` into runs and read just the labels `a, b`. In `aabba`, the run labels are `a, b, a`. That last transition proves a b appeared before an a.

For this two-letter alphabet, [searching for the neighbouring pair `ba`](/posts/teaching-kids-day-250-implement-the-string-find-method-in-python) checks the same rule. Try a string containing only b's.

A word consisting of only one letter cannot contain a b followed by an a. It therefore passes the same test as a word containing both runs in the correct order.

```python
words = ["aaabb", "aabba", "bbbb", "a"]
print(["ba" not in word for word in words])  # [True, False, True, True]
```

For a streaming check, remember whether a b has appeared. An a before that moment is harmless, while the first a afterwards settles the answer immediately. No earlier character needs to be saved.
