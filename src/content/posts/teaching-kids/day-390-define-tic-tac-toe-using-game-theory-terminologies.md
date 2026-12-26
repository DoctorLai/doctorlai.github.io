---
slug: teaching-kids-day-390-define-tic-tac-toe-using-game-theory-terminologies
title: "Define Tic Tac Toe using Game Theory Terminologies"
description: "What information describes a turn of tic-tac-toe completely?"
date: 2022-01-22
updated: 2026-12-26
tags: [Teaching Kids Programming, Game theory, Tic-tac-toe, Game states, Legal moves]
lesson:
  day: 390
  titleZh: "博弈游戏论: 定义井字格游戏 Tic Tac Toe"
  seconds: 1109
  youtube: "egDQ2TO65Dg"
  bilibili: https://www.bilibili.com/video/BV1Cm4y1U7Ga/
  xigua: https://www.ixigua.com/7056081996518261256
  helloacm: https://helloacm.com/teaching-kids-programming-define-tic-tac-toe-using-game-theory-terminologies/
  practice: https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/
  related: [391, 389]
---

What information describes a turn of tic-tac-toe completely?

Use a three-by-three board with 1 for one player, -1 for the other and zero for an empty square. A row, column or diagonal summing to 3 or -3 signals a win.

The state also needs the player to move. If no winning line exists and there are no empty squares, the outcome is a draw.

A board has three rows, three columns and two diagonals to check. Testing all eight lines catches a completed diagonal even when no row or column has three matching marks.

After a move in the top middle square, only its row and column can contain a new winning line. A move in the centre can affect four lines because it belongs to [both diagonals](/posts/teaching-kids-day-246-square-matrix-diagonal-sum) as well.
