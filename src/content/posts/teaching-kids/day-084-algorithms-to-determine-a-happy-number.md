---
slug: teaching-kids-day-84-algorithms-to-determine-a-happy-number
title: "Algorithms to Determine a Happy Number"
description: "Repeated digit-square sums can end at 1 or get trapped in a loop."
date: 2021-02-11
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Happy numbers, Digit sums, Cycle detection]
lesson:
  day: 84
  titleZh: "快乐数字算法"
  seconds: 957
  youtube: "NsrSkNmmh70"
  bilibili: https://www.bilibili.com/video/BV1NV411q7YG/
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-determine-a-happy-number/
  leetcode: https://leetcode.com/problems/happy-number
  related: [222, 41, 11]
---

Repeated digit-square sums can end at 1 or get trapped in a loop.

For 19 the sequence is `19 → 82 → 68 → 100 → 1`. For 2 it eventually returns to 4. Once we revisit a value, the next step is forced to repeat too.

Keep a [set of seen values](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph). Test for 1 before reporting a cycle, since 1 also maps to itself.

A loop detector need not know the repeating sequence in advance. It can record the first return to a value and leave the set available for inspection.

```python
def happy(n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(c) ** 2 for c in str(n))
    return n == 1


print(happy(19), happy(2))  # True False
```

A three-digit number can produce at most `3 × 9² = 243` in one step. From then on the sequence stays within three digits, so if it never reaches 1 it must eventually repeat.
