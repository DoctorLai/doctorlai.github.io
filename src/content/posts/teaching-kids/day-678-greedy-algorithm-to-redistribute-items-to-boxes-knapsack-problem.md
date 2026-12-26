---
slug: teaching-kids-day-678-greedy-algorithm-to-redistribute-items-to-boxes-knapsack-problem
title: "Greedy Algorithm to Redistribute Items to Boxes (Knapsack Problem)"
description: "When items can be redistributed freely, their original containers no longer matter."
date: 2024-04-26
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Capacity constraints, Sorting, Minimum boxes]
lesson:
  day: 678
  titleZh: "将物品重新分配到盒子的贪心算法(背包问题)"
  seconds: 1023
  youtube: "6siN0ik3DR8"
  bilibili: https://www.bilibili.com/video/BV1Rm421K7G3/
  xigua: https://www.ixigua.com/7370371822501495333
  helloacm: https://helloacm.com/teaching-kids-programming-greedy-algorithm-to-redistribute-items-to-boxes-knapsack-problem/
  leetcode: https://leetcode.com/problems/apple-redistribution-into-boxes/
  related: [688]
---

When items can be redistributed freely, their original containers no longer matter.

Suppose the total is eight apples and the available box capacities are 2, 5, 1 and 3. Taking 5 and 3 fits everything. Even the largest single box would be too small.

Sort capacities from largest to smallest. No other choice of the same number of boxes can provide more space than that prefix.

Suppose the apples instead came in sealed bags of four. The boxes of capacity 5 and 3 would still hold eight loose apples, but the smaller box could not accept either bag. The permission to redistribute individual items is essential.

Change the load from eight apples to nine. The two largest boxes fall short by one, so even the smallest extra box is enough. The algorithm needs to minimise the count, not the unused space.
