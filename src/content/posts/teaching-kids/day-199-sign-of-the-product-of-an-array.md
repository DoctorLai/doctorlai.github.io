---
slug: teaching-kids-day-199-sign-of-the-product-of-an-array
title: "Sign of the Product of an Array"
description: "Can we tell whether a product is negative without multiplying anything?"
date: 2021-06-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Product sign, Parity, Negative numbers]
lesson:
  day: 199
  titleZh: "求数组乘积的符号值"
  seconds: 628
  youtube: "LhdF2G4DvRk"
  bilibili: https://www.bilibili.com/video/BV1ug411G7tq/
  helloacm: https://helloacm.com/teaching-kids-programming-sign-of-the-product-of-an-array/
  practice: https://leetcode.com/problems/sign-of-the-product-of-an-array/
  related: [94, 204]
---

Can we tell whether a product is negative without multiplying anything?

For `[-2, 5, -7, -3]`, three negatives give a negative result. Toggle a sign flag at each negative number and ignore positive magnitudes.

A zero overrides the sign immediately. Try adding one at the end of the list and compare the answer with one based only on the parity of the negative count.

We can stop immediately on zero instead of computing a product that might be enormous. Only the sign changes on a negative item.

```python
def sign(values):
    result = 1
    for x in values:
        if x == 0:
            return 0
        if x < 0:
            result = -result
    return result


print(sign([-2, 5, -7, -3]), sign([-2, 0, -7]))  # -1 0
```

Inserting two copies of `-1` changes the sign twice, so the final answer stays the same. Inserting a single zero overrides all the earlier sign changes.
