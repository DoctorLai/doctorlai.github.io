---
slug: teaching-kids-day-394-alpha-beta-pruning-algorithm-on-negamax-game-theory
title: "Alpha Beta Pruning Algorithm on NegaMax (Game Theory)"
description: "What happens to a search window when the player changes?"
date: 2022-01-27
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Negamax, Alpha-beta pruning, Search bounds]
lesson:
  day: 394
  titleZh: "博弈游戏论: 基于NegaMax负最大搜索的Alpha Beta剪枝算法"
  seconds: 1194
  youtube: "sE2UwPRQSvI"
  bilibili: https://www.bilibili.com/video/BV1er4y1a7FE/
  xigua: https://www.ixigua.com/i7058035403219010061
  helloacm: https://helloacm.com/teaching-kids-programming-alpha-beta-pruning-algorithm-on-negamax-game-theory/
  practice: https://leetcode.com/problems/predict-the-winner/
  related: [392, 393, 391]
---

What happens to a search window when the player changes?

Suppose the useful scores for the current player lie between 2 and 7. From the opponent's viewpoint those endpoints become -2 and -7. Reorder them to obtain the window from -7 to -2.

A negamax call therefore passes `-beta, -alpha` to its child. Negating without swapping would give the child an inverted interval.

Write both endpoints on a number line and reflect them across zero. The point that used to be farther right now lies farther left. Reflect a second time to check that the original window is restored.

```python
alpha, beta = 2, 7
child = (-beta, -alpha)
print(child, (-child[1], -child[0]))  # (-7, -2) (2, 7)
```

Suppose a move improves the lower bound from 2 to 4, with the upper bound still 7. The next child now receives `(-7, -4)`. The narrowed interval lets it discard replies that cannot change our choice.
