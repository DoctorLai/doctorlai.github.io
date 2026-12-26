---
slug: teaching-kids-day-31-backtracking-algorithm-to-solve-n-queen-problem
title: "Backtracking Algorithm to Solve N-queen Problem"
description: "A queen threatens more than its column, but we only need three sets to remember the danger."
date: 2020-12-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, N-Queens, Constraint satisfaction, Sets]
lesson:
  day: 31
  titleZh: "N皇后回溯算法求解"
  seconds: 1410
  youtube: "aFi-B8grleA"
  bilibili: https://www.bilibili.com/video/BV13f4y1e7RW/
  helloacm: https://helloacm.com/teaching-kids-programming-backtracking-algorithm-to-solve-n-queen-problem/
  leetcode: https://leetcode.com/problems/n-queens-ii/
  related: [195, 592, 118]
---

A queen threatens more than its column, but we only need three sets to remember the danger.

Place one queen per row. A square `(r, c)` is unavailable if a previous queen used its column, `r - c` diagonal or `r + c` diagonal.

On a four-by-four board try columns `[1, 3, 0, 2]` in row order. Undo all three marks when retreating so another branch can reuse the squares.

We can check a finished arrangement without drawing the board. Four [distinct entries in each set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) mean that no pair of queens shares that line.

```python
cols = [1, 3, 0, 2]
down = {r - c for r, c in enumerate(cols)}
up = {r + c for r, c in enumerate(cols)}
print(len(set(cols)), len(down), len(up))  # 4 4 4
```

The first queen has four possible columns on a four-by-four board. Reflecting the board swaps columns 0 and 3, and 1 and 2. Counting the solutions starting in the left half and doubling gives the full count.
