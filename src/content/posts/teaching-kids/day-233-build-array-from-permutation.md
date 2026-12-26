---
slug: teaching-kids-day-233-build-array-from-permutation
title: "Build Array from Permutation"
description: "A permutation can act as instructions for a second lookup."
date: 2021-07-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Permutations, Index mapping, Function composition]
lesson:
  day: 233
  titleZh: "从排列构建数组"
  seconds: 573
  youtube: "8ZyQnkkAg9k"
  bilibili: https://www.bilibili.com/video/BV1gb4y1k7My/
  helloacm: https://helloacm.com/teaching-kids-programming-build-array-from-permutation/
  leetcode: https://leetcode.com/problems/build-array-from-permutation/
  related: [244, 111]
---

A permutation can act as instructions for a second lookup.

For `[2, 0, 1]`, the value at index 0 sends us to index 2, which holds 1. Repeating for the other positions gives `[1, 2, 0]`.

The rule is `answer[i] = nums[nums[i]]`. Write to a separate list first so an earlier update cannot change a later lookup.

Reading the [permutation](/posts/teaching-kids-day-93-introduction-to-permutation-and-combination) itself supplies the first lookup. In the comprehension below, `j` is already the value found at the current position.

```python
nums = [2, 0, 1]
print([nums[j] for j in nums])  # [1, 2, 0]
```

Take a permutation that swaps two pairs, `[1, 0, 3, 2]`. Following each arrow twice sends us back to the starting position. The result is `[0, 1, 2, 3]` even though no entry started in its own slot.
