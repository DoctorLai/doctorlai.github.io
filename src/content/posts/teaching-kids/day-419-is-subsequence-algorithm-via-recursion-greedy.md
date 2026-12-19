---
slug: teaching-kids-day-419-is-subsequence-algorithm-via-recursion-greedy
title: "Is Subsequence Algorithm via Recursion (Greedy)"
description: "A recursive subsequence test has two different reasons to stop."
date: 2022-03-04
tags: [Teaching Kids Programming, Recursion]
lesson:
  day: 419
  titleZh: "子序列的递归算法(贪心)"
  seconds: 1069
  youtube: "G17SXnS3zrg"
  bilibili: https://www.bilibili.com/video/bv1PY411V7P3
  xigua: https://www.ixigua.com/7071376323918168613
  helloacm: https://helloacm.com/teaching-kids-programming-is-subsequence-algorithm-via-recursion-greedy/
  leetcode: https://leetcode.com/problems/is-subsequence/
---

A recursive subsequence test has two different reasons to stop.

If the requested word is empty, every letter has matched. If the longer word runs out first, a match is impossible. For `ac` inside `abc`, match a, skip b and match c.

On equality, advance both indices immediately. Taking the earliest available match leaves at least as many choices as delaying it.
