---
slug: teaching-kids-day-395-rearrange-array-elements-by-sign-two-pointer-algorithm
title: "Rearrange Array Elements by Sign (Two Pointer Algorithm)"
description: "Positive and negative numbers can take turns without changing order within either group."
date: 2022-01-29
tags: [Teaching Kids Programming, Two pointers]
lesson:
  day: 395
  titleZh: "按符号重新排列数组元素(双指针算法)"
  seconds: 1028
  youtube: "IQ-uHZTsqF4"
  bilibili: https://www.bilibili.com/video/BV1Lr4y1Y7hu/
  xigua: https://www.ixigua.com/7058748077410091550
  helloacm: https://helloacm.com/teaching-kids-programming-rearrange-array-elements-by-sign-two-pointer-algorithm/
  leetcode: https://leetcode.com/problems/rearrange-array-elements-by-sign/
---

Positive and negative numbers can take turns without changing order within either group.

For `[3, 1, -2, -5, 2, -4]`, write positives into positions 0, 2 and 4 and negatives into 1, 3 and 5. The result is `[3, -2, 1, -5, 2, -4]`.

Advance each write position by two. The equal group sizes guarantee that neither pointer runs out of slots early.

Python's extended slices can show the same placement rule. The two right-hand lists retain the input order because neither is sorted.

```python
a = [3, 1, -2, -5, 2, -4]
out = [0] * len(a)
out[::2] = [x for x in a if x > 0]
out[1::2] = [x for x in a if x < 0]
print(out)  # [3, -2, 1, -5, 2, -4]
```
