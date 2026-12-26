---
slug: teaching-kids-day-623-count-pairs-whose-sum-is-less-than-target-two-pointer-algorithm
title: "Count Pairs Whose Sum is Less than Target (Two Pointer Algorithm)"
description: "A sorted pair below the threshold tells us about many smaller pairs too."
date: 2023-08-21
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Pair counting, Sorting, Pair sums]
lesson:
  day: 623
  titleZh: "数数组中两数和小于目标值的数对(双指针算法)"
  seconds: 722
  youtube: "ZytX-tHhjFM"
  bilibili: https://www.bilibili.com/video/BV1Gp4y1E7t7/
  xigua: https://www.ixigua.com/7270475957357445687
  helloacm: https://helloacm.com/teaching-kids-programming-count-pairs-whose-sum-is-less-than-target-two-pointer-algorithm/
  leetcode: https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/
  related: [171, 182, 165]
---

A sorted pair below the threshold tells us about many smaller pairs too.

Sort `[-1, 1, 2, 3]` and use target 3. The two ends total 2, so -1 works with every other entry. Count three pairs at once and [advance the left pointer](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted).

The remaining smallest pair totals exactly 3. The condition is strict, so those remaining pairs contribute nothing.

If the smallest and largest available values already add to the target, the largest cannot work with any other available value. Moving just the right pointer preserves every possible smaller pair.

```python
a, target = [-1, 1, 2, 3], 3
i, j, total = 0, len(a) - 1, 0
while i < j:
    if a[i] + a[j] < target:
        total += j - i
        i += 1
    else:
        j -= 1
print(total)  # 3
```

Equal values still occupy different positions. For `[1, 1, 1]` with target 3, the first 1 contributes two pairs and the second contributes one. [Converting the list to a set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) would lose all three.
