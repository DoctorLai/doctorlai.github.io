---
slug: teaching-kids-day-631-algorithms-to-count-the-minimum-right-shifts-to-sort-the-array
title: "Algorithms to Count the Minimum Right Shifts to Sort the Array"
description: "A rotation can repair a sorted sequence only if the circular order is already right."
date: 2023-09-18
tags: [Teaching Kids Programming, Arrays]
lesson:
  day: 631
  titleZh: "对数组进行排序的最小右移的算法"
  seconds: 889
  youtube: "OKltpu1n4G0"
  bilibili: https://www.bilibili.com/video/BV14u41137tN/
  xigua: https://www.ixigua.com/7282486497972847139
  helloacm: https://helloacm.com/teaching-kids-programming-minimum-right-shifts-to-sort-the-array/
  leetcode: https://leetcode.com/problems/minimum-right-shifts-to-sort-the-array/
---

A rotation can repair a sorted sequence only if the circular order is already right.

In `[3, 4, 1, 2]`, the only downward step around the circle is from 4 to 1. Moving 1 to the front takes two right shifts.

Count the drop from the final value back to the first as well. Two drops cannot be repaired by choosing a different starting point.
