---
slug: teaching-kids-day-466-backtracking-algorithm-to-list-the-combination-sum-recursive-depth-first-search
title: "Backtracking Algorithm to List the Combination Sum (Recursive Depth First Search)"
description: "Which three different digits from 1 through 9 add to 7?"
date: 2022-05-10
tags: [Teaching Kids Programming, Backtracking]
lesson:
  day: 466
  titleZh: "求组合数列表的回溯算法(递归深度优先算法+剪枝)"
  seconds: 1017
  youtube: "vbnnWHpTNqA"
  bilibili: https://www.bilibili.com/video/BV17Z4y1a7UU/
  xigua: https://www.ixigua.com/7096589084386296334
  helloacm: https://helloacm.com/teaching-kids-programming-backtracking-algorithm-to-list-the-combination-sum-recursive-depth-first-search/
  leetcode: https://leetcode.com/problems/combination-sum-iii/
---

Which three different digits from 1 through 9 add to 7?

Choosing 1 leaves two digits totalling 6. The pair 2 and 4 works; 3 and 3 violates the distinctness rule. With no 1, the smallest possible total is `2 + 3 + 4 = 9`.

Pass a strictly increasing lower bound to each recursive call. That avoids repeated digits and rearrangements of the same solution.
