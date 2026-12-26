---
slug: teaching-kids-day-12-how-to-check-if-two-strings-anagrams
title: "How to Check if Two Strings Anagrams?"
description: "Two words can use the same letters without being anagrams."
date: 2020-12-02
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Anagrams, Strings, Frequency counting]
lesson:
  day: 12
  titleZh: "Anagram字符串判断算法"
  seconds: 732
  youtube: "igunq8f7yGw"
  bilibili: https://www.bilibili.com/video/BV1xp4y1r71c/
  helloacm: https://helloacm.com/teaching-kids-programming-how-to-check-if-two-strings-anagrams/
  leetcode: https://leetcode.com/problems/valid-anagram/
  related: [464, 186, 243]
---

Two words can use the same letters without being anagrams.

The [sets of letters](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) in `abb` and `aab` agree, but their counts do not. Add one for each character in the first word and subtract one for each character in the second. Every balance must finish at zero.

Compare this with sorting the words. What extra work does sorting do when the alphabet contains only a few letters?

Python's `Counter` lets us compare the two [frequency tables](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) directly. Sorting would also decide the question, but it would arrange all the letters into an order we never use.

```python
from collections import Counter
print(Counter("listen") == Counter("silent"))  # True
```

If just one letter occurs too often, the words cannot match. With a table built from the first word, we can stop as soon as a subtraction for the second word would make a count negative.
