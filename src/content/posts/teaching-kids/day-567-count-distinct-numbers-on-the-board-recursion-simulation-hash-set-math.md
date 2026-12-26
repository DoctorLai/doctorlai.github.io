---
slug: teaching-kids-day-567-count-distinct-numbers-on-the-board-recursion-simulation-hash-set-math
title: "Count Distinct Numbers on the Board (Recursion, Simulation, Hash Set, Math)"
description: "A simple remainder identity explains why the board eventually fills up."
date: 2023-02-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Number theory, Modular arithmetic, Simulation, Hash sets]
lesson:
  day: 567
  titleZh: "计算板上的不同数字(数学, 仿真算法, 集合+递归)"
  seconds: 727
  youtube: "ZfmXCXXrSgA"
  bilibili: https://www.bilibili.com/video/BV15x4y1w74u/
  xigua: https://www.ixigua.com/7202341630269981199
  helloacm: https://helloacm.com/teaching-kids-programming-count-distinct-numbers-on-board/
  leetcode: https://leetcode.com/problems/count-distinct-numbers-on-board/
  related: [371, 475]
---

A simple remainder identity explains why the board eventually fills up.

For any integer `x > 2`, dividing x by `x - 1` leaves 1. Starting at 5, we can therefore add 4, then 3, then 2. Division by 1 never leaves remainder 1.

Every number from 2 through the starting value eventually appears. Starting at 1 is the exception because that number is already on the board.

Draw a table of the legal new numbers starting from 5. Even if several appear on the same day, a [set](/posts/teaching-kids-day-6-introduction-to-set-in-python-and-the-venn-graph) will keep each only once. The eventual count depends on the reachable numbers, not the order in which they are added.

The starting value 1 is an exception. It is already written on the board, even though no division by 1 gives remainder one. For a start above 1, no later step can introduce it.
