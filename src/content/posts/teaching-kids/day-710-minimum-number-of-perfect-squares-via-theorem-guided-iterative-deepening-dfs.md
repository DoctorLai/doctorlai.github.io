---
slug: teaching-kids-day-710-minimum-number-of-perfect-squares-via-theorem-guided-iterative-deepening-dfs
title: "Minimum Number of Perfect Squares via Theorem-guided iterative deepening DFS"
description: "Why does searching for a sum of squares need at most four depth limits?"
date: 2025-06-15
updated: 2026-12-26
tags: [Teaching Kids Programming, Backtracking, Perfect squares, Iterative deepening, Depth-first search]
lesson:
  day: 710
  titleZh: "用迭代加深 DFS 求完全平方数的最少数量"
  seconds: 1073
  youtube: "eh4kfXBE-48"
  bilibili: https://www.bilibili.com/video/BV1jw8w6yEmx/
  weibo: https://weibo.com/1858482220/ReiizAbUB
  facebook: https://www.facebook.com/reel/1388477316810394
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-number-of-perfect-squares-via-theorem-guided-iterative-deepening-dfs/
  leetcode: https://leetcode.com/problems/perfect-squares/
  justyy: https://justyy.com/archives/72715
  related: [107, 537]
---

Why does searching for a sum of squares need at most four depth limits?

For 12, no single square works. Trying two leaves no square partner for 1, 4 or 9. At depth three, `4 + 4 + 4` succeeds. [Trying the limits in order](/posts/teaching-kids-day-507-depth-first-limit-search-and-iterative-deepening-search-algorithm-on-unweighted-graph) proves the first success is minimal.

Lagrange's four-square theorem caps the search. Legendre's three-square theorem also gives a shortcut: after removing factors of four, a remainder of 7 modulo 8 forces four squares. Try it on 28.

Removing one factor of four from 28 leaves 7, so the three-square test rules out using three or fewer terms. The four squares `25 + 1 + 1 + 1` give a matching construction. That settles both halves of the minimum question.

Trying the [same squares in a different order](/posts/teaching-kids-day-118-recursive-backtracking-algorithm-to-compute-the-combinations) cannot change their sum. Requiring each square to be no larger than the previous one keeps `9 + 4 + 1` but avoids exploring `4 + 9 + 1` as another answer.
