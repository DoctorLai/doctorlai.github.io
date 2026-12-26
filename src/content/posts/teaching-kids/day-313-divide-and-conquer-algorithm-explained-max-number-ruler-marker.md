---
slug: teaching-kids-day-313-divide-and-conquer-algorithm-explained-max-number-ruler-marker
title: "Divide and Conquer Algorithm Explained (Max Number, Ruler Marker)"
description: "Dividing a problem in half still leaves the question of how to combine the answers."
date: 2021-10-23
updated: 2026-12-26
tags: [Teaching Kids Programming, Recursion, Divide and conquer, Array maximum, Comparison counting]
lesson:
  day: 313
  titleZh: "分治算法简介 (求最大数, 尺子刻度标记)"
  seconds: 1452
  youtube: "0bUKxz0qPXg"
  bilibili: https://www.bilibili.com/video/BV1U34y1m7wG/
  xigua: https://www.ixigua.com/7022398180197138952
  helloacm: https://helloacm.com/teaching-kids-programming-divide-and-conquer-algorithm-explained/
  practice: https://leetcode.com/problems/maximum-subarray/
  related: [21, 284]
---

Dividing a problem in half still leaves the question of how to combine the answers.

Split `[8, 2, 5, 9]` into pairs. Their maxima are 8 and 9, and one final comparison returns 9. The three comparisons are no fewer than a scan needs.

For a ruler, draw the middle mark and [recurse on both halves](/posts/teaching-kids-day-1-recursion-in-five-minutes) with shorter marks. The same subdivision produces a very different result.

Eight values give four pairwise winners, then two, then one. Adding the comparisons gives seven. The difference from a scan is that the four comparisons in the first round can be done independently.

For a [maximum **subarray**](/posts/teaching-kids-day-305-kadanes-algorithm-to-compute-maximum-subarray-sum-math) the best answer can cross the split. In `[2, 3 | 4, -8]` the two best halves give 5 and 4, while a suffix joined to a prefix gives 9.
