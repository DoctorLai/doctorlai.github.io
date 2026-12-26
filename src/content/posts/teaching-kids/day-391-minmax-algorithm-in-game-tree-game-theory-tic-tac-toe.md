---
slug: teaching-kids-day-391-minmax-algorithm-in-game-tree-game-theory-tic-tac-toe
title: "MinMax Algorithm in Game Tree (Game Theory, Tic Tac Toe)"
description: "A good move must survive the other player's best reply."
date: 2022-01-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Minimax, Game trees, Tic-tac-toe]
lesson:
  day: 391
  titleZh: "博弈游戏论: Minmax 搜索算法 (井字格游戏 Tic Tac Toe)"
  seconds: 1797
  youtube: "snkmss0BKA8"
  bilibili: https://www.bilibili.com/video/BV1Rm4y1Z7tj/
  xigua: https://www.ixigua.com/7056463982806172196
  helloacm: https://helloacm.com/teaching-kids-programming-minmax-algorithm-in-game-tree-game-theory-tic-tac-toe/
  practice: https://leetcode.com/problems/predict-the-winner/
  related: [392, 393, 502]
---

A good move must survive the other player's best reply.

Imagine a choice between two branches. The opponent can leave us scores 7 or 1 on the first and 4 or 3 on the second. Assuming [the opponent minimises our score](/posts/teaching-kids-day-389-introduction-to-two-players-zero-sum-game-number-halving), the guaranteed results are 1 and 3.

Minimax chooses the second branch. The tempting 7 was never ours to select.

Notice what changes if the opponent helps us rather than plays against us. Choosing the highest possible reply would make the first branch look better, even though the second gives a stronger guarantee.

```python
replies = [[7, 1], [4, 3]]
print(max(min(branch) for branch in replies))  # 3
```

Change only the 7 to 70 in the first branch. The opponent can still choose 1, so our decision stays the same. Raising the 1 to 5 instead would change the guaranteed score enough to reverse the decision.
