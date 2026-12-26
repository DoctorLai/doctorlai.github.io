---
slug: teaching-kids-day-493-maximum-sum-of-k-numbers-from-front-and-back-of-array-prefix-suffix-sum-algorithm
title: "Maximum Sum of K Numbers from Front and Back of Array (Prefix/Suffix Sum Algorithm)"
description: "How many end-picking choices matter when only the final score counts?"
date: 2022-06-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Prefix sums, Arrays, Suffix sums, Maximum sum]
lesson:
  day: 493
  titleZh: "从数组前后取K个数最大和(前缀后缀和算法)"
  seconds: 800
  youtube: "8YfIqQTzFRQ"
  bilibili: https://www.bilibili.com/video/BV11U4y1Q7aL/
  xigua: https://www.ixigua.com/7114739159243162148
  helloacm: https://helloacm.com/teaching-kids-programming-maximum-sum-of-k-numbers-from-front-and-back-of-array-prefix-suffix-sum-algorithm/
  leetcode: https://leetcode.com/problems/maximum-points-you-can-obtain-from-cards/
  related: [492, 396]
---

How many end-picking choices matter when only the final score counts?

For three picks there are four splits: take zero, one, two or three from the left and the rest from the right. The order of the moves does not change a split's sum.

Start with all three on the right. Each step adds one left card and returns one right card, letting us compare the four totals in constant extra space.

A small list of [prefix and suffix totals](/posts/teaching-kids-day-38-prefix-sum-algorithm-to-compute-the-interval-sums) makes all the choices visible at once. Include the empty choice on each side or the two extreme splits disappear.

```python
from itertools import accumulate
a = [1, 2, 3, 4, 5, 6, 1]
left = list(accumulate(a[:3], initial=0))
right = list(accumulate(a[:-4:-1], initial=0))
print([left[i] + right[3 - i] for i in range(4)])  # [12, 8, 4, 6]
```

Take two cards from `[4, 1, 9, 3]`. The left-only sum is 5, the mixed sum is 7 and the right-only sum is 12. Picking 4 and 9 together would require uncovering 9 first.
