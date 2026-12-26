---
slug: teaching-kids-day-580-k-items-with-the-maximum-sum
title: "K Items With the Maximum Sum"
description: "If the available values are 1, 0 and -1, which k items give the greatest sum?"
date: 2023-03-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Top K, Maximum sum, Frequency counting]
lesson:
  day: 580
  titleZh: "取K项求最大总和"
  seconds: 866
  youtube: "Pszd9P_i5fo"
  bilibili: https://www.bilibili.com/video/BV1wm4y1B77C/
  xigua: https://www.ixigua.com/7218575723169219087
  helloacm: https://helloacm.com/teaching-kids-programming-k-items-with-the-maximum-sum/
  leetcode: https://leetcode.com/problems/k-items-with-the-maximum-sum/
  related: [357, 493]
---

If the available values are 1, 0 and -1, which k items give the greatest sum?

With two ones, three zeroes and four negative ones, taking four items gives `1 + 1 + 0 + 0 = 2`. Taking seven forces two negatives and reduces the sum to zero.

Use the supplies in descending value order. Remember that the requirement is exactly k picks, not up to k.

After taking all the available ones and zeroes, each remaining slot costs exactly one point. The compact version below assumes the supply contains at least k items.

```python
def score(ones, zeros, k):
    return min(k, ones) - max(0, k - ones - zeros)


print(score(2, 3, 4), score(2, 3, 7))  # 2 0
```

Suppose we have two ones, one zero and plenty of negative ones. The best totals for choosing two, three and four items are 2, 2 and 1. The total can fall because the number of choices is fixed.
