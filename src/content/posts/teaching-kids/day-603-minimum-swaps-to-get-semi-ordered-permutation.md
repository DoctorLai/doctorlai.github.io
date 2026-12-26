---
slug: teaching-kids-day-603-minimum-swaps-to-get-semi-ordered-permutation
title: "Minimum Swaps to Get Semi-Ordered Permutation"
description: "What is the cheapest way to put 1 first and the largest value last using adjacent swaps?"
date: 2023-06-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Permutations, Adjacent swaps, Extrema]
lesson:
  day: 603
  titleZh: "获得半有序排列的最小交换算法"
  seconds: 725
  youtube: "OZFXgS26Epo"
  bilibili: https://www.bilibili.com/video/BV1bk4y1M7wk/
  xigua: https://www.ixigua.com/7246085367836148259
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-swaps-to-get-semi-ordered-permutation/
  leetcode: https://leetcode.com/problems/semi-ordered-permutation/
  related: [346]
---

What is the cheapest way to put 1 first and the largest value last using adjacent swaps?

For `[2, 4, 3, 1]`, moving 1 left costs three swaps. Moving 4 right appears to cost two more, but it already moved one place when 1 passed it.

Add the original distances to the two ends and subtract one if the largest element began to the left of 1.

Moving 1 first shifts the largest value one position to the right only when that value was originally on its left. Python lets us subtract the truth value of that comparison directly.

```python
a = [2, 4, 3, 1]
left, right = a.index(1), a.index(len(a))
print(left + len(a) - 1 - right - (right < left))  # 4
```

Try the smallest [reversed permutation](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination), `[2, 1]`. Each number appears one step from its destination, but one swap moves them both. This is the smallest example where [adding the distances overcounts](/posts/teaching-kids-day-588-sum-the-multiples-in-a-range-using-venn-diagram-math-and-bruteforce-algorithm).
