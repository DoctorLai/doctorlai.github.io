---
slug: teaching-kids-day-212-sum-of-distinct-positive-factorial-numbers
title: "Sum of Distinct Positive Factorial Numbers"
description: "Which factorial should we try first when each positive factorial may be used only once?"
date: 2021-06-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Factorials, Subset sum, Distinct terms]
lesson:
  day: 212
  titleZh: "不同正阶乘数之和"
  seconds: 995
  youtube: "XHKuC8U93Cs"
  bilibili: https://www.bilibili.com/video/BV14B4y1M7kG/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-distinct-positive-factorial-numbers/
  practice: https://leetcode.com/problems/check-if-number-is-a-sum-of-powers-of-three/
  related: [213, 10]
---

Which factorial should we try first when each positive factorial may be used only once?

To build 32, take `4! = 24`, leaving 8. Then `3!` and `2!` finish the sum. Taking 24 is forced because all smaller positive factorials together give only 9.

Try 4. After taking 2 and 1 there is still a remainder, and a second copy of 1 is not allowed.

We can stop generating factorials once the next one exceeds the target. The reverse scan below never uses the same factorial twice.

```python
from math import factorial
left = 32
for i in range(4, 0, -1):
    if factorial(i) <= left:
        left -= factorial(i)
print(left == 0)  # True
```

The same choice works for distinct [powers of three](/posts/teaching-kids-day-74-algorithms-to-check-integer-power-of-three). The smaller powers below 27 add up to only [`1 + 3 + 9 = 13`](/posts/teaching-kids-day-422-sum-of-geometric-progression-math-proof-and-python-function). A target of 28 therefore forces 27, leaving 1.
