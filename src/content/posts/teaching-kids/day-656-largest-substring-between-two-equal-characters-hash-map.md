---
slug: teaching-kids-day-656-largest-substring-between-two-equal-characters-hash-map
title: "Largest Substring Between Two Equal Characters (Hash Map)"
description: "How far apart can two copies of the same character be?"
date: 2024-01-03
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Substrings, First occurrence, Index tracking]
lesson:
  day: 656
  titleZh: "两个相等字符之间的最大子串(哈希表)"
  seconds: 648
  youtube: "X-H6UHsvXMk"
  bilibili: https://www.bilibili.com/video/BV1xe411H79C/
  xigua: https://www.ixigua.com/7322905423873638950
  helloacm: https://helloacm.com/teaching-kids-programming-largest-substring-between-two-equal-characters-hash-map/
  leetcode: https://leetcode.com/problems/largest-substring-between-two-equal-characters/
  related: [657, 248]
---

How far apart can two copies of the same character be?

For `abcaad`, the first a is at index 0 and the last at 4. There are three characters strictly between them. Saving the earlier index rather than the most recent one gives the widest gap.

Start the best length at -1. Two adjacent equal letters give a legitimate answer of zero, distinct from [finding no pair](/posts/teaching-kids-day-565-the-find-function-algorithm-for-a-list-tuple-in-python-find-vs-index).

In one pass we can record the earliest index with `setdefault`. A character's first encounter produces a provisional gap of -1, which is also our no-pair result.

```python
first = {}
best = -1
for i, c in enumerate("abcaad"):
    start = first.setdefault(c, i)
    best = max(best, i - start - 1)
print(best)  # 3
```

In `abaca`, the middle a is useful as a right endpoint but should never replace the first a as a left endpoint. The last a encloses three characters with the first and just one with the middle.
