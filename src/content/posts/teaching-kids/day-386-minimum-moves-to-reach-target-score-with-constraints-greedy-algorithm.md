---
slug: teaching-kids-day-386-minimum-moves-to-reach-target-score-with-constraints-greedy-algorithm
title: "Minimum Moves to Reach Target Score with Constraints (Greedy Algorithm)"
description: "Doubling is valuable, but what if we are allowed to do it only twice?"
date: 2022-01-17
updated: 2026-12-26
tags: [Teaching Kids Programming, Greedy algorithms, Reverse search, Doubling, Minimum operations]
lesson:
  day: 386
  titleZh: "限制条件下达到目标数的最小移动次数(贪心算法)"
  seconds: 977
  youtube: "vLbAmf-kC58"
  bilibili: https://www.bilibili.com/video/BV1ir4y1Y792/
  xigua: https://www.ixigua.com/7054300551831355935
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-moves-to-reach-target-score-with-constraints-greedy-algorithm/
  leetcode: https://leetcode.com/problems/minimum-moves-to-reach-target-score/
  related: [185, 385]
---

Doubling is valuable, but what if we are allowed to do it only twice?

To reach 10 from 1, reason backwards. Halve 10 to 5, subtract one to get 4, then halve again to 2. With no halvings left, subtract one more.

Reverse those four steps to check the route. When the doubling budget is zero, the remaining distance is simply a count of increments.

Try the same target with no doublings and then with just one. Reaching 10 by increments alone takes nine moves. With one doubling, four increments to reach 5 and a final doubling take five moves.

A doubling late in the journey copies all the earlier increments. If we can double just once to reach 18, building 9 and doubling uses nine moves. Doubling 1 first would still leave sixteen increments.
