---
slug: teaching-kids-day-666-n-repeated-element-in-size-2n-array-pigeonhole-principle
title: "N-Repeated Element in Size 2N Array (Pigeonhole Principle)"
description: "How far apart can all copies of a value be if it fills half the array?"
date: 2024-02-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Duplicate detection, Pigeonhole principle, Index distance]
lesson:
  day: 666
  titleZh: "大小为2N的数组中的N重复元素(鸽巢原理)"
  seconds: 1102
  youtube: "RWVze1YYgrg"
  bilibili: https://www.bilibili.com/video/BV1a1421f7p9/
  xigua: https://www.ixigua.com/7340034971253506612
  helloacm: https://helloacm.com/teaching-kids-programming-n-repeated-element-in-size-2n-array-pigeonhole-principle/
  leetcode: https://leetcode.com/problems/n-repeated-element-in-size-2n-array/
  related: [664, 663, 662]
---

How far apart can all copies of a value be if it fills half the array?

With three copies in six positions, gaps of at least three would require positions 0, 3 and 6. The last one is outside the array. Some pair must be closer.

For `n > 2`, check neighbours [one and two places apart](/posts/teaching-kids-day-388-duplicate-numbers-of-max-distance-in-array-sliding-window-two-pointer-algorithms). A four-element array can have its only matching pair at opposite ends, so check distance three too.

A search by gap lets us test the exceptional four-element case alongside the usual one. Slicing the second sequence moves it ahead by exactly the chosen distance.

```python
def repeat(nums):
    for gap in (1, 2, 3):
        for a, b in zip(nums, nums[gap:]):
            if a == b:
                return a
    return None


print(repeat([9, 1, 2, 9]), repeat([4, 1, 4, 2, 3, 4]))  # 9 4
```

The smallest span for `n` copies separated by at least three places is `3(n - 1)` index steps. The whole array offers only `2n - 1`. Comparing them explains exactly why the argument starts at `n = 3`.
