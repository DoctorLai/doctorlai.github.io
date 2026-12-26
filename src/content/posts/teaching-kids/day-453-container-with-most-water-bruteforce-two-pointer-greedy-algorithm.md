---
slug: teaching-kids-day-453-container-with-most-water-bruteforce-two-pointer-greedy-algorithm
title: "Container With Most Water (Bruteforce, Two Pointer/Greedy Algorithm)"
description: "Which wall can we safely discard when searching for the largest container?"
date: 2022-04-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Two pointers, Container With Most Water, Greedy algorithms, Area optimization]
lesson:
  day: 453
  titleZh: "装水最多的容器(暴力穷举和双指针/贪心算法)"
  seconds: 969
  youtube: "bkmbUAR0CvQ"
  bilibili: https://www.bilibili.com/video/BV1cR4y1K7UB/
  xigua: https://www.ixigua.com/7089744224907854373
  helloacm: https://helloacm.com/teaching-kids-programming-container-with-most-water-two-pointer-algorithm/
  leetcode: https://leetcode.com/problems/container-with-most-water/
  related: [294, 183]
---

Which wall can we safely discard when searching for the largest container?

For walls of heights 2 and 7 separated by five units, the area is 10. Keeping the height-2 wall and moving the other inward reduces the width without raising the water limit.

Move the shorter wall instead. Starting at the outermost positions makes this argument eliminate a whole group of pairs at each step.

Use a short input to check the [two-pointer result](/posts/teaching-kids-day-123-two-sum-algorithm-when-array-is-sorted) against all pairs. The width is the difference of indices, so neighbouring walls are one unit apart.

```python
from itertools import combinations
h = [2, 1, 5, 4]
pairs = combinations(range(len(h)), 2)
print(max((j - i) * min(h[i], h[j]) for i, j in pairs))  # 6
```

Equal-height walls let us discard either end after recording their area. Using either one with a nearer wall would lose width and could never raise the water above that same height.
