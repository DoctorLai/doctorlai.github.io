---
slug: teaching-kids-day-388-duplicate-numbers-of-max-distance-in-array-sliding-window-two-pointer-algorithms
title: "Duplicate Numbers of Max Distance in Array (Sliding Window/Two Pointer Algorithms)"
description: "How far back must we look for a nearby duplicate?"
date: 2022-01-19
tags: [Teaching Kids Programming, Sliding window]
lesson:
  day: 388
  titleZh: "数组中最大距离的重复数(滑动窗口/双指针算法)"
  seconds: 1307
  youtube: "Djr9FiiQH24"
  bilibili: https://www.bilibili.com/video/BV1C5411f7UL/
  xigua: https://www.ixigua.com/7055049281287225864
  helloacm: https://helloacm.com/teaching-kids-programming-duplicate-numbers-of-max-distance-in-array-sliding-window-two-pointer-algorithms/
  leetcode: https://leetcode.com/problems/contains-duplicate-ii/
---

How far back must we look for a nearby duplicate?

In `[1, 2, 3, 1]`, the two ones are three indices apart. A limit of two rejects the pair; a limit of three accepts it.

Keep the last index for each number and compare before overwriting it. Alternatively keep a set containing just the previous `k` positions.
