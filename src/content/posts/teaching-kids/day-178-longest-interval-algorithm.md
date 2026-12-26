---
slug: teaching-kids-day-178-longest-interval-algorithm
title: "Longest Interval Algorithm"
description: "One long interval can hide several shorter ones."
date: 2021-05-16
updated: 2026-12-26
tags: [Teaching Kids Programming, Sorting, Intervals, Merging, Overlaps]
lesson:
  day: 178
  titleZh: "最长线段算法"
  seconds: 760
  youtube: "y57brlTY6Ac"
  bilibili: https://www.bilibili.com/video/BV1py4y1W7tZ/
  helloacm: https://helloacm.com/teaching-kids-programming-longest-interval-algorithm/
  practice: https://leetcode.com/problems/merge-intervals/
  related: [193, 36]
---

One long interval can hide several shorter ones.

Sort `[1, 6]`, `[2, 3]`, `[5, 8]` and `[10, 12]` by start. The second interval is contained in the first, so keep the endpoint at 6. The third then extends it to 8.

Save the longest merged span when a gap appears, and check the final span after the loop.

For [inclusive integer intervals](/posts/teaching-kids-day-524-count-days-spent-together-intersection-of-two-intervals-plus-line-sweep-algorithm), `[1, 8]` contains eight positions but the endpoints are seven units apart. Check whether the problem wants a [count of integer points](/posts/teaching-kids-day-630-count-the-intersection-points-given-intervals-line-sweep-algorithm) or a geometric length before subtracting the endpoints.

Consider `[1, 10]`, `[2, 3]` and `[9, 12]`. The last two do not touch each other, yet all three merge. Compare the next start with the furthest end reached, not just the previous interval's end.
