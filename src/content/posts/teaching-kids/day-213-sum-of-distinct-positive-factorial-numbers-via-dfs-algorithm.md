---
slug: teaching-kids-day-213-sum-of-distinct-positive-factorial-numbers-via-dfs-algorithm
title: "Sum of Distinct Positive Factorial Numbers via DFS Algorithm"
description: "A take-or-skip tree makes the distinctness rule explicit."
date: 2021-06-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Factorials, Subset sum, Depth-first search]
lesson:
  day: 213
  titleZh: "不同正阶乘数之和的递归深度优先解法"
  seconds: 1197
  youtube: "NLJ6X6VLxHs"
  bilibili: https://www.bilibili.com/video/BV1EU4y1G791/
  helloacm: https://helloacm.com/teaching-kids-programming-sum-of-distinct-positive-factorial-numbers-via-depth-first-search-algorithm/
  practice: https://leetcode.com/problems/partition-equal-subset-sum/
  related: [212, 359]
---

A take-or-skip tree makes the distinctness rule explicit.

For target 9 try the available factorials 6, 2 and 1. Including 6 leaves a search for 3 among the smaller values. Skipping 6 leaves only 3 available in total, so that path cannot work.

Advance the candidate index in both branches. A remainder of zero ends the search successfully.

The two branches can share the same stopping tests. Check for zero before testing whether there are candidates left, or a solution that uses the final candidate will be rejected.

```python
def possible(n, choices):
    if n == 0:
        return True
    if not choices or n < 0:
        return False
    x, *rest = choices
    return possible(n - x, rest) or possible(n, rest)


print(possible(9, [6, 2, 1]), possible(4, [6, 2, 1]))  # True False
```

For a fixed target, reaching the same remaining sum with the same unused factorials gives the same subproblem. Remembering that pair of values is enough to [reuse an answer](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python).
