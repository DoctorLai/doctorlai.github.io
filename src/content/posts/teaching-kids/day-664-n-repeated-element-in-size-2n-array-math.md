---
slug: teaching-kids-day-664-n-repeated-element-in-size-2n-array-math
title: "N-Repeated Element in Size 2N Array (Math)"
description: "Can the sum of the array reveal the value repeated n times?"
date: 2024-02-04
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Arrays, Duplicate detection, Set sums]
lesson:
  day: 664
  titleZh: "大小为2N的数组中的N重复元素(数学)"
  seconds: 309
  youtube: "LFN8WFZqrK8"
  bilibili: https://www.bilibili.com/video/BV1WC41147pz/
  xigua: https://www.ixigua.com/7335041399886676495
  helloacm: https://helloacm.com/teaching-kids-programming-n-repeated-element-in-size-2n-array-math/
  leetcode: https://leetcode.com/problems/n-repeated-element-in-size-2n-array/
  related: [662, 663, 666]
---

Can the sum of the array reveal the value repeated n times?

For `[4, 1, 4, 3, 4, 2]`, the ordinary sum is 18. Adding [each distinct value once](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) gives 10. The difference 8 comes from the two extra copies of 4.

Subtract the sum of the set from the full sum and divide by `n - 1`. It is the extra copies, not all n copies, that remain.

The integer division is exact because the problem guarantees just one repeated value. Test the formula on the smallest allowed case, where there is only one extra copy.

```python
nums = [4, 1, 4, 3, 4, 2]
n = len(nums) // 2
print((sum(nums) - sum(set(nums))) // (n - 1))  # 4
```

If the repeated number is zero, subtracting the two sums gives zero too. That is a valid answer. The promise of exactly one repeated value tells us how to interpret the difference.
