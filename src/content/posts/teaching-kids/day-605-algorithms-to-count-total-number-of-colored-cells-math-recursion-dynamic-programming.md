---
slug: teaching-kids-day-605-algorithms-to-count-total-number-of-colored-cells-math-recursion-dynamic-programming
title: "Algorithms to Count Total Number of Colored Cells (Math/Recursion/Dynamic Programming)"
description: "How quickly does a diamond of coloured grid cells grow?"
date: 2023-06-19
updated: 2026-12-26
tags: [Teaching Kids Programming, Maths, Grid counting, Recurrence relations, Dynamic programming]
lesson:
  day: 605
  titleZh: "计算有色细胞总数的算法(数学/递归/动态规划)"
  seconds: 833
  youtube: "Ug-b3X90smQ"
  bilibili: https://www.bilibili.com/video/BV14X4y1q7KK/
  xigua: https://www.ixigua.com/7248753145504137765
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-count-total-number-of-colored-cells-math-recursion-dynamic-programming/
  leetcode: https://leetcode.com/problems/count-total-number-of-colored-cells/
  related: [32, 17]
---

How quickly does a diamond of coloured grid cells grow?

Start with one cell. The next minute adds its four edge neighbours, and the minute after that adds eight more. The first three totals are 1, 5 and 13.

At minute `n`, the new ring contributes `4(n - 1)` cells. Summing the rings gives `1 + 2n(n - 1)`, which can be checked with a small drawing.

Another way to count is to read the rows of the diamond. At minute three the row lengths are 1, 3, 5, 3 and 1. Their sum is 13, matching the ring calculation.

Rotate a copy of the diamond in your mind and colour [alternate squares like a chessboard](/posts/teaching-kids-day-416-how-to-draw-a-chess-board-using-python-and-turtle-graphics). At minute three the two colours give nine cells and four cells. That is another way to see `3² + 2² = 13`.
