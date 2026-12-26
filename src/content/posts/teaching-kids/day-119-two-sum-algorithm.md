---
slug: teaching-kids-day-119-two-sum-algorithm
title: "Two Sum Algorithm"
description: "A complement turns a pair search into a single lookup."
date: 2021-03-18
updated: 2026-12-26
tags: [Teaching Kids Programming, Hash tables, Two Sum, Arrays, Complements]
lesson:
  day: 119
  titleZh: "双和算法"
  seconds: 919
  youtube: "rnx3odsuksE"
  bilibili: https://www.bilibili.com/video/BV1Yp4y1h7cT/
  helloacm: https://helloacm.com/teaching-kids-programming-two-sum-algorithm/
  practice: https://leetcode.com/problems/two-sum/
  related: [9, 123, 124]
---

A complement turns a pair search into a single lookup.

For target 11 and `[8, 4, 7]`, the missing values are 3, 7 and 4. At the last step the [table](/posts/teaching-kids-day-299-design-a-hash-table) already contains 4 at index 1, so indices 1 and 2 solve the problem.

Store indices alongside the numbers. A set alone answers whether the pair exists but loses the location of its first member.

For `[5, 5]` and target 10, the complement equals the number we are reading. Looking up an earlier index before writing the new one is what makes the two indices different.

If we want the **number** of pairs instead of one pair, store counts. With three copies of 5 and a target of 10, the arrivals contribute [zero, one and two new pairs](/posts/teaching-kids-day-705-number-of-equivalent-domino-pairs-hash-table-combination), for three in total.
