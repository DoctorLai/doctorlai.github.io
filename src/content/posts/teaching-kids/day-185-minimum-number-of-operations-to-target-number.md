---
slug: teaching-kids-day-185-minimum-number-of-operations-to-target-number
title: "Minimum Number of Operations to Target Number"
description: "It is easier to undo a doubling when we know the final number."
date: 2021-05-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Reverse search, Doubling, Minimum operations]
lesson:
  day: 185
  titleZh: "最少操作转换到目标数字"
  seconds: 665
  youtube: "J67yIutNs2k"
  bilibili: https://www.bilibili.com/video/BV1dh411v714/
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-number-of-operations-to-target-number/
  practice: https://leetcode.com/problems/broken-calculator/
  related: [386, 385]
---

It is easier to undo a doubling when we know the final number.

Suppose we can double or subtract one. To reach 15 from 4, work backwards: 15 must first become 16 because an odd number cannot be the result of doubling. Halve twice to reach 4.

Reverse the route to get `4 → 8 → 16 → 15`. Once the backward value falls below the start, only increments are useful.

Going backwards, reducing an even number by half avoids two increments that would otherwise be needed to gain one extra unit after halving. The loop finishes when the remaining gap can be closed entirely by increments.

```python
start, end, steps = 4, 15, 0
while end > start:
    end = end + 1 if end % 2 else end // 2
    steps += 1
print(steps + start - end)  # 3
```

If the start is already 10 and the target is 7, three subtractions suffice. A doubling would take us farther away, and subtraction is the only forward move that can reduce the number.
