---
slug: teaching-kids-day-389-introduction-to-two-players-zero-sum-game-number-halving
title: "Introduction to Two Players Zero-Sum Game (Number Halving)"
description: "A position that gives the opponent no winning reply is worth finding."
date: 2022-01-20
tags: [Teaching Kids Programming, Game theory]
lesson:
  day: 389
  titleZh: "博弈简介: 两个玩家零和游戏(数字减半)"
  seconds: 1438
  youtube: "h0dR71o24sY"
  bilibili: https://www.bilibili.com/video/BV1qP4y1778k/
  xigua: https://www.ixigua.com/7055420380801925662
  helloacm: https://helloacm.com/teaching-kids-programming-introduction-to-two-players-zero-sum-game-number-halving/
  practice: https://leetcode.com/problems/nim-game/
---

A position that gives the opponent no winning reply is worth finding.

In the halving game, a move subtracts one or halves the number, rounding down. Reaching zero wins. From 1 the player wins immediately. From 2 both moves give the opponent 1, so 2 loses.

From 3 we can leave 2. Work out the next few positions by asking whether any move reaches a losing position.
