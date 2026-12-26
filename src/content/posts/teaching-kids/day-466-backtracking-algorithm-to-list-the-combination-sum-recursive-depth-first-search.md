---
slug: teaching-kids-day-466-backtracking-algorithm-to-list-the-combination-sum-recursive-depth-first-search
title: "Backtracking Algorithm to List the Combination Sum (Recursive Depth First Search)"
description: "Which three different digits from 1 through 9 add to 7?"
date: 2022-05-10
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Combination Sum, Depth-first search, Distinct digits]
lesson:
  day: 466
  titleZh: "求组合数列表的回溯算法(递归深度优先算法+剪枝)"
  seconds: 1017
  youtube: "vbnnWHpTNqA"
  bilibili: https://www.bilibili.com/video/BV17Z4y1a7UU/
  xigua: https://www.ixigua.com/7096589084386296334
  helloacm: https://helloacm.com/teaching-kids-programming-backtracking-algorithm-to-list-the-combination-sum-recursive-depth-first-search/
  leetcode: https://leetcode.com/problems/combination-sum-iii/
  related: [467, 482, 151]
---

Which three different digits from 1 through 9 add to 7?

Choosing 1 leaves two digits totalling 6. The pair 2 and 4 works; 3 and 3 violates the distinctness rule. With no 1, the smallest possible total is `2 + 3 + 4 = 9`.

Pass a strictly increasing lower bound to each [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes). That avoids repeated digits and [rearrangements of the same solution](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations).

Python's combination iterator supplies a compact check on the search. Since the candidates are already distinct and ordered, there is no need to remove duplicate permutations afterwards.

```python
from itertools import combinations
choices = combinations(range(1, 10), 3)
print([c for c in choices if sum(c) == 7])  # [(1, 2, 4)]
```

The smallest sum of three distinct positive digits is `1 + 2 + 3 = 6`. The largest is `7 + 8 + 9 = 24`. A target outside that interval can be rejected before the first recursive call.
