---
slug: teaching-kids-day-300-one-way-jump-game-via-backtracking-dp-and-greedy-algorithm
title: "One-way Jump Game via Backtracking - DP and Greedy Algorithm"
description: "How much of a jump game do we need to remember to decide whether the end is reachable?"
date: 2021-10-05
tags: [Teaching Kids Programming, Greedy algorithms]
lesson:
  day: 300
  titleZh: "单向跳跃游戏的几种解法: 回溯+两种动态规划+贪心算法"
  seconds: 1961
  youtube: "h8uBnfg2c7s"
  bilibili: https://www.bilibili.com/video/BV18341117dS
  xigua: https://www.ixigua.com/7016023170880799263
  helloacm: https://helloacm.com/teaching-kids-programming-one-way-jump-game-via-backtracking-dp-and-greedy-algorithm/
  justyy: https://justyy.com/archives/45834
  practice: https://leetcode.com/problems/jump-game/
---

How much of a jump game do we need to remember to decide whether the end is reachable?

For `[2, 3, 1, 1, 4]`, the first jump reaches indices through 2. From reachable index 1 the frontier extends to 4. We never need the exact route.

Backtracking explores individual jumps and dynamic programming records reachable positions. The greedy version stores just the furthest one, since every shorter jump is allowed.
