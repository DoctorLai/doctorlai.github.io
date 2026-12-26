---
slug: teaching-kids-day-657-largest-substring-between-two-equal-characters-brute-force-find-index
title: "Largest Substring Between Two Equal Characters (Brute Force, Find/Index)"
description: "What is the most useful partner for a character near the start of a string?"
date: 2024-01-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Strings, Substrings, Last occurrence, Brute force]
lesson:
  day: 657
  titleZh: "两个相等字符之间的最大子串(穷举/查找索引)"
  seconds: 536
  youtube: "NXoE19A0N6Q"
  bilibili: https://www.bilibili.com/video/BV1Pk4y1X7TD/
  xigua: https://www.ixigua.com/7324481518351417867
  helloacm: https://helloacm.com/teaching-kids-programming-largest-substring-between-two-equal-characters-brute-force-find-index/
  leetcode: https://leetcode.com/problems/largest-substring-between-two-equal-characters/
  related: [656, 250]
---

What is the most useful partner for a character near the start of a string?

For each index, find the last occurrence of that character. In `cbzxyc`, the outer c's enclose four characters. Searching for an earlier partner could only reduce the length.

Repeated `rfind` calls make a straightforward reference solution. Compare it with storing the first and last positions in one pass.

For a small alphabet, we can search [once per distinct character](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) instead of once per index. Subtracting one excludes the two matching endpoints from the measured length.

```python
s = "cbzxyc"
print(max((s.rfind(c) - s.find(c) - 1 for c in set(s)), default=-1))  # 4
```

An adjacent pair such as `aa` encloses an empty substring, whose length is zero. A word with no matching pair gives `-1`. Testing both cases catches an initial best length of zero.
