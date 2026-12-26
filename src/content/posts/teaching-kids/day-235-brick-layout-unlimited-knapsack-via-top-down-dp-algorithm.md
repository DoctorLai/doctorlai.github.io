---
slug: teaching-kids-day-235-brick-layout-unlimited-knapsack-via-top-down-dp-algorithm
title: "Brick Layout (Unlimited Knapsack) via Top Down DP Algorithm"
description: "What smaller question remains after placing the first brick in a row?"
date: 2021-07-12
updated: 2026-12-26
tags: [Teaching Kids Programming, Dynamic programming, Unbounded knapsack, Tiling, Memoization]
lesson:
  day: 235
  titleZh: "至顶向下的动态规划算法求砌砖头数(无限背包变种)"
  seconds: 972
  youtube: "9ltdh-Ok2i4"
  bilibili: https://www.bilibili.com/video/BV1gU4y1G7di/
  helloacm: https://helloacm.com/teaching-kids-programming-brick-layout-unlimited-knapsack-via-top-down-dynamic-programming-algorithm/
  practice: https://leetcode.com/problems/combination-sum-iv/
  related: [236, 362]
---

What smaller question remains after placing the first brick in a row?

With widths 1 and 2 and a row of width 3, the possibilities are `111`, `12` and `21`. Count completions of the remaining width, [caching each result](/posts/teaching-kids-day-680-the-cache-function-decorator-in-python). Width zero has one completion: stop laying bricks.

If rows are independent, two such rows give [three choices apiece](/posts/teaching-kids-day-499-introduction-to-cartesian-product-math), or nine walls.

The multiplication relies on being able to choose the second row without looking at the first. If a new rule forbids vertical seams lining up, the layout below a row matters and the row count alone is no longer enough.

With widths 1 and 2, a row of width 5 can start with either brick. The two choices leave widths 4 and 3. The call for width 4 also asks about width 3, so keeping that answer saves a whole branch.
