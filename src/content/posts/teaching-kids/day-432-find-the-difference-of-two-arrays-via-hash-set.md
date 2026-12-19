---
slug: teaching-kids-day-432-find-the-difference-of-two-arrays-via-hash-set
title: "Find the Difference of Two Arrays (via Hash Set)"
description: "An array difference asks about membership, not how many copies appear."
date: 2022-03-27
tags: [Teaching Kids Programming, Hash tables]
lesson:
  day: 432
  titleZh: "查找两个数组的差异(通过哈希集)"
  seconds: 271
  youtube: "yg4l5oTprJo"
  bilibili: https://www.bilibili.com/video/BV1Ar4y1s7cb/
  xigua: https://www.ixigua.com/7079869235723239949
  helloacm: https://helloacm.com/teaching-kids-programming-find-the-difference-of-two-arrays-via-hash-set/
  leetcode: https://leetcode.com/problems/find-the-difference-of-two-arrays/
---

An array difference asks about membership, not how many copies appear.

For `[1, 2, 2, 3]` and `[2, 4]`, the first-only values are 1 and 3 and the second-only value is 4. A set discards the repeated 2 without changing either answer.

Compute both directional differences. Their union is the symmetric difference, but returning just that union would lose which side supplied each value.
