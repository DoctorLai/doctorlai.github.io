---
slug: teaching-kids-day-669-least-number-of-unique-integers-after-k-removals
title: "Least Number of Unique Integers after K Removals"
description: "Which deletions actually reduce the number of distinct values?"
date: 2024-03-01
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Frequency counting, Sorting, Distinct integers]
lesson:
  day: 669
  titleZh: "删除K个数后获得最少唯一整数的算法"
  seconds: 671
  youtube: "BDYpCYoTC9A"
  bilibili: https://www.bilibili.com/video/BV1am411Z7k7/
  xigua: https://www.ixigua.com/7344820642782872105
  helloacm: https://helloacm.com/teaching-kids-programming-least-number-of-unique-integers-after-k-removals/
  leetcode: https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/
  related: [513, 443, 691]
---

Which deletions actually reduce the number of distinct values?

For `[4, 4, 4, 6, 6, 7]`, removing two copies of 4 changes nothing about the number of different values. Removing the single 7 costs only one deletion and eliminates a whole group.

Sort the [frequencies](/posts/teaching-kids-day-251-implement-the-counter-method-in-python) from smallest to largest. Spend the budget on complete groups first; a partial final group does not lower the distinct count.

With a [budget of three removals](/posts/teaching-kids-day-30-greedy-algorithm-of-buying-cars), we can eliminate both the singleton 7 and the two copies of 6. Spending those same three removals on 4 would eliminate only one distinct value.

If the remaining budget is smaller than the next frequency, it is also smaller than every later frequency. Spend the remaining removals within one group. At least one copy survives, so the distinct count stays fixed.
