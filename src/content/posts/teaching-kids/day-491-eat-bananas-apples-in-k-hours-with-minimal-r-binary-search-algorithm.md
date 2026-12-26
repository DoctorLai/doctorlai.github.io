---
slug: teaching-kids-day-491-eat-bananas-apples-in-k-hours-with-minimal-r-binary-search-algorithm
title: "Eat Bananas/Apples in K Hours with Minimal R (Binary Search Algorithm)"
description: "Why does the required time decrease as the eating speed increases?"
date: 2022-06-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Binary search, Minimum speed, Monotone predicates, Ceiling division]
lesson:
  day: 491
  titleZh: "在K小时内用最小R吃香蕉/苹果(二分搜索算法)"
  seconds: 862
  youtube: "6KQR2BZpo5w"
  bilibili: https://www.bilibili.com/video/BV1NS4y1p79M/
  xigua: https://www.ixigua.com/7113151841449607688
  helloacm: https://helloacm.com/teaching-kids-programming-binary-search-algorithm-to-eat-bananas-apples-in-k-hours/
  leetcode: https://leetcode.com/problems/koko-eating-bananas/
  related: [56]
---

Why does the required time decrease as the eating speed increases?

At speed 3, piles of 3, 6, 7 and 11 take 1, 2, 3 and 4 hours. At speed 4 they take 1, 2, 2 and 3. An eight-hour limit therefore makes 4 feasible and 3 too slow.

Round each pile's time up separately. [Binary search](/posts/teaching-kids-day-2-from-linear-search-to-binary-search-algorithm) the first speed whose total fits.

The expression `(pile + speed - 1) // speed` rounds a positive quotient upwards using integers. Check a pile that divides evenly and one that leaves a single item for the last hour.

```python
piles = [3, 6, 7, 11]
def hours(speed):
    return sum((p + speed - 1) // speed for p in piles)


print(hours(3), hours(4))  # 10 8
```

Even a very fast eater needs one hour for each nonempty pile. If there are four piles and exactly four hours, the smallest possible speed is the size of the largest pile.
