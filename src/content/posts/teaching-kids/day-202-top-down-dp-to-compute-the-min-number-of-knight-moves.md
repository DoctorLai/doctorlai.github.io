---
slug: teaching-kids-day-202-top-down-dp-to-compute-the-min-number-of-knight-moves
title: "Top Down DP to Compute the Min Number of Knight Moves"
description: "A knight's best next move may briefly take it away from the target."
date: 2021-06-09
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Knight moves, Memoization, Symmetry]
lesson:
  day: 202
  titleZh: "动态规划算法求骑士回原点的最少步数"
  seconds: 1299
  youtube: "KW4W689e5lM"
  bilibili: https://www.bilibili.com/video/BV1Dq4y157XD/
  helloacm: https://helloacm.com/teaching-kids-programming-top-down-dynamic-programming-algorithm-to-compute-the-min-number-of-knight-moves/
  leetcode: https://leetcode.com/problems/minimum-knight-moves/
  related: [336, 592]
---

A knight's best next move may briefly take it away from the target.

Reflect a target into the first quadrant to reduce duplicate states. A final move to `(x, y)` can be studied through smaller offsets, with the same distances reused across reflected positions.

Check the awkward cases by hand: `(0, 0)` costs no moves, `(1, 2)` costs one and `(1, 1)` costs two. A [recursion](/posts/teaching-kids-day-1-recursion-in-five-minutes) must not cycle near the origin.

On an unbounded board, a route to `(1, 1)` goes through `(2, -1)`. The intermediate point lies outside the rectangle between the start and destination. Restricting every step to that rectangle would lose a shortest route.

A knight changes [square colour](/posts/teaching-kids-day-416-how-to-draw-a-chess-board-using-python-and-turtle-graphics) on every move. Two squares of the same colour must be an even number of moves apart. This gives a quick check on a proposed distance before tracing the route.
