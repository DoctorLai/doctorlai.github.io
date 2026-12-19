---
slug: teaching-kids-day-88-using-hash-set-or-hash-table-to-count-next-element
title: "Using Hash Set or Hash Table to Count Next Element"
description: "A set can answer a membership question without erasing the duplicates we need to count."
date: 2021-02-15
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 88
  titleZh: "使用哈希表来统计下一元素"
  seconds: 1108
  youtube: "SWGAnxzohJk"
  bilibili: https://www.bilibili.com/video/BV1jb4y1R7bH/
  helloacm: https://helloacm.com/teaching-kids-programming-using-hash-set-or-hash-table-to-count-next-element/
  practice: https://leetcode.com/problems/counting-elements/
---

A set can answer a membership question without erasing the duplicates we need to count.

In `[1, 1, 2, 4]`, each 1 has a successor, 2. Neither 2 nor 4 has one. The result is two, not one.

Build a set for testing `x + 1`, but iterate over the original list when counting successes. What would change if you iterated over the set instead?
