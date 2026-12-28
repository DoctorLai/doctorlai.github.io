---
slug: teaching-kids-day-103-dynamic-programming-algorithm-to-count-bits-for-n-integers
title: "Dynamic Programming Algorithm to Count Bits for N Integers"
description: "The bit count for a number can reuse the result for a smaller one."
date: 2021-03-02
updated: 2026-12-28
tags: [Teaching Kids Programming, Dynamic programming, Bit manipulation, Hamming weight, Recurrence relations]
lesson:
  day: 103
  titleZh: "动态规划算法求比特位计数"
  seconds: 1608
  youtube: "ezqDuZ1O6yo"
  bilibili: https://www.bilibili.com/video/BV1454y1h7pG/
  helloacm: https://helloacm.com/teaching-kids-programming-dynamic-programming-algorithm-to-count-bits-for-n-integers/
  practice: https://leetcode.com/problems/counting-bits/
  related: [79, 98, 238]
---

The bit count for a number can reuse the result for a smaller one.

Dropping the [last binary digit](/posts/teaching-kids-day-35-binary-and-decimal-conversion-algorithms) of 13 gives 6. The discarded bit is 1, so the answer for 13 is the answer for 6 plus one.

Start with `count[0] = 0` and fill the table upwards using `count[i // 2] + i % 2`. Even numbers inherit their parent's count unchanged.

Right shifting by one gives the table index we already know. Testing the lowest bit gives the only part still to add.

```python
counts = [0]
for i in range(1, 9):
    counts.append(counts[i >> 1] + (i & 1))
print(counts)  # [0, 1, 1, 2, 1, 2, 2, 3, 1]
```

The counts in positions 8 through 15 repeat those in positions 0 through 7 with one added. The extra one is the leading bit worth 8, while the last three bits run through the same patterns again.
