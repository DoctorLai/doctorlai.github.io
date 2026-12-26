---
slug: teaching-kids-day-300-one-way-jump-game-via-backtracking-dp-and-greedy-algorithm
title: "One-way Jump Game via Backtracking - DP and Greedy Algorithm"
description: "How much of a jump game do we need to remember to decide whether the end is reachable?"
date: 2021-10-05
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Jump Game, Dynamic programming, Backtracking]
lesson:
  day: 300
  titleZh: "单向跳跃游戏的几种解法: 回溯+两种动态规划+贪心算法"
  seconds: 1961
  youtube: "h8uBnfg2c7s"
  bilibili: https://www.bilibili.com/video/BV18341117dS
  xigua: https://www.ixigua.com/7016023170880799263
  helloacm: https://helloacm.com/teaching-kids-programming-one-way-jump-game-via-backtracking-dp-and-greedy-algorithm/
  justyy: https://justyy.com/archives/45834
  practice: https://leetcode.com/problems/jump-game/
  related: [15, 16]
---

How much of a jump game do we need to remember to decide whether the end is reachable?

For `[2, 3, 1, 1, 4]`, the first jump reaches indices through 2. From reachable index 1 the frontier extends to 4. We never need the exact route.

[Backtracking](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations) explores individual jumps and [dynamic programming](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm) records reachable positions. The greedy version stores just the furthest one, since every shorter jump is allowed.

For `[3, 2, 1, 0, 4]` the frontier stops at index 3. We must test whether the next position is reachable before letting its value extend the frontier.

```python
def reachable(a):
    far = 0
    for i, jump in enumerate(a):
        if i > far:
            return False
        far = max(far, i + jump)
    return True


print(reachable([2, 3, 1, 1, 4]), reachable([3, 2, 1, 0, 4]))  # True False
```

A position that promises a shorter jump than the current record can still be reachable. In `[2, 0, 1, 0]` we can skip the first zero, land on index 2 and reach the end.
