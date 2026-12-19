---
slug: teaching-kids-day-286-minimum-difference-between-highest-and-lowest-of-k-scores
title: "Minimum Difference Between Highest and Lowest of K Scores"
description: "To choose a close group of scores, sort before looking at differences."
date: 2021-09-15
tags: [Teaching Kids Programming, Sliding window]
lesson:
  day: 286
  titleZh: "从数组中找出K个数，求最高和最低的最小差异"
  seconds: 802
  youtube: "SNX3PPARqY8"
  bilibili: https://www.bilibili.com/video/BV1MQ4y1k7st/
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-difference-between-highest-and-lowest-of-k-scores/
  leetcode: https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/
---

To choose a close group of scores, sort before looking at differences.

For scores `[9, 4, 1, 7]` and a group of two, the sorted gaps are 3, 3 and 2. The closest pair is 7 and 9.

For a group of size `k`, inspect consecutive windows of that size. Skipping a score inside the chosen range cannot improve the gap between its endpoints.
