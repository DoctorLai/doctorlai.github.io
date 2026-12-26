---
slug: teaching-kids-day-94-compute-the-max-product-of-3-numbers-in-the-array
title: "Compute the Max Product of 3 Numbers in the Array"
description: "The three largest numbers need not give the largest product."
date: 2021-02-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Maximum product, Negative numbers, Extrema]
lesson:
  day: 94
  titleZh: "数组中最大三数的乘积"
  seconds: 433
  youtube: "4_Q7HG-yaVw"
  bilibili: https://www.bilibili.com/video/BV1Qf4y1z7YT/
  helloacm: https://helloacm.com/teaching-kids-programming-compute-the-max-product-of-3-numbers-in-the-array/
  practice: https://leetcode.com/problems/maximum-product-of-three-numbers/
  related: [204, 199]
---

The three largest numbers need not give the largest product.

In `[-10, -9, 1, 2, 3]`, multiplying the three largest gives 6. Using the two most negative values with 3 gives 270.

After sorting, compare those two candidates. If all numbers are negative, which candidate makes the product closest to zero?

For an all-negative list we want the product closest to zero. Including zero in the input gives another useful test, since it can beat every negative product.

```python
def best(nums):
    a = sorted(nums)
    return max(a[0] * a[1] * a[-1], a[-3] * a[-2] * a[-1])


print(best([-9, -5, -3, -2]), best([-9, -5, -3, 0]))  # -30 0
```

A full sort is optional. Keep the three largest and the [two smallest values](/posts/teaching-kids-day-597-algorithms-to-find-two-smallest-numbers-buy-two-chocolates-heap-sorting-linear-scan) seen so far, including repeated values. When the scan ends, those five slots contain everything needed for the two products.
