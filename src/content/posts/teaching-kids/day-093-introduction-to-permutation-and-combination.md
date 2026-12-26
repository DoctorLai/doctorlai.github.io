---
slug: teaching-kids-day-93-introduction-to-permutation-and-combination
title: "Introduction to Permutation and Combination"
description: "Does swapping two chosen items make a different answer?"
date: 2021-02-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Permutations, Combinations, Factorials]
lesson:
  day: 93
  titleZh: "排列组合算法"
  seconds: 1104
  youtube: "W3bgPG29nKw"
  bilibili: https://www.bilibili.com/video/BV1bZ4y1A7Zq/
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-permutation-and-combination/
  practice: https://leetcode.com/problems/combinations/
  related: [519, 111, 118]
---

Does swapping two chosen items make a different answer?

From A, B and C we can choose two letters in three unordered ways: AB, AC and BC. For a two-letter code the order matters, so BA, CA and CB give three more possibilities.

With three distinct letters in each choice there would be six orders per group. That repeated factor explains the [factorial](/posts/teaching-kids-day-10-two-algorithms-to-compute-inverse-factorials) in the combination formula.

Python makes the difference easy to measure. The letters are distinct here, so each ordering counted by the iterator is also a different spelling.

```python
from itertools import combinations, permutations
print(len(list(combinations("ABC", 2))), len(list(permutations("ABC", 2))))  # 3 6
```

For the combinations exercise, write the chosen numbers in increasing order. Once we have chosen 3, only larger numbers can follow it. This prevents a second copy of the same group in a different order.
