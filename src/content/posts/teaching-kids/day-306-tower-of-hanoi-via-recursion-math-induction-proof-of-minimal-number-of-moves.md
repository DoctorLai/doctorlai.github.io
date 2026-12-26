---
slug: teaching-kids-day-306-tower-of-hanoi-via-recursion-math-induction-proof-of-minimal-number-of-moves
title: "Tower of Hanoi via Recursion (Math Induction Proof of Minimal Number of Moves)"
description: "Why does one extra Hanoi disc more than double the work?"
date: 2021-10-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Tower of Hanoi, Mathematical induction, Minimum moves]
lesson:
  day: 306
  titleZh: "汉诺塔的递归算法和数学归纳法证明最少移动步数"
  seconds: 891
  youtube: "DI6iOpPa9rY"
  bilibili: https://www.bilibili.com/video/BV1eP4y1t7Vx/
  xigua: https://www.ixigua.com/7019575496098710030
  helloacm: https://helloacm.com/teaching-kids-programming-tower-of-hanoi-via-recursion-math-induction-proof-of-minimal-number-of-moves/
  practice: https://leetcode.cn/problems/hanota-lcci/
  related: [1, 17]
---

Why does one extra Hanoi disc more than double the work?

Before moving the largest disc, move the smaller stack to the spare peg. Move the largest disc once, then transfer the smaller stack back on top. Three discs therefore need `3 + 1 + 3 = 7` moves.

Both smaller transfers are unavoidable. Starting at zero moves for zero discs, the recurrence gives [`2ⁿ - 1`](/posts/teaching-kids-day-422-sum-of-geometric-progression-math-proof-and-python-function).

Label the pegs A, B and C. With two discs, move the small one from A to B, the large one from A to C, then the small one from B to C. The middle move explains the extra one in the recurrence.

Another way to check seven moves is to count how often each disc travels. In a shortest three-disc solution the largest moves once, the middle disc twice and the smallest four times.
