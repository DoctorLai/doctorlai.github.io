---
slug: teaching-kids-day-392-alpha-beta-pruning-algorithm-game-theory
title: "Alpha-Beta Pruning Algorithm (Game Theory)"
description: "When can we stop inspecting replies without changing a minimax decision?"
date: 2022-01-24
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Alpha-beta pruning, Minimax, Game trees]
lesson:
  day: 392
  titleZh: "博弈游戏论: Alpha Beta 剪枝搜索算法"
  seconds: 1533
  youtube: "Ua74yhwAHSQ"
  bilibili: https://www.bilibili.com/video/BV1534y1q7DE/
  xigua: https://www.ixigua.com/7056906743263166990
  helloacm: https://helloacm.com/teaching-kids-programming-alpha-beta-pruning-algorithm-game-theory/
  practice: https://leetcode.com/problems/predict-the-winner/
  related: [394, 391, 393]
---

When can we stop inspecting replies without changing a minimax decision?

Suppose we already have a move guaranteeing 5. In a different branch the opponent can choose a reply worth 3 to us. Even if every unexamined reply is worth 100, the opponent can still hold us to at most 3.

That branch cannot improve our decision. Try changing the order of the replies and count the leaves visited.

Suppose the reply worth 3 comes last instead of first. We get the same final move but save no work on that branch. Move ordering affects how quickly the bound becomes useful, not the score of a fully searched position.

Write the unexamined outcomes on face-down cards. As soon as the opponent has shown a reply below our guaranteed score, turning over another card can only give them another choice. It cannot take the bad reply away.
