---
slug: teaching-kids-day-393-negamax-algorithm-game-theory
title: "NegaMax Algorithm (Game Theory)"
description: "A score of five for one player is a score of minus five for the other."
date: 2022-01-25
tags: [Teaching Kids Programming, Game theory]
lesson:
  day: 393
  titleZh: "博弈游戏论: NegaMax 负最大搜索算法"
  seconds: 1266
  youtube: "xPGuZreeXmM"
  bilibili: https://www.bilibili.com/video/BV1QY411b7vM/
  xigua: https://www.ixigua.com/7057271653100683789
  helloacm: https://helloacm.com/teaching-kids-programming-negamax-algorithm-game-theory/
  practice: https://leetcode.com/problems/predict-the-winner/
---

A score of five for one player is a score of minus five for the other.

In a zero-sum game each recursive call can score a position from the viewpoint of the player about to move. If our two children return 3 and -2 for the opponent, our choices are -3 and 2.

Negate each returned score before taking the maximum. This gives one rule for both turns.

A draw has score zero for either player, which is why negating it does not change the outcome. For a win or a loss, check that swapping the player to move also swaps the sign used by the evaluation function.
