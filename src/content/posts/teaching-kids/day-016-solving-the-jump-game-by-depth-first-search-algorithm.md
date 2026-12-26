---
slug: teaching-kids-day-16-solving-the-jump-game-by-depth-first-search-algorithm
title: "Solving the Jump Game by Depth First Search Algorithm"
description: "Can we find a route to zero by following one jump at a time?"
date: 2020-12-06
updated: 2026-12-26
tags: [Teaching Kids Programming, Graphs, Jump Game, Depth-first search, Reachability]
lesson:
  day: 16
  titleZh: "深度优先搜索算法 跳跃游戏 Jump Game"
  seconds: 735
  youtube: "MM-VlLB2waI"
  bilibili: https://www.bilibili.com/video/BV1Uy4y1S73y/
  helloacm: https://helloacm.com/teaching-kids-programming-solving-the-jump-game-by-depth-first-search-algorithm/
  leetcode: https://leetcode.com/problems/jump-game-iii/
  related: [15, 300, 263]
---

Can we find a route to zero by following one jump at a time?

Start at index 0 of `[1, 1, 0]`. A search that tries left before right goes from 0 to 1 and straight back to 0 unless it remembers the visit.

Mark the current index before descending into either branch. A return to a marked index fails that branch, leaving the other direction free to reach 2.

A dead end means that one branch has failed, not that the target is unreachable. In the three-item example, crossing out the move back to 0 leaves the move from 1 to 2 available.

At any given index the next two choices are fixed. Arriving there by a longer route cannot unlock a new jump, so a visited mark can stay in place even after the [recursive call](/posts/teaching-kids-day-1-recursion-in-five-minutes) returns.
