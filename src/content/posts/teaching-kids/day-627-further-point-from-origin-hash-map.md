---
slug: teaching-kids-day-627-further-point-from-origin-hash-map
title: "Further Point from Origin (Hash Map)"
description: "Which way should a freely chosen step point if the goal is maximum distance from zero?"
date: 2023-08-31
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Number line, Maximum distance, Frequency counting]
lesson:
  day: 627
  titleZh: "离原点最远的点(哈希表)"
  seconds: 548
  youtube: "Q1qRGHE1yhE"
  bilibili: https://www.bilibili.com/video/BV1iH4y1X7PT/
  xigua: https://www.ixigua.com/7277260018741674496
  helloacm: https://helloacm.com/teaching-kids-programming-furthest-point-from-origin-hash-map/
  leetcode: https://leetcode.com/problems/furthest-point-from-origin/
  related: [693, 520, 638]
---

Which way should a freely chosen step point if the goal is maximum distance from zero?

In `L_R_`, [the fixed moves cancel](/posts/teaching-kids-day-290-final-value-of-variable-after-performing-operations-reduce) and the two blanks can both point right or both left for distance two. If the fixed moves already lean left, every blank should reinforce that direction.

The answer is the absolute difference between the fixed counts plus the number of blanks.

Changing every L to R and every R to L reflects the walk about the origin. The final position changes sign, but the greatest achievable distance stays the same.

```python
moves = "LL_R_"
print(abs(moves.count("L") - moves.count("R")) + moves.count("_"))  # 3
```

If the fixed steps leave us two places to the left and there are three blanks, filling them all with L gives distance five. No choice can do better because each blank changes the distance by at most one.
