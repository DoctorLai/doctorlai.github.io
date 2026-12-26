---
slug: teaching-kids-day-610-algorithms-to-find-neither-minimum-nor-maximum
title: "Algorithms to Find Neither Minimum nor Maximum"
description: "Finding a value that is neither smallest nor largest does not require scanning a whole distinct array."
date: 2023-07-07
updated: 2026-12-26
tags: [Teaching Kids Programming, Arrays, Median, Extrema, Constant time]
lesson:
  day: 610
  titleZh: "既不求最小值又不求最大值的算法"
  seconds: 573
  youtube: "hVLGPJjYOPY"
  bilibili: https://www.bilibili.com/video/BV1Ua4y1F7Vw/
  xigua: https://www.ixigua.com/7253753039335621179
  helloacm: https://helloacm.com/teaching-kids-programming-algorithms-to-find-neither-minimum-nor-maximum/
  leetcode: https://leetcode.com/problems/neither-minimum-nor-maximum/
  related: [590, 597]
---

Finding a value that is neither smallest nor largest does not require scanning a whole distinct array.

Take any three distinct entries, for example 9, 2 and 5. Their [middle value](/posts/teaching-kids-day-14-compute-the-average-and-median) 5 already has witnesses on both sides. No later entry can make it the overall minimum or maximum.

Sorting just the three values is enough. With fewer than three distinct values, no candidate can have both witnesses.

Try adding -100 and 100 to the list after picking 5. They change both extremes of the whole array but cannot remove the two witnesses that already made 5 a valid answer.

With only two distinct entries, one must be the minimum and the other the maximum. No position is eligible. The third distinct entry is what guarantees a middle value.
