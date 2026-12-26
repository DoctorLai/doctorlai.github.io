---
slug: teaching-kids-day-426-how-many-solvable-permutations-for-a-3x3-rubiks-cube-math-combinatorics
title: "How Many Solvable Permutations for a 3×3 Rubik's Cube? (Math, Combinatorics)"
description: "Why are some arrangements of a three-by-three cube impossible to reach by turns?"
date: 2022-03-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Combinatorics, Rubik's Cube, Permutations, Parity]
lesson:
  day: 426
  titleZh: "3x3魔方的可解排列数(组合数学)"
  seconds: 534
  youtube: "DRRm9lGRN5g"
  bilibili: https://www.bilibili.com/video/BV1LS4y1U7x7/
  xigua: https://www.ixigua.com/7077289223585268238
  helloacm: https://helloacm.com/teaching-kids-programming-how-many-permutations-for-a-3x3-rubiks-cube-math-combinatorics/
  practice: https://leetcode.com/problems/sliding-puzzle/
  related: [427, 93, 546]
---

Why are some arrangements of a three-by-three cube impossible to reach by turns?

With fixed centres, the eight corners and twelve edges can be ordered separately, but their permutation parities must agree. Only seven corner twists and eleven edge flips can be chosen independently.

That gives `8! × 12! × 3⁷ × 2¹¹ / 2` reachable states. A single flipped edge breaks one of the orientation rules.

Python integers are large enough to evaluate the count exactly. The division by two accounts for the shared parity constraint, so it should appear only once.

```python
from math import factorial
states = factorial(8) * factorial(12) * 3**7 * 2**11 // 2
print(f"{states:,}")  # 43,252,003,274,489,856,000
```

A quarter turn of one face cycles four corners and four edges. Each four-cycle changes parity, so both parities change together. Swapping just two corners while leaving all edges fixed would break that rule.
