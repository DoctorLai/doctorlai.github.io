---
slug: teaching-kids-day-194-substrings-of-size-three-with-distinct-characters
title: "Substrings of Size Three with Distinct Characters"
description: "How many three-letter windows contain three different characters?"
date: 2021-06-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Sliding window, Substrings, Distinct characters, Fixed-size windows]
lesson:
  day: 194
  titleZh: "具有不同字符的大小为3的子字符串"
  seconds: 574
  youtube: "wdaGDD-wir0"
  bilibili: https://www.bilibili.com/video/BV1XU4y1V7uB/
  helloacm: https://helloacm.com/teaching-kids-programming-substrings-of-size-three-with-distinct-characters/
  leetcode: https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/
  related: [281, 485, 591]
---

How many three-letter windows contain three different characters?

Slide across `abcaab`. The windows `abc` and `bca` qualify; `caa` and `aab` do not. The two successes overlap, so [jumping ahead three places](/posts/teaching-kids-day-341-repeated-k-length-substrings-sliding-window) would miss one.

For a fixed width of three, testing the three pairs is enough. What information would you keep for a much wider window?

A set makes a compact test of one window. There are two fewer starting positions than characters, and a string shorter than three produces no windows.

```python
s = "abcaab"
print([i for i in range(len(s) - 2) if len(set(s[i:i + 3])) == 3])  # [0, 1]
```

For a wider window, store a [count for each letter](/posts/teaching-kids-day-251-implement-the-counter-method-in-python). When the first a leaves `aabc`, the remaining `abc` still contains an a. Only a count that falls to zero should remove a letter from the table.
