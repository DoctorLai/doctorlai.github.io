---
slug: teaching-kids-day-389-introduction-to-two-players-zero-sum-game-number-halving
title: "Introduction to Two Players Zero-Sum Game (Number Halving)"
description: "A position that gives the opponent no winning reply is worth finding."
date: 2022-01-20
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Zero-sum games, Winning positions, Number halving]
lesson:
  day: 389
  titleZh: "博弈简介: 两个玩家零和游戏(数字减半)"
  seconds: 1438
  youtube: "h0dR71o24sY"
  bilibili: https://www.bilibili.com/video/BV1qP4y1778k/
  xigua: https://www.ixigua.com/7055420380801925662
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-two-players-zero-sum-game-number-halving/
  practice: https://leetcode.com/problems/nim-game/
  related: [390, 391]
---

A position that gives the opponent no winning reply is worth finding.

In the halving game, a move [subtracts one or halves the number](/posts/teaching-kids-day-385-min-number-of-steps-to-reduce-a-number-to-zero-greedy-math-simulation-algorithm-binary), rounding down. Reaching zero wins. From 1 the player wins immediately. From 2 both moves give the opponent 1, so 2 loses.

From 3 we can leave 2. Work out the next few positions by asking whether any move reaches a losing position.

Work [from small positions upwards](/posts/teaching-kids-day-98-introduction-to-dynamic-programming-algorithm). Zero is losing for the player about to move because the previous turn has already finished the game.

```python
win = [False]
for n in range(1, 9):
    win.append(not win[n - 1] or not win[n // 2])
print([n for n in range(1, 9) if not win[n]])  # [2, 6, 8]
```

From 4, halving leaves the losing position 2. From 5, halving also leaves 2. From 6 the choices are 5 and 3, both winning for the next player, so 6 is losing.
